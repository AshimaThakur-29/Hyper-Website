import React,{useState} from 'react'
import "./Position.css";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";
import { GrCurrency } from "react-icons/gr";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import Footer from '../footer/Footer.jsx';


const Position = () => {

  return (
    <>
    <div className='position' id='position'>
        <div >
        <div className='position-bg'>

        </div>
  <div className='position-front container' >

      <h2>How We Take Care of You</h2>
      <div className='position1'>
        
         <GrCurrency />
         <h1>Competitive Pay</h1>
         <p>Every ounce of effort deserves its due recognition. That’s why we ensure our compensation aligns with the dedication you bring, offering competitive salaries for all our positions</p>

      </div>
      <div className='position1'>
         <FaRegClock />
         <h1>Flexible Schedule</h1>
         <p>Our ethos? Work passionately, relax fully. Generous Paid Time Off included.</p>
      
       
      </div>
      <div className='position1'>
        <MdOutlineHealthAndSafety />
        <h1>Comprehensive Health</h1>
        <p>Hyper is committed to the health of our team. We provide all employees with a robust health plan and generously cover a substantial part of it.</p>
      </div>
      <div className='position1'>
         <MdKeyboardDoubleArrowUp />
         <h1>Accelerated Growth</h1>
         <p>As Hyper rapidly scales, we provide unmatched opportunities for industry growth, paired with insights from its brightest minds.</p>
      </div>
    </div>
    </div>
   
    </div>
  <Footer/>
    </>
  )
}

export default Position
