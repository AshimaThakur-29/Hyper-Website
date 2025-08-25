import React from 'react'
import image5 from'../../assets/image5.png'
import { MdOutlineMail } from "react-icons/md";
import'./Footer.css'
const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-left'>
        <div className='footer-left1'>
            <ul>
                <li><a href='/product'>Products</a></li>
                <li><a href='/Service'>Services</a></li>
                <li><a href='/partner'>Partners</a></li>
                <li><a href='#'>Company</a></li>
                <li><a href='#'>News</a></li>
                <li><a href='#'>Careers</a></li>
                <li><a href='#'>Events</a></li>
                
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
        <img src={image5}/>
      </div>
      <div className='footer-right'>
  <form>
    <MdOutlineMail />
    <label>
       Add Email for Updates *
    </label>
    <input 
      type="email" 
      id="email" 
      name="email" 
      placeholder="Enter your email" 
      required 
    />
    <button type="submit">Submit</button>
  </form>
</div>

    </div>
  )
}

export default Footer
