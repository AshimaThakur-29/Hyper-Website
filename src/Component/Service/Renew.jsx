import React from 'react'
import './Renew.css'
 import bg from "../../assets/bg-vedio1.mp4";
 import img from "../../assets/img1.png";
 import icon1 from "../../assets/icon1.png";
  import icon2 from "../../assets/icon2.png";
   import icon3 from "../../assets/icon3.png";
    import icon4 from "../../assets/icon4.png";
     import icon5 from "../../assets/icon5.png";
     import bg1 from "../../assets/bg img3.png";
     import Footer from"../footer/Footer.jsx"
const Renew = () => {
  return (
    <div>
                   <div className='renew'>
  <video
    className="bg-video"
    autoPlay 
    muted 
    loop 
    playsInline>
      <source
       src={bg}
      />
      </video> 
      <div className='renew-content'>
        <img src={img}/>
      </div>
</div>
<div className="Extend">
  <div className="Extend-bg">
    <img src={bg1} alt="background" />
  </div>

  <div className=" Extend-front">
    <div className="row text-center">
      <div className="col-4">
        <img src={icon1} alt="icon" />
        <h3>Construction Contract</h3>
        <p>Comprehensive damage coverage during installation.</p>
      </div>

      <div className="col-4">
        <img src={icon2} alt="icon" />
        <h3>Start-Up Verification</h3>
        <p>On-site installation review and verification.</p>
      </div>

      <div className="col-4">
        <img src={icon3} alt="icon" />
        <h3>Commissioning Support</h3>
        <p>Stand-by services support during all levels of CX.</p>
      </div>
<div className='row'>
      <div className="col-4">
        <img src={icon4} alt="icon" />
        <h3>Extended Warranty</h3>
        <p>100% coverage when purchased with equipment.</p>
      </div>

      <div className="col-4">
        <img src={icon5} alt="icon" />
        <h3>Contracts</h3>
        <p>100% coverage for parts and labor, PM’s not required.</p>
      </div>
    </div>
    </div>  
  </div>
</div>
<Footer/>
    </div>
  )
}

export default Renew
