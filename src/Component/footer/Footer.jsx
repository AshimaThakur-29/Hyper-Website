import React, { useState } from 'react'
import image5 from '../../assets/image5.png'
import { MdOutlineMail } from "react-icons/md";
import './Footer.css'

const Footer = () => {
  const [formData, setData] = useState({ email: "" });
  const [status, setStatus] = useState("");

  const handlechange = (e) => {
    setData({ ...formData, [e.target.name]: e.target.value }); 
  };

  const formsubmit = async (e) => {
    e.preventDefault();

    let data = new FormData();
    data.append("access_key", "3b07fe3e-65a8-40ec-857a-13b371eccee3");
    data.append("email", formData.email);

    try {
      let result = await fetch("https://api.web3forms.com/submit", {
        method: "POST", 
        body: data,
      });
      let res = await result.json();
      console.log(res, 'res')
      if (res.success) {
        setStatus("✅ Thanks! Your message has been sent.");
        setData({ email: ""});
      } else {
        setStatus("❌ Something went wrong. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("⚠️ Network error. Please try again later.");
    }
  };

  return (
    <div className='footer'>
      <div className='footer-left'>
        <div className='footer-left1'>
          <ul>
            <li><a href='/product'>Products</a></li>
            <li><a href='/Service'>Services</a></li>
            <li><a href='/partner'>Partners</a></li>
            <li><a href='/Company'>Company</a></li>
            <li><a href='/News'>News</a></li>
            <li><a href='/Career'>Careers</a></li>
          
          </ul>
        </div>
        <div className='footer-left2'>
          <ul>
            <li><a href='#'>Terms and Conditions</a></li>
            <li><a href='#'>Warranty</a></li>
            <li><a href='#'>Brands Guidelines</a></li>
            <li><a href='#'>Privacy Policy</a></li>
            <li><a href='#'>HyperSpace</a></li>
          </ul>
        </div>
      </div>
      <div className='footer-center'>
        <img src={image5} alt="logo"/>
      </div>
      <div className='footer-right'>
        <form onSubmit={formsubmit}>
          <MdOutlineMail />
          <label>Add Email for Updates *</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
            value={formData.email}
            onChange={handlechange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Footer;
