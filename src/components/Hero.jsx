import React from "react";
import banner from "../assets/banner.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-card">
        <h2>Together, we make cancer care less lonely.</h2>
        <p className="lead">
          Join Jarurat Care — building India’s largest community for
          awareness, caregiver mentorship, and support for every family facing
          cancer.
        </p>
        <a className="cta" href="#contact">Contact Us</a>
      </div>

      <div className="banner">
        
        <img src={banner} alt="Hands joined - support and care" onError={(e)=>{e.target.style.display='none'}} />
      </div>
    </section>
  );
}
