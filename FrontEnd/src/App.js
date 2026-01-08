import React from "react";
import "./App.css";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Books from './pages/Books';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import AddtoCart from './pages/AddtoCart';
import Footer from './components/Footer';


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/Home" element={<Home />} />
          <Route path="/Books" element={<Books />} />
          <Route path="/AddToCart" element={<AddtoCart />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
