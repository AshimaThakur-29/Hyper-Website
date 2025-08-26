import React, { useState } from 'react';
import './Form.css';
import { GiCancel } from "react-icons/gi";

const Form = ({ isOpen, handleClose }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState(""); 

  if (!isOpen) return null;

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const dataSubmit = async (e) => {
    e.preventDefault();

    let formData = new FormData();
    formData.append("access_key", "3b07fe3e-65a8-40ec-857a-13b371eccee3");
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("company", data.company);
    formData.append("message", data.message);

    try {
      let result = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      let res = await result.json();
      console.log(res, 'res')
      if (res.success) {
        setStatus("✅ Thanks! Your message has been sent.");
        setData({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("❌ Something went wrong. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("⚠️ Network error. Please try again later.");
    }
    console.log("submitting:", data)
  };

  return (
    <div className="form-container">
      <form className="form-box" onSubmit={dataSubmit}>
        <div className='form-header'>
          <h1>Join Us</h1>
          <GiCancel className='close-icon' onClick={handleClose} />
        </div>
        <p>Ready to move forward? Fill in your details and let’s discuss how we can help!</p>

        <input
          type='text'
          name='name'
          placeholder='Name'
          value={data.name}
          onChange={handleChange}
          required
        />

        <input
          type='email'
          name='email'
          placeholder='Email'
          value={data.email}
          onChange={handleChange}
          required
        />

        <input
          type='text'
          name='company'
          placeholder='Company'
          value={data.company}
          onChange={handleChange}
          required
        />

        <textarea
          name='message'
          placeholder='Message...'
          rows="4"
          value={data.message}
          onChange={handleChange}
          required
        />

        <button type='submit'>Submit</button>

        {status && <p className="form-status">{status}</p>}
      </form>
    </div>
  );
};

export default Form;
