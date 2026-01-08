import React, { useState } from "react";
import BookShop from "../assets/BookShop.jpeg";
import "../styles/Contact.css";

function Contact() {
  const [state, setState] = useState({ fname: "", email: "", message: "" });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: state.fname,
          email: state.email,
          message: state.message,
        }),
      });
      const data = await res.json();
      alert(data.message);
      setState({ fname: "", email: "", message: "" });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="messages">
      <div
        className="leftSide"
        style={{ backgroundImage: `url(${BookShop})` }}
      ></div>
      <div className="rightSide">
        <h1> Contact US </h1>

        <form id="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            name="fname"
            placeholder="Enter full name..."
            type="text"
            value={state.fname}
            onChange={handleChange}
          />
          <label htmlFor="email">Email</label>
          <input
            name="email"
            placeholder="Enter email..."
            type="email"
            value={state.email}
            onChange={handleChange}
          />
          <label htmlFor="message">Message</label>
          <textarea
            rows="6"
            placeholder="Type your Message ..."
            name="message"
            required
            value={state.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
