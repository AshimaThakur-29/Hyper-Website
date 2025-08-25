import React from 'react'
import'./Product.css';
import {Link} from 'react-router-dom';
import Power from './Power.jsx';
import { FaArrowDown } from "react-icons/fa6";
import vedio from "../../assets/service.mp4"
const Product = () => {
  return (
    <>
      <div className='product' id='product'>
        <div className='Container'>
         <video 
  className="background-video"
  autoPlay
  muted
  loop
  playsInline
>
  <source src={vedio} type="video/mp4" />
</video>

          <div className='overlay'>
          <div className='Satellites'>
            <h1>Our Products:</h1>
            <h4>Engineered and Manufactured to your Exacting Needs</h4>
             <p>Join Hyper to experience the power of true collaboration. Scale your current manufacturing capabilities by leveraging our expert teams to build the digital infrastructure future.</p>
       <div className='jumpdown-install'>
                   <a href="#power_id"><FaArrowDown /></a>
                          </div>
          </div>
          </div>
        </div>
      </div>
    <Power/>
    </>
  )
}

export default Product
