import React from "react";
import "./Why.css";

function Why() {
  return (
    <div className="why-page">

      {/* HERO SECTION */}
      <section className="why-hero">
        <h1>Why Artify? 🎨</h1>

        <p>
          Artify is a platform created to bring artists and art lovers
          together in one creative space.
        </p>
      </section>


      {/* ABOUT ARTIFY */}
      <section className="why-section">

        <h2>What is Artify?</h2>

        <p>
          Artify is an online platform where users can discover,
          explore and purchase beautiful handmade artworks.
          We believe that every artwork has its own story,
          creativity and emotion behind it.
        </p>

      </section>


      {/* WHY ARTIFY */}
      <section className="why-section">

        <h2>Why Choose Artify?</h2>

        <div className="why-cards">

          <div className="why-card">
            <h3>🎨 Unique Art</h3>

            <p>
              Discover creative and unique handmade artworks
              that bring personality and beauty to your space.
            </p>
          </div>


          <div className="why-card">
            <h3>🧑‍🎨 Support Artists</h3>

            <p>
              Artify provides artists with a platform to
              showcase their creativity and reach art lovers.
            </p>
          </div>


          <div className="why-card">
            <h3>❤️ Made with Passion</h3>

            <p>
              Every handmade creation represents imagination,
              effort and passion.
            </p>
          </div>


          <div className="why-card">
            <h3>🛍️ Easy Shopping</h3>

            <p>
              Browse products, explore their details,
              add them to your cart and enjoy a simple
              shopping experience.
            </p>
          </div>

        </div>

      </section>


      {/* OUR MISSION */}
      <section className="why-section mission">

        <h2>Our Mission 🌟</h2>

        <p>
          Our mission is to create a space where creativity
          is appreciated, artists are supported and everyone
          can discover art that connects with them.
        </p>

      </section>


      {/* OUR VISION */}
      <section className="why-section vision">

        <h2>Our Vision ✨</h2>

        <p>
          We envision a world where art is accessible to everyone
          and every artist gets an opportunity to share their
          creativity with the world.
        </p>

      </section>


      {/* CLOSING */}
      <section className="why-ending">

        <h2>Art is more than what you see.</h2>

        <p>
          It is creativity, expression and emotion.
        </p>

        <h3>Welcome to Artify 🎨</h3>

      </section>

    </div>
  );
}

export default Why;