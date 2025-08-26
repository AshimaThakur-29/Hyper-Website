import React,{useState} from 'react'
import './Model.css'

import Footer from '../footer/Footer'
import image1 from '../../assets/image1.png'
import image2 from '../../assets/image2.jpg'
import image3 from '../../assets/image3.jpg'
import image4 from '../../assets/image4.jpg'

const Model = () => {

  return (
    <>
    <div className='container' id='model_id'>
      <div className='model'>

        <h1>The Hyper Manufacturing Model:</h1>
        <h3>Efficiency Redefined; Results Amplified</h3>
      </div>
      <div className='row align-items-center mb-5'>
          <div className='col-lg-6 col-md-12 text-center mb-4 mb-lg-0'>
            <div className='model-img'>
            <img src={image1} />
            </div>
          </div>
          <div className='col-lg-6 col-md-12'>
            <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingOne">
      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Seamless Production
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       <p>Step into a world of simplicity and efficiency, where our manufacturing solutions seamlessly streamline your operations, unleashing unmatched productivity.</p>
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingTwo">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Simplified Order Management
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       <p>Simplify your life with our order management portal, HyperSpace MES, empowering you to maintain effortless operations and manage complexity with ease.</p>
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        Enhanced Team Communication
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       <p>
       Unlock team collaboration and ensure focused workflow communication with unmatched connectivity.

       </p>
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" id="headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        Elevate Quality Control 
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       <p>
       Unlock team collaboration and ensure focused workflow communication with unmatched connectivity.

       </p>
      </div>
    </div>
  </div>
</div>
          </div>
         
                </div>
              </div>
            <div className='world container'>
  <h1>World Class Training and Support</h1>
  <div className="row justify-content-center">

    <div className='col-lg-4 col-md-6 col-sm-12'>
      <div className='world-content1'>
        <img src={image2}/>
        <h4>On-Site Guidance</h4>
        <p>
          Hyper’s industry-leading team, backed by ISO-9001 Certification, ensures knowledge transfer,
          training, and safeguards to uphold the highest standards for your operations.
        </p>
      </div>
    </div>

    <div className='col-lg-4 col-md-6 col-sm-12'>
      <div className='world-content1'>
        <img src={image3}/>
        <h4>Robust Digital Documentation</h4>
        <p>
          Keep your team up to date with easy access to the latest product and manufacturing work instructions.
        </p>
      </div>
    </div>

    <div className='col-lg-4 col-md-6 col-sm-12'>
      <div className='world-content1'>
        <img src={image4}/>
        <h4>Compliance and Safety</h4>
        <p>
          Our hands-on training ensures compliance with all NFPA70e and OSHA regulations.
          Additionally, all products built on-site are UL-Certified.
        </p>
      </div>
    </div>

  </div>
</div>

    
            <Footer/>
            </>

            )
}

            export default Model
