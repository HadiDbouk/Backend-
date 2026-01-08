import React from "react";
import BookIcon from "../assets/BookIcon.jpeg";
import deliveryIcon from "../assets/DeliveryIcon.jpeg";
import paymentIcon from "../assets/PaymentIcon.jpeg";
import "../styles/Home.css";

const Home = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Ketab Khana</h1>
          <p>Your Best Place For Reading Books</p>
          <a href="#departments" className="btn">
            Learn More
          </a>
        </div>
      </section>

      <section id="departments" className="departments">
        <h2>Our Features</h2>
        <div className="dept-cards">
          <div className="card">
            <img src={BookIcon} alt="Book icon" className="feature-icon" />
            <h3>Our Books</h3>
            <p>Find the book you love to read.</p>
          </div>

          <div className="card">
            <img
              src={deliveryIcon}
              alt="Delivery icon"
              className="feature-icon"
            />
            <h3>Free Delivery</h3>
            <p>
              The fastest delivery service is ready to assist you 24/7.
            </p>
          </div>

          <div className="card">
            <img
              src={paymentIcon}
              alt="Payment icon"
              className="feature-icon"
            />
            <h3>Easy Payment</h3>
            <p>
              Pay easily through OMT Pay, banks (Visa, MasterCard), or directly
              to the delivery person.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
