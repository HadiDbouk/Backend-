import React, { useState, useMemo, useEffect } from "react";
import "../styles/AddToCart.css";

import GeorgeOrwell from "../assetes/GeorgeOrwell.webp";
import Heartless from "../assetes/Heartless.jpg";
import NeverLie from "../assetes/NeverLie.webp";
import PsychologyofMoney from "../assetes/PsychologyofMoney.webp";
import ShoeDog from "../assetes/ShoeDog.jpg";
import TheHandmaidsTale from "../assetes/TheHandmaidsTale.jpg";
import TheInvisibleLifeofAddieLaRue from "../assetes/TheInvisibleLifeofAddieLaRue.jpg";
import TheMidnightLibrary from "../assetes/TheMidnightLibrary.webp";
import ThinkLikeaMonk from "../assetes/ThinkLikeaMonk.jpg";
import Yellowface from "../assetes/Yellowface.webp";

const initialBooks = [
  { id: 1, name: "George Orwell", price: 8.99, image: GeorgeOrwell },
  { id: 2, name: "Heartless", price: 10.49, image: Heartless },
  { id: 3, name: "Never Lie", price: 7.99, image: NeverLie },
  { id: 4, name: "Psychology of Money", price: 9.99, image: PsychologyofMoney },
  { id: 5, name: "Shoe Dog", price: 10.99, image: ShoeDog },
  { id: 6, name: "The Handmaid’s Tale", price: 8.99, image: TheHandmaidsTale },
  { id: 7, name: "The Invisible Life of Addie LaRue", price: 13.99, image: TheInvisibleLifeofAddieLaRue },
  { id: 8, name: "The Midnight Library", price: 4.99, image: TheMidnightLibrary },
  { id: 9, name: "Think Like a Monk", price: 3.99, image: ThinkLikeaMonk },
  { id: 10, name: "Yellowface", price: 2.99, image: Yellowface },
];

const BookItem = ({ item, quantity, onQuantityChange, onAddToCart }) => (
  <div className="book-item-card">
    <img src={item.image} alt={item.name} className="book-item-image" />

    <div className="item-details">
      <h3 className="item-name">{item.name}</h3>
      <p className="item-price">${item.price.toFixed(2)}</p>
    </div>

    <div className="item-controls">
      <div className="quantity-controls">
        <button
          onClick={() => onQuantityChange(item.id, -1)}
          disabled={quantity <= 1}
        >
          −
        </button>
        <span className="quantity-display">{quantity}</span>
        <button onClick={() => onQuantityChange(item.id, 1)}>+</button>
      </div>

      <button
        onClick={() => onAddToCart(item, quantity)}
        className="add-to-cart-btn"
        disabled={quantity < 1}
      >
        Add to Cart
      </button>
    </div>
  </div>
);
const addOrderToDB = async (clientId, book) => {
  try {
    const res = await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ClientID: clientId,
        BookID: book.BookID,
        quantity: 1,
        Price: book.Price,
        Total: book.Price,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to add order");
    }

    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
};

const AddToCart = () => {
  // quantity for each book (default 1)
  const [quantities, setQuantities] = useState(
    initialBooks.reduce((acc, book) => ({ ...acc, [book.id]: 1 }), {})
  );

  // items in current cart
  const [cart, setCart] = useState([]);

  // submitted orders history (from localStorage)
  const [submittedOrders, setSubmittedOrders] = useState([]);

  // load orders from localStorage on first render
  useEffect(() => {
    const storedOrders = localStorage.getItem("submittedOrders");
    if (storedOrders) {
      try {
        setSubmittedOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error("Could not parse submitted orders from localStorage", e);
        localStorage.removeItem("submittedOrders");
        setSubmittedOrders([]);
      }
    }
  }, []);

  // total price of current cart
  const grandTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  // change quantity in the selector (before adding to cart)
  const handleQuantityChange = (id, delta) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      const updated = Math.max(1, current + delta); // never below 1
      return { ...prev, [id]: updated };
    });
  };

  // add item to cart
  const handleAddToCart = (item, quantity) => {
    if (quantity < 1) return;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (cartItem) => cartItem.id === item.id
      );
      const newCart = [...prevCart];

      if (existingIndex > -1) {
        newCart[existingIndex].quantity += quantity;
      } else {
        newCart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: quantity,
        });
      }

      return newCart;
    });

    // reset selector quantity back to 1 for that item
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [item.id]: 1,
    }));
  };

  // remove from cart
  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // submit order: save to localStorage
  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      console.warn("Cannot submit an empty order.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price.toFixed(2),
      })),
      total: grandTotal.toFixed(2),
    };

    const updatedOrders = [newOrder, ...submittedOrders];

    localStorage.setItem("submittedOrders", JSON.stringify(updatedOrders));

    setSubmittedOrders(updatedOrders);
    setCart([]);

    // reset all quantities back to 1
    setQuantities(
      initialBooks.reduce((acc, book) => ({ ...acc, [book.id]: 1 }), {})
    );
  };

  return (
    <div className="add-to-cart-page">
      <header className="page-header">
        <h1 className="header-title">Order Your Books</h1>
        <p className="header-subtitle">
          Select your quantity and add to your cart.
        </p>
      </header>

      <section className="book-selection-section">
        <h2 className="section-heading">Available Items</h2>
        <div className="book-list">
          {initialBooks.map((item) => (
            <BookItem
              key={item.id}
              item={item}
              quantity={quantities[item.id] || 1}
              onQuantityChange={handleQuantityChange}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <section className="cart-summary-section">
        <h2 className="section-heading">Your Cart Summary</h2>

        {cart.length === 0 ? (
          <p className="empty-cart-message">
            Your cart is empty. Start adding some books.
          </p>
        ) : (
          <div className="cart-table-container">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Book Name</th>
                  <th>Price/Unit</th>
                  <th>Quantity</th>
                  <th>Item Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="cart-item-row">
                    <td className="item-name-cell">{item.name}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td className="item-quantity-cell">{item.quantity}</td>
                    <td className="item-total-cell">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td>
                      <button
                        className="remove-item-btn"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}

                <tr className="grand-total-row">
                  <td colSpan="3" className="grand-total-label">
                    Total Price
                  </td>
                  <td colSpan="2" className="grand-total-amount">
                    ${grandTotal.toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="submit-order-btn-container">
              <button
                className="submit-order-btn"
                onClick={handleSubmitOrder}
              >
                Submit Order
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="submitted-orders-section">
        <h2 className="section-heading">Submitted Orders History (Local Host)</h2>
        {submittedOrders.length === 0 ? (
          <p className="empty-cart-message">
            No orders submitted to local storage yet.
          </p>
        ) : (
          <ul className="order-list">
            {submittedOrders.map((order) => (
              <li key={order.id} className="order-item">
                <div className="order-header">
                  <span>Order ID: {order.id.toString().slice(-4)}</span>
                  <span>Date: {order.date}</span>
                </div>
                <ul className="order-details-list">
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.name} x{item.quantity} (${item.price} each)
                    </li>
                  ))}
                </ul>
                <p className="order-total">Total: ${order.total}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default AddToCart;
