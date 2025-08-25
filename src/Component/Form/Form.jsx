import React from 'react'
import './Form.css'
import { GiCancel } from "react-icons/gi";

const Form = ({ isOpen, handleClose }) => {
  if (!isOpen) return null; 

  return (
    <div className="form-container">
      <form className="form-box">
        <div className='form-header'>
          <h1>Join Us</h1>
          <GiCancel className='close-icon' onClick={handleClose} />
        </div>
        <p>Ready to move forward? Fill in your details and lets discuss how we can help!</p>
        <input type='text' placeholder='Name' required />
        <input type='email' placeholder='Email' required />
        <input type='text' placeholder='Company' required />
        <textarea placeholder='Message...' rows="4" required />
        <button type='submit'>Submit</button>
      </form>
    </div>
  );
};

export default Form;
