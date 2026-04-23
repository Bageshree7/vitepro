
import React from "react";

function Service() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/1.png"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
            At GoItaly, we believe every journey should be unforgettable. We are a dedicated travel agency specializing in tailor-made trips across Italy, from the romantic canals of Venice and the art-filled streets of Florence to the breathtaking Amalfi Coast and the timeless beauty of Rome.

Whether you’re seeking cultural tours, luxury getaways, adventure holidays, or authentic local experiences, GoItaly designs personalized itineraries that bring the best of Italy to life. With expert guides, curated stays, and seamless travel planning, we ensure your Italian getaway is stress-free, immersive, and full of memories to cherish.
          </p>
          <button className="btn btn-success mt-3">Explore More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/travel.jpg"
            alt="Travel Planning & Customization"
            className="img-fluid mb-3"
          />
          <h4>Travel Planning & Customization</h4>
          <p className="text-muted">
            We create tailor-made itineraries to match your travel style, from luxury escapes to budget-friendly adventures. Whether it’s culture, food, history, or beaches – your Italy trip is personalized to perfection.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/acc.jpg"
            alt="Accommodation & Stays"
            className="img-fluid mb-3"
          />
          <h4>Accommodation & Stays</h4>
          <p className="text-muted">
           From luxury hotels to countryside villas, we arrange the perfect stay to suit your comfort and budget. Experience Italy’s charm with handpicked accommodations, including authentic farmhouses.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/tran.jpg"
            alt="Transportation & Transfers"
            className="img-fluid mb-3"
          />
          <h4>Transportation & Transfers</h4>
          <p className="text-muted">
            Enjoy seamless travel with our flight bookings, private transfers, and train tickets across Italy. We also provide car rentals and chauffeur services for hassle-free exploration.
          </p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/act.jpg"
            alt="Experiences & Activities"
            className="img-fluid mb-3"
          />
          <h4>Experiences & Activities</h4>
          <p className="text-muted">
            Discover Italy through curated experiences like wine tours, cooking classes, hiking, and guided city walks. From art museums to festivals, we make sure you live Italy beyond sightseeing.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/cruise.jpg"
            alt="Cruise bookings around the Mediterranean"
            className="img-fluid mb-3"
          />
          <h4>Cruise bookings around the Mediterranean</h4>
          <p className="text-muted">
            Sail the Mediterranean with luxury cruise packages featuring iconic ports like Venice, Naples, and Sicily. We handle all bookings to give you a smooth and scenic sea journey.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/pic.jpg"
            alt="Photography tours & honeymoon specials"
            className="img-fluid mb-3"
          />
          <h4>Photography tours & honeymoon specials</h4>
          <p className="text-muted">
            Capture Italy’s timeless beauty with guided photography tours and professional shoots. Perfect for travelers, honeymooners, and influencers who want picture-perfect memories.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Service;
