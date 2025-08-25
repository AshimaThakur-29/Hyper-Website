import React,{useState} from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
   const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
    const closeMenu = () => {
    setIsOpen(false);
  };
  return (
    <div>
      <div className='nav '>
        <div className='nav-left'>
          <img
            width="200"
            height="65"
            src="https://hypersolutions.com/wp-content/uploads/Hyper-Logo-Blue-1.png"
            alt="Hyper Solutions"
            decoding="async"
          />
        </div>
          <div className='hamburger' onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
             <div className={`nav-right ${isOpen ? "open" : ""}`}>
          <NavLink to="/Product" className={({ isActive }) => isActive ? "active-link" : ""}>
            Products
          </NavLink>

          <NavLink to="/Service" className={({ isActive }) => isActive ? "active-link" : ""}>
            Services
          </NavLink>

          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
            Partners
          </NavLink>

          <NavLink to="/Company" className={({ isActive }) => isActive ? "active-link" : ""}>
            Company
          </NavLink>

          <NavLink to="/News" className={({ isActive }) => isActive ? "active-link" : ""}>
            News
          </NavLink>

          <NavLink to="/Career" className={({ isActive }) => isActive ? "active-link" : ""}>
            Careers
          </NavLink>

       
        </div>
      </div>
    </div>
  );
};

export default Navbar;
