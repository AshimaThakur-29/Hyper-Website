import React,{useState} from "react";
import "./Power.css";
import Power1 from "../../assets/Power1.png";
import Power2 from "../../assets/Power2.png";
import BgImg from "../../assets/bg img1.png";
import Power3 from "../../assets/Power3.png";
import Power4 from "../../assets/Power4.png";
import global from "../../assets/global.png";
import Footer from "../footer/Footer.jsx"

const Power = () => {
   const [showMorePDU, setShowMorePDU] = useState(false);
  const [showMoreRPP, setShowMoreRPP] = useState(false);
    const [showMoreSTS, setShowMoreSTS] = useState(false);
  const [showMore, setShowMore] = useState(false);
  return (
    <div>
    <div
      className="power"
      id="power_id"
      style={{
        backgroundImage: `url(${BgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container Remote">
        <div className=" row">
          <div className="col-6">
            <div className="units">
              <h2>Power Distribution Units (PDU)</h2>
              <p>
                Hyper Power Distribution Units (PDUs) are engineered to redefine
                efficiency, flexibility, and reliability in mission-critical
                environments. Designed for the most demanding applications, our
                PDUs support transformer capacities ranging from 300 kVA to 1660
                kVA, providing scalable solutions for operations of all sizes. {!showMorePDU && <span>...</span>}
                {showMorePDU && (
                  <span>
                    Hyper PDUs are the trusted choice for mission-critical
                    facilities, combining innovation and precision engineering to
                    power the future of digital infrastructure.Available in capacities ranging from 300 kVA to 1660 kVA in Copper or Aluminum with single or multi-output voltages, delivering robust power handling for diverse operational needs.
                  </span>
                )}

              </p>
              <button onClick={() => setShowMorePDU(!showMorePDU)}>
                {showMorePDU ? "Read less" : "Read more"}
              </button>
            </div>
          </div>

          <div className="col-6">
            <div className="power-img">
              <img
                src={Power1}
                
                alt="Power Distribution Unit"
              />
            </div>
          </div>
        </div>
         <div className=" row1">
        

          <div className="col-6">
            <div className="power-img">
              <img
                src={Power2}
                alt="Remote Power
Panels"
              />
            </div>
          </div>
            <div className="col-6">
            <div className="units">
              <h2>Remote Power
Panels (RPP)</h2>
              <p>
            Hyper Remote Power Panels (RPPs) are designed to deliver unparalleled power distribution solutions for Enterprise, Cloud, and AI Data Centers. Available in a range of sizes, our Traditional RPPs support 225A to 400A, while our High-Density RPPs, optimized for demanding applications such as AI Data Centers, offer capacities from 800A to 2400A. These units provide reliability, flexibility, and safety to meet the most demanding power management needs.{!showMoreRPP &&<span>...</span>}
            {showMoreRPP &&(
              <span>Hyper RPPs combine innovative engineering with precision manufacturing to power the future of digital infrastructure, ensuring safe, efficient, and scalable solutions for mission-critical environments, including the high-demand requirements of AI Data Centers.Designed for Enterprise and Cloud Data Centers, offering 225A to 400A capacities.</span>
            )}
              </p>
              <button onClick={()=>setShowMoreRPP(!showMoreRPP)}>
                {showMoreRPP ? "Read less":"Read more"}
              </button>
                 
            </div>
          </div>
        </div>
        <div className=" row">
          <div className="col-6">
            <div className="units">
              <h2>Static Transfer
Switches (STS)</h2>
              <p>
               Hyper Static Transfer Switch (STS) units are engineered to deliver seamless power transfer and exceptional reliability for Enterprise, Cloud, and AI Data Centers. Designed with capacities ranging from 600A to 1200A in 3-pole and 4-pole configurations, these units provide critical power continuity and advanced features to support mission-critical environments. {!showMoreSTS && <span>...</span>}
                {showMoreSTS && (
                  <span>
                   Built to the highest standards, Hyper STS units combine innovative engineering, precision manufacturing, and ISO-9001 certified quality to deliver seamless power transfer solutions for modern data centers. Whether for Enterprise, Cloud, or AI applications, Hyper STS units ensure uptime, safety, and performance in mission-critical environments.
                  </span>
                )}

              </p>
              <button onClick={() => setShowMoreSTS(!showMoreSTS)}>
                {showMoreSTS ? "Read less" : "Read more"}
              </button>
            </div>
          </div>

          <div className="col-6">
            <div className="power-img">
              <img
                src={Power3}
                
                alt="Static Transfer
Switches"
              />
            </div>
          </div>
        </div>
        <div className=" row1">
        

          <div className="col-6">
            <div className="power-img" >
              <img
                src={Power4}
                alt="Switchboards"
                style={{width:"450px"}}
                
              />
            </div>
          </div>
            <div className="col-6">
            <div className="units">
              <h2>Switchboards</h2>
              <p>
            Hyper Switchboards are designed to provide reliable and scalable power distribution solutions for Enterprise, Cloud, and AI Data Centers, supporting current capacities ranging from 1000A to 6000A. Engineered for mission-critical environments, these switchboards ensure operational efficiency, safety, and flexibility with advanced features and industry-leading design.{!showMore &&<span>...</span>}
            {showMore &&(
              <span>Hyper Switchboards combine innovation, flexibility, and high-quality construction to meet the power distribution demands of modern data centers, ensuring uptime, safety, and scalability for the most complex and demanding environments.Supports 1000A to 6000A configurations, catering to a wide range of enterprise, cloud, and AI data center needs.</span>
            )}
              </p>
              <button onClick={()=>setShowMore(!showMore)}>
                {showMore ? "Read less":"Read more"}
              </button>
                 
            </div>
          </div>
        </div>
      </div>
      
    </div>
    <div className="innovate">
  
        <div className="row">
          <div className="col-7">
<h1>Let’s Innovate Together!</h1>
<p>Schedule Your Free Consultation Now</p>
<button>contact us</button>
          </div>
          <div className="col-4">
<img src={global} alt="Global" />
          </div>
        </div>
      </div>
      <Footer/>
      </div>
    
  );
};

export default Power;
