
import { Link } from 'react-router-dom';
import './nav.css'
import 'boxicons/css/boxicons.min.css';

export default function Navbar(){
    return(
          <nav className="navbar navbar-expand-lg">
  <div className="container">
    

    <button
      className="navbar-toggler bg-white"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mx-auto mb-2 mb-lg-0 fs-5">
        <li className="nav-item">
          <Link className="nav-link " to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " to="/shoppage">Shop</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " href="#">About Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " href="#">Contact Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " href="#">Blog</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " to="/cardproduct">Card</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " href="#">Products</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link " href="#">Profile</Link>
        </li>
      </ul>
<div className='d-flex align-items-center gap-3'>
  <Link className="nav-link " to="/login">Login</Link>
  <Link className="nav-link " href="#">Register</Link>
</div>
      <div className='ms-3 gap-2 d-flex align-items-center'>
        <i className='bx bx-cart  fs-4'></i>
        <i className='bx bx-heart  fs-4'></i>
      </div>
    </div>
  </div>
</nav>

    )
}