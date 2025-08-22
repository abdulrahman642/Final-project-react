import React from "react";
import { FaSearch } from "react-icons/fa";
import { FiHeadphones } from "react-icons/fi";

const categories = [
  "Photography", "Arts", "Adventure", "Action", "Games",
  "Movies", "Comics", "Biographies", "Children's Books",
  "Historical", "Contemporary", "Classics", "Education"
];

export default function Navbar2() {
  return (
    <>
      
      <div className="bg-warning py-2 px-3 overflow-auto d-flex gap-3 text-nowrap">
        {categories.map((cat, index) => (
          <span key={index} className="text-dark small fw-semibold">{cat}</span>
        ))}
      </div>

      
      <nav className="navbar navbar-expand-lg bg-warning py-3">
        <div className="container">
          
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <div className="fs-3 text-warning bg-white rounded-circle p-1 fw-bold">P</div>
            <span className="fw-bold fs-4 text-dark">Pixio</span>
          </a>

          
          <form className="d-flex mx-auto w-50 bg-white rounded overflow-hidden shadow-sm">
            <select className="form-select border-end w-auto">
              <option>All Categories</option>
              {categories.map((cat, index) => (
                <option key={index}>{cat}</option>
              ))}
            </select>
            <input className="form-control border-0" type="search" placeholder="Search for products" />
            <button className="btn btn-light border-start">
              <FaSearch />
            </button>
          </form>

          
          <div className="d-flex align-items-center ms-auto gap-2">
            <FiHeadphones size={28} className="text-success" />
            <div className="text-end">
              <div className="small fw-bold">24/7 SUPPORT</div>
              <div className="fw-bold text-dark">+123 456 789</div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
