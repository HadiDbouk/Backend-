import React from 'react'
import '../styles/Navbar.css';

import  logo from "../assets/BookIcon.jpeg";


import {Link} from 'react-router-dom';

const NavBar = () => {
  return (
    <div className="navbar">
     
       
        <img src={logo} alt="Logo" className="logo" />


         <Link to="/Home">Home</Link>

      <Link to="/Books">Books</Link>
      <Link to="/AddToCart">AddToCart</Link>

      <Link to="/AboutUs">About us</Link>
      <Link to="/ContactUs">ContactUs</Link>

        
         
        </div>
    
  )
}

export default NavBar