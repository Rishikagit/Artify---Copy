
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <p className="small-title">HANDMADE WITH LOVE ✨</p>

          <h1>
            Discover the Beauty of
            <span> Handmade Art</span>
          </h1>

          <p className="hero-text">
            Explore unique handmade creations crafted with passion,
            creativity and love by talented artists.
          </p>

          <Link to="/products" className="explore-btn">
            Explore Collection →
          </Link>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>

          <div className="hero-card">
            <span>✿</span>
            <h3>Made by Hand</h3>
            <p>Made with creativity & care</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <p className="section-subtitle">EXPLORE OUR WORLD</p>
        <h2>Shop By Category</h2>

        <div className="category-grid">

          <div className="category-card">
            <div className="category-icon">🧶</div>
            <h3>Crochet</h3>
            <p>Beautiful handmade crochet</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🎨</div>
            <h3>Clay Art</h3>
            <p>Creative clay creations</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🪢</div>
            <h3>Macrame</h3>
            <p>Handcrafted macrame pieces</p>
          </div>

          <div className="category-card">
            <div className="category-icon">💍</div>
            <h3>Jewellery</h3>
            <p>Unique handmade jewellery</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🖼️</div>
            <h3>Wall Art</h3>
            <p>Art for your beautiful home</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🏮</div>
            <h3>Home Decor</h3>
            <p>Decor made with love</p>
          </div>

        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <p className="section-subtitle">HANDPICKED FOR YOU</p>
        <h2>Featured Creations</h2>

        <div className="featured-grid">

          <div className="featured-card">
            <div className="product-placeholder">🌸</div>
            <div className="product-info">
              <h3>Handmade Floral Art</h3>
              <p>Beautiful handcrafted creation</p>
            </div>
          </div>

          <div className="featured-card">
            <div className="product-placeholder">🧶</div>
            <div className="product-info">
              <h3>Cozy Crochet</h3>
              <p>Made with love and creativity</p>
            </div>
          </div>

          <div className="featured-card">
            <div className="product-placeholder">🏺</div>
            <div className="product-info">
              <h3>Artisan Pottery</h3>
              <p>Unique handmade pottery</p>
            </div>
          </div>

          <div className="featured-card">
            <div className="product-placeholder">🪴</div>
            <div className="product-info">
              <h3>Boho Home Decor</h3>
              <p>Perfect for your space</p>
            </div>
          </div>

        </div>

        <Link to="/products" className="view-btn">
          View All Products
        </Link>
      </section>

      {/* Why Artify */}
      <section className="why-artify">
        <p className="section-subtitle">WHY ARTIFY?</p>
        <h2>Made Different. Made With Heart. ❤️</h2>

        <div className="why-grid">

          <div className="why-card">
            <span>🤲</span>
            <h3>100% Handmade</h3>
            <p>
              Every creation is carefully handmade by talented artists.
            </p>
          </div>

          <div className="why-card">
            <span>✨</span>
            <h3>Truly Unique</h3>
            <p>
              Discover one-of-a-kind products you won't find everywhere.
            </p>
          </div>

          <div className="why-card">
            <span>🎨</span>
            <h3>Creative Artists</h3>
            <p>
              Support creative minds and their beautiful craftsmanship.
            </p>
          </div>

          <div className="why-card">
            <span>💝</span>
            <h3>Made With Love</h3>
            <p>
              Each piece carries the warmth and care of its creator.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <p>READY TO FIND SOMETHING SPECIAL?</p>

        <h2>
          Bring Handmade Magic Into Your Life ✨
        </h2>

        <Link to="/products" className="cta-btn">
          Start Exploring
        </Link>
      </section>

    </div>
  );
}

export default Home;
