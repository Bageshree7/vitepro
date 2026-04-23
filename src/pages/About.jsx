
import React from "react";

function About() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/1.png"
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">About Us</h2>
          <p className="text-muted">
            At <strong>GoItaly</strong>, we believe every journey should be unforgettable. We are a dedicated travel agency specializing in tailor-made trips across Italy, from the romantic canals of Venice and the art-filled streets of Florence to the breathtaking Amalfi Coast and the timeless beauty of Rome
          </p>
          <p className="text-muted">
            Whether you’re seeking cultural tours, luxury getaways, adventure holidays, or authentic local experiences, GoItaly designs personalized itineraries that bring the best of Italy to life. With expert guides, curated stays, and seamless travel planning, we ensure your Italian getaway is stress-free, immersive, and full of memories to cherish.
          </p>
          <p className="text-muted">
            Explore Italy with us — your dream trip starts here.
          </p>
          <button className="btn btn-primary mt-3">Learn More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h4>Our Mission</h4>
          <p className="text-muted">
            To craft unforgettable Italian travel experiences by blending comfort, culture, and authenticity, while ensuring every journey is seamless, personalized, and stress-free.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Vision</h4>
          <p className="text-muted">
            To become the most trusted travel partner for Italy, inspiring travelers worldwide to discover its timeless beauty, rich heritage, and hidden gems with GoItaly.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Values</h4>
          <p className="text-muted">
            Authenticity – Offering real Italian experiences that go beyond typical tours.

            Customer-Centricity – Putting travelers’ comfort and happiness at the heart of everything we do.

            Excellence – Delivering high-quality services with attention to detail.

            Trust & Transparency – Building long-term relationships with honest and reliable services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
