import React from "react";
import "./HeroSection.css";
import { FaHeart, FaShoppingBasket } from "react-icons/fa";

export default function HeroSection() {
  return (
    <div className="hero-section bg-light py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Text Column */}
          <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
            <h1 className="display-5 fw-bold">
              Your Ultimate <br />
              <span className="text-highlight">★ Online Store</span> <br />
              for All Your Needs.
            </h1>
            <p className="lead mt-3">
              No code need. Plus free shippng on <span className="text-danger fw-bold">$99+</span> orders!
            </p>
            <div className="mt-4 d-flex gap-3 justify-content-center justify-content-md-start">
              <button className="btn btn-dark px-4 py-2 fw-bold">ADD TO CART</button>
              <button className="btn btn-outline-dark px-4 py-2">VIEW DETAILS</button>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-md-6 text-center position-relative">
            <img
              src="https://i.ibb.co/6X4W3hd/hero-woman.png"
              alt="Hero"
              className="img-fluid hero-image"
            />

            {/* Product Card */}
            <div className="product-card p-3 shadow rounded position-absolute">
              <img
                src="https://i.ibb.co/KhWSvZ1/cardigan.jpg"
                alt="Cozy Knit Cardigan"
                className="img-thumbnail me-2"
                style={{ width: "50px", height: "50px", objectFit: "cover" }}
              />
              <div>
                <div className="fw-bold">Cozy Knit Cardigan</div>
                <div className="text-danger fw-bold">$80</div>
              </div>
              <FaShoppingBasket className="ms-auto text-danger fs-4" />
            </div>

            {/* Likes Box */}
            <div className="likes-box d-flex align-items-center gap-2 px-3 py-2 shadow rounded position-absolute">
              <FaHeart className="text-danger fs-5" />
              <img
                src="https://randomuser.me/api/portraits/women/1.jpg"
                alt="user"
                className="rounded-circle"
                width="30"
              />
              <img
                src="https://randomuser.me/api/portraits/men/2.jpg"
                alt="user"
                className="rounded-circle"
                width="30"
              />
              <img
                src="https://randomuser.me/api/portraits/women/3.jpg"
                alt="user"
                className="rounded-circle"
                width="30"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
