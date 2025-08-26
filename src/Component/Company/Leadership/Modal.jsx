// Modal.js
import React from "react";
import "./Modal.css";

const Modal = ({ show, onClose, leader }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>✖</button>
        <img src={leader.img} alt={leader.name} />      <h2>{leader.name}</h2>
  
        <h5>{leader.role}</h5>
        <p>
          {leader.content} 
        </p>
      </div>
    </div>
  );
};

export default Modal;
