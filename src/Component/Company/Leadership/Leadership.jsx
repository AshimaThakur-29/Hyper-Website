import React from 'react';
import "./Leadership.css";
import { Link } from "react-router-dom"
import person1 from "../../../assets/person1.jpg";
import person2 from "../../../assets/person2.jpg";
import person3 from "../../../assets/person3.png";
import person4 from "../../../assets/person4.jpeg";
import person5 from "../../../assets/person5.jpeg";
import person6 from "../../../assets/person6.jpeg";
import person7 from "../../../assets/person7.jpeg";
import person8 from "../../../assets/person8.jpg";
import vedio from"../../../assets/bg-vedio1.mp4";
import bg from"../../../assets/bg img3.png";
import Leader from '../Leader.jsx';

const Leadership = () => {
    const leaders = [
        { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person1 },
        { name: "Dennis Strieter", role: "Co-Founder & Chief Revenue Officer", img: person2 },
        { name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person3 },
        { name: "Christina Waller", role: "VP, Finance", img: person4 },
        { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person5 },
        { name: "Christina Waller", role: "VP, Finance", img: person6 },
        { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person7 },
        { name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person8 }
    ];

    return (
        <div>
        <div className='container ' id='leadership'>
            <div className='leadership'>
                <h1>Leadership</h1>

                <div className='row'>
                    {leaders.map((leader, index) => (
                        <div className='col-3' key={index}>
                            <img src={leader.img} alt={leader.name} />
                            <h4>{leader.name}</h4>
                            <p>{leader.role}</p>
                            <Link to="/leader">
                                <button>Learn More</button>
                            </Link>
                        </div>
                    ))}
                </div>

            </div>

        </div>
        <div className='mission'>
<div className='mission-back'>
     <video
          autoPlay
          muted
          loop
          playsInline
          className="mission-vedio"
        >
          <source src={vedio} type="video/mp4" />
        </video>
</div>
<div className='mission-front'>
    <h1>Our Mission:</h1>
    <p>At Hyper Solutions, our mission is to be your most trusted private manufacturer of data center infrastructure solutions. As your go-to partner, we serve as a strategic extension of your company, building solutions designed specifically for your needs. With a commitment to transparency and dedicated manufacturing capacity, we empower your business to thrive.</p>
</div>
        </div>
        <div className='build'>
            <div className='build-back'>
<img src={bg} alt='backgrund'/>
            </div>
            <div className='build-front'>
<h3>Build the Future with Us!</h3>
<button><Link to="/Career">Explore Careers</Link></button>
            </div>
        </div>

        </div>
    )
}

export default Leadership;
