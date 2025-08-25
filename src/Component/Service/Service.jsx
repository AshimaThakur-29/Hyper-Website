import React from 'react'
import'./Service.css';
import { FaArrowDown } from "react-icons/fa6";
import Renew from './Renew.jsx';

const Service = () => {
  return (
    <div>
      <div className='Service' id='Service'>
        <video className='background-video' autoplay="" muted="" loop="" playsinline="" src="https://hypersolutions.com/wp-content/uploads/Services-Video.mp4" data-object-fit="cover"></video>
        <div className='container'>
          <div className='overlay'>
          <div className='Satellites'>
            <h1>Services:</h1>
            <h3>Welcome to the Hyper Manufacturing Model!</h3>
            <p>Our Services provide tailored solutions that minimize downtime and maximize operational efficiency, ensuring our clients are always supported</p>
             <div className='jumpdown-install'>
             <a href="#install_id"><FaArrowDown /></a>
                    </div>
          </div>
          </div>
        </div>
      </div>
      <div className='install' id='install_id'>
        <div  className='container'>
          <div className='heading'>
          <p>
            At Hyper Solutions, we don’t just deliver high-quality products – we deliver peace of mind. We strengthen relationships by offering a seamless, process-driven approach to resolving any challenges. We deliver exceptional services that match the superior quality of our products, ensuring every aspect of your experience with Hyper is seamless and reliable. We know that while our products are built to excel, no system is entirely risk-free. The real question isn’t whether you’ll need support – it’s who you trust to deliver it when you do. With Hyper Solutions, you’re backed by a team dedicated to ensuring your success, every step of the way.
          </p>
          </div>
          <div className='operation'>
            <div className='operation-left'>
<h2>Installation
Services</h2>
<p>Our installation services are designed with simplicity and reliability at every stage. With expert start-up assistance and safeguards to address potential risks during installation, we ensure your equipment is fully operational and performing to specification from day one. With our extended warranty covering both parts and labor, we provide peace of mind that your investment is protected, allowing you to focus on scaling your business with confidence.</p>
<p>Each installation is executed with precision and attention to detail, supported by clear</p>
<p>communication to keep you informed and assured throughout the process.</p>
            </div>
             <div className='operation-right'>
              <h2>Operational
Services</h2>
<p>Our operational services are tailored to sustain and enhance the performance you rely on. By offering comprehensive coverage for parts and labor, without the need for additional maintenance visits, we simplify operational upkeep. This allows your team to remain focused on core objectives, knowing that critical systems are managed with care.</p>
<p>We are committed to delivering 100% uptime, 100% of the time. Through thoughtful planning and dependable execution, we provide solutions you can trust to perform, every time.</p>
            </div>
          </div>
        </div>
 

      </div>
<Renew/>
    </div>
    
  )
}

export default Service
