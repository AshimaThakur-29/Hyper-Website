import React from 'react'
import "./Leader.css";
import person1 from "../../assets/person1.jpg";
import person2 from "../../assets/person2.jpg";
import person3 from "../../assets/person3.png";
import person4 from "../../assets/person4.jpeg";
import person5 from "../../assets/person5.jpeg";
import person6 from "../../assets/person6.jpeg";
import person7 from "../../assets/person7.jpeg";
import person8 from "../../assets/person8.jpg";

const Leader = (props) => {
  const leaders = props.data
  // const leaders = [
  //   { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person1,paragraph:"Franklin Herrera is a highly experienced Operations Management Professional with a proven track record of success in large manufacturing environments. With over 25 years of experience across a range of industries, including pharma, power distribution, and mission critical market segments, he brings a wealth of expertise and a broad perspective to his role as a member of Hyper’s Executive Team." },
  //   { name: "Dennis Strieter", role: "Co-Founder & Chief Revenue Officer", img: person2 },
  //   { name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person3 },
  //   { name: "Christina Waller", role: "VP, Finance", img: person4 },
  //   { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person5 },
  //   { name: "Christina Waller", role: "VP, Finance", img: person6 },
  //   { name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person7 },
  //   { name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person8 }
  // ];

  return (
    <div className="leader">
      {leaders.map((leader, index) => (
        <div className="lead" key={index}>


          <div className="lead-content">
            <div className="lead-left">
              <img src={leader.img} alt={leader.name} />
            </div>
            <div className="lead-right">
              <h4>{leader.name}</h4>
              <p>{leader.role}</p>
              <p>{leader.paragraph}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Leader;
