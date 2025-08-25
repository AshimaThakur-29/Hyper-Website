import React from 'react'
import "./News.css";
import { FaArrowDown } from "react-icons/fa6";
import vedio from "../../assets/bg-vedio2.mp4";
// import Resource from './Resource.jsx';
import Footer from '../footer/Footer.jsx';

const News = () => {
    return (
        <>
        <div >
        <div className='new' id='new'>
            <div className='new-bg'>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="background-video"
                >
                    
                        <source src={vedio} type="video/mp4" />

                
                </video>
            </div>
            <div className='overlay'>
            <div className='Satellites'>
                <h1>HyperPulse Newsroom</h1>
                <h3>Powering Insights. Driving Innovation.</h3>
                <p>Our Services provide tailored solutions that minimize downtime and maximize operational efficiency, ensuring our clients are always supported</p>
                <div className='jumpdown-install'>
                    <a href="#install_id"><FaArrowDown /></a>
                </div>
            </div>
            </div>
        </div>
        </div>
{/* <Resource/> */}
<Footer/>
        </>
    )
}

export default News
