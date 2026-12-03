import React from "react";
import riya from "../assets/Riya.jpg.png";
import Ananya from "../assets/Ananya.png";
import Meera from "../assets/Meera.png";
import "./Artists.css";

function Artists() {
  return (
    <div className="artists-page">

      <h1>Our Artists</h1>

      <p className="intro">
        Meet talented artists who create beautiful handmade products
        for Artify.
      </p>

      <h2>Featured Artists</h2>

      <div className="artists-container">

        <div className="artist-card">
          <img src={riya} alt="Riya Sharma" />
          <h3>Riya Sharma</h3>
          <p>Painter & Canvas Artist</p>
        </div>

        <div className="artist-card">
          <img src={Ananya} alt="Ananya Patil" />
          <h3>Ananya Patil</h3>
          <p>Handmade Jewellery Artist</p>
        </div>

        <div className="artist-card">
          <img src={Meera} alt="Meera Joshi" />
          <h3>Meera Joshi</h3>
          <p>Craft & Home Décor Artist</p>
        </div>

      </div>

    </div>
  );
}

export default Artists;