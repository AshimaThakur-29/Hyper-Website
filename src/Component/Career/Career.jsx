import React from 'react'
import { Link } from 'react-router-dom';
import"./Career.css"
import { FaArrowDown } from "react-icons/fa6";
import Position from './Position.jsx';
const Career = () => {
  return (
    <>
    <div className='career'>
      <div className='career-bg'>

      </div>
       <div className='overlay'>
          <div className='Satellites'>
            <h1>Build the Future with Us</h1>
            
            <p>At Hyper Solutions, we’re not just looking for employees; we’re seeking trailblazers who are passionate about innovation and committed to excellence. </p>
            <div className='career-btn'>

              <button><Link to = "/Partner">Explore Partner</Link></button>

            </div>
            <div className='jumpdown'>
              <a href="#position"><FaArrowDown /></a>
            </div>
        
          </div>
          </div>
    </div>
    <Position/>
    </>
  )
}

export default Career
