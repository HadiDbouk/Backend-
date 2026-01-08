import React from "react";
import "../styles/AboutUs.css";

import BookLibrary from "../assets/BookLibrary.jpeg";
import newsletterGraphic from "../assets/newsletterGraphic.jpeg";

const featureItems = [
  { icon: ">>", title: "Adventure", description: "Here there are some books about adventure." },
  { icon: ">>", title: "Action", description: "Here there are some books about action." },
  { icon: ">>", title: "Self Confidence", description: "Here there are some books about self confidence." },
  { icon: ">>", title: "Fantasy", description: "Here there are some books about fantasy." },
];

const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="icon-wrapper text-3xl">{icon}</div>
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
);

const AboutUs = () => {
  return (
    <div className="about-us-page">
      <section className="section-container shop-intro">
        <h2 className="intro-title">
          We Invite you to <span className="highlight">Visit Our Shop</span>
        </h2>
        <p className="intro-description">
          Here is the best place to find all books you are looking for.
        </p>
        <div className="video-placeholder">
          <img src={BookLibrary} alt="Shop Interior View" />
        </div>
      </section>

      <section className="section-container what-we-do">
        <h2 className="section-title">What We Have Categories</h2>
        <div className="features-grid">
          {featureItems.map((item, index) => (
            <FeatureCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="section-container newsletter-section">
        <div className="newsletter-content">
          <img
            src={newsletterGraphic}
            alt="Newsletter Illustration"
            className="newsletter-image"
          />
          <div className="newsletter-form-container">
            <h3>Newsletter</h3>
            <p>
              We hope this newsletter finds you well. We are excited that you are visiting our site and
              hope you find the book you are looking for.
            </p>
            <div className="input-group">
              <input type="email" placeholder="Enter Your Email" />
              <button className="subscribe-btn">Submit</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
