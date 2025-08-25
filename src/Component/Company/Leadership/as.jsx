import React from 'react';
import "./Leadership.css";
import { Link } from "react-router-dom";   // ✅ Correct import
import person1 from "../../../assets/person1.jpg";
import person2 from "../../../assets/person2.jpg";
import person3 from "../../../assets/person3.png";
import person4 from "../../../assets/person4.jpeg";
import person5 from "../../../assets/person5.jpeg";
import person6 from "../../../assets/person6.jpeg";
import person7 from "../../../assets/person7.jpeg";
import person8 from "../../../assets/person8.jpg";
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
    <div className='container'>
      <div className='leadership'>
        <h1>Leadership</h1>

        <div className='row'>
          {leaders.map((leader, index) => (
            <div className='col-3' key={index}>
              <img src={leader.img} alt={leader.name} />    
              <h4>{leader.name}</h4>
              <p>{leader.role}</p>
              
              {/* ✅ Correct usage of Link */}
              <Link to="/leader">
                <button>Learn More</button>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Leadership;
