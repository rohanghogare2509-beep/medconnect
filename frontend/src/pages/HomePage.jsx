import React, { useState } from "react";
import axios from "axios";

function HomePage() {
  return (
    <div>
      <section className="mc-hero">
        <div className="mc-hero-inner">
          <div className="mc-hero-badge">✓ Trusted by 10,000+ Patients</div>
          <h1>Your Health, Our Priority.</h1>
          <p className="mc-hero-main">Book with Ease.</p>
          <p className="mc-hero-sub">Seamlessly schedule doctor appointments and lab tests with our modern booking platform. Quality healthcare is just a click away.</p>
          <div className="mc-hero-cta">
            <button className="mc-primary large">📅 Book Doctor</button>
            <button className="mc-ghost large">🧪 Book Lab Test</button>
          </div>
        </div>
      </section>


    </div>
  );
}

export default HomePage;
