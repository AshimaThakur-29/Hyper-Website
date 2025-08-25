import React, { useState } from 'react';
import './Partner.css';
import Model from './Model';
import { FaArrowDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import Form from '../Form/Form.jsx';
const Partner = () => {
      const [isFormOpen, setIsFormOpen] = useState(false);

  const handleOpen = () => setIsFormOpen(true);
  const handleClose = () => setIsFormOpen(false);
  return (< >
    <div className='partner' id='partner'>
      <div >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="background-video"
        >
          <source
            src="https://hypersolutions.com/wp-content/uploads/Satellite-Partners.mp4"
          />
        </video>
      </div>
      <div className='overlay'>
        <div className='Satellites'>

          <h1>Hyper Satellites:</h1>
          <h4>Welcome to the Hyper Manufacturing Model!</h4>
          <p>
            Join Hyper to experience the power of true collaboration. Scale your
            current manufacturing capabilities by leveraging our expert teams to
            build the digital infrastructure future.
          </p>
          <div className='Partner-btn'>

            <button onClick={handleOpen}>Join Hyper</button>

          </div>
          <div className='jumpdown'>
            <a href="#model_id"><FaArrowDown /></a>
          </div>
        </div>
      
      </div>
    </div>
    <Form isOpen={isFormOpen} handleClose={handleClose} />
    <Model />
  </>
  );
};

export default Partner;
