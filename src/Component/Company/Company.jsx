import React, { useState } from 'react'
import "./Company.css";
import { FaArrowDown } from "react-icons/fa6";
import image from "../../assets/bg img4.png";
import Form from '../Form/Form.jsx';
import Leadership from './Leadership/Leadership.jsx';
import Footer from '../footer/Footer.jsx';
const Company = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const handleOpen = () => setIsFormOpen(true);
  const handleClose = () => setIsFormOpen(false);
  return (
    <>
      <div>
        <div className='company'>
          <div className='company-bg'>
            <img src={image} alt='bg img' />
          </div>
          <div className='company-front'>
            <div className='overlay'>
              <div className='Satellites'>
                <h1>Our Purpose:</h1>
                <h3>Powering Innovation</h3>
                <p>Our purpose fuels everything we do — we live for quality, thrive on speed, and deliver with unwavering transparency. To us, limits are mere illusions; we empower our team to think big and build the extraordinary. Join us as we redefine what’s possible and shape the future</p>
                <div className='Partner-btn'>

                  <button onClick={handleOpen}>Join Hyper</button>

                </div>
                <div className='jumpdown'>
                  <a href="#leadership"><FaArrowDown /></a>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
      <Form isOpen={isFormOpen} handleClose={handleClose} />
      <Leadership />
      <Footer />
    </>
  )
}

export default Company
