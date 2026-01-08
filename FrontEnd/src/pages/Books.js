import React, { useEffect, useState } from "react";
import "../styles/Books.css";

import GeorgeOrwell from "../assets/GeorgeOrwell.webp";
import Heartless from "../assets/Heartless.jpg";
import NeverLie from "../assets/NeverLie.webp";
import PsychologyofMoney from "../assets/PsychologyofMoney.webp";
import ShoeDog from "../assets/ShoeDog.jpg";
import TheHandmaidsTale from "../assets/TheHandmaidsTale.jpg";
import TheInvisibleLifeofAddieLaRue from "../assets/TheInvisibleLifeofAddieLaRue.jpg";
import TheMidnightLibrary from "../assets/TheMidnightLibrary.webp";
import ThinkLikeaMonk from "../assets/ThinkLikeaMonk.jpg";
import Yellowface from "../assets/Yellowface.webp";

const booksList = [
  { id: 1, name: "George Orwell", image: GeorgeOrwell, price: "$8.99" },
  { id: 2, name: "Heartless", image: Heartless, price: "$10.49" },
  { id: 3, name: "Never Lie", image: NeverLie, price: "$7.99" },
  { id: 4, name: "Psychology of Money", image: PsychologyofMoney, price: "$9.99" },
  { id: 5, name: "Shoe Dog", image: ShoeDog, price: "$10.99" },
  { id: 6, name: "The Handmaid's Tale", image: TheHandmaidsTale, price: "$8.99" },
  { id: 7, name: "The Invisible Life of Addie LaRue", image: TheInvisibleLifeofAddieLaRue, price: "$13.99" },
  { id: 8, name: "The Midnight Library", image: TheMidnightLibrary, price: "$4.99" },
  { id: 9, name: "Think Like a Monk", image: ThinkLikeaMonk, price: "$3.99" },
  { id: 10, name: "Yellowface", image: Yellowface, price: "$2.99" },
];

const BookItem = ({ name, image, price }) => (
  <div className="book-item-card">
    <img src={image} alt={name} className="book-item-image" />
    <div className="item-details">
      <h3 className="item-name">{name}</h3>
      <p className="item-price">{price}</p>
    </div>
  </div>
);

const Books = () => {
  const [dbBooks, setDbBooks] = useState([]);
  const [form, setForm] = useState({
    BookID:"",
    name: "",

    price: "",
    
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    refreshBookList();
  }, []);

  const refreshBookList = async () => {
    const res = await fetch("http://localhost:5000/book");
    const data = await res.json();
    setDbBooks(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ BookID: "",name: "",  price: "" });
    refreshBookList();
  };

  const updateBook = async (id) => {
    await fetch(`http://localhost:5000/book/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setEditId(null);
    setForm({ BookID: "",name: "",  price: "" });
    refreshBookList();
  };

  const deleteBook = async (id) => {
    const res = await fetch(`http://localhost:5000/book/${id}`, { method: "DELETE" });
    const data = await res.json();
    console.log(data); // see affectedRows
    refreshBookList();
  };

  return (
    <div className="books-page">
      <h2>Our Books</h2>

      <div className="books-list">
        {booksList.map((item) => (
          <BookItem key={item.BookID} name={item.name} image={item.image} price={item.price} />
        ))}
      </div>

      <h2 style={{ marginTop: "50px" }}>Book Items</h2>

      <form onSubmit={addBook} style={{ marginBottom: "20px" }}>
        <input name="BookID" placeholder="BookID" value={form.name} onChange={handleChange} />
        <input
          name="Name"
          placeholder="Name"
          value={form.description}
          onChange={handleChange}
        />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
        
        <button type="submit">Add Item</button>

        
      </form>

      <table border="1" style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>BookID</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {dbBooks.map((item) => (
            <tr key={item.id}>
              <td>{item.BookID}</td>
              <td>{item.Name}</td>
              <td>${item.Price}</td>
              
          <button onClick={() => deleteBook(item.BookID)}>Delete</button>
            <button
              onClick={() => {
                setEditId(item.BookID);
                setForm({
                  id: item.BookID,
                  name: item.Name,  
                  price: item.Price, 
                });
              }}
            >
           

            </button>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Books;
