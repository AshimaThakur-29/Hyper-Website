import React from "react";
import "./Resource.css";
import image1 from"../../assets/news1.png";
import image2 from "../../assets/new2.png";
import image3 from "../../assets/new3.png";
import image4 from "../../assets/new4.jpg";
import image5 from "../../assets/new5.png";
import image6 from "../../assets/new6.png";
import image7 from "../../assets/new7.png";
import image8 from "../../assets/new8.jpg";
import image9 from "../../assets/new9.png";
import image10 from "../../assets/new10.png";
import image11 from "../../assets/new11.png";
import image12 from "../../assets/new12.png";

const Resource = () => {
  const items = [
    { role: "Hyper Solutions Joins NEMA, Advancing Role in Shaping the Future of Electrical Manufacturing", img: image1, about: "Hyper Solutions Joins NEMA, Advancing Role in Shaping the Future of Electrical Manufacturing" },
    { role: "Employee Spotlight – Allen Miotke", img: image2, about: "Meet Allen Miotke, our Director of Automation Engineering at Hyper Solutions! With a background in transformer design, CAD engineering, and operations leadership, Allen brings system-level thinking, sharp problem-solving, and a whole lot of momentum to everything he builds." },
    { role: "Employee Spotlight – Karla Dickson", img: image3, about: "Meet Karla Dickson, our Planning Manager at Hyper Solutions! From her early passion for manufacturing to her focus on planning and process, Karla brings structure, clarity, and momentum to everything she touches." },
    { role: "Hyper Solutions Achieves ISO 9001-2015 Certification", img: image4, about: "Hyper Solutions Achieves ISO 9001-2015 Certification, Setting a New Benchmark for Quality & Operational Excellence" },
    { role: "Empowering Innovation and Progress in the Data Center Industry", img: image5, about: "Hyper Solutions is proud to lead innovation in the data center industry by harnessing untapped potential across industries, staying true to our “Made in America” commitment, and aligning with national initiatives for progress." },
    { role: "Employee Spotlight – Allen Miotke", img: image6, about: "Meet Allen Miotke, our Director of Automation Engineering at Hyper Solutions! With a background in transformer design, CAD engineering, and operations leadership, Allen brings system-level thinking, sharp problem-solving, and a whole lot of momentum to everything he builds." },
    { role: "Employee Spotlight – Erica Harding", img: image7, about: "Today, we’re proud to highlight Erica Harding, Supply Chain Specialist at Hyper Solutions! Explore Erica’s path and her contributions to our success." },
    { role: "Matthew Caldwell Joins Hyper Solutions as Director of Hyperscale Accounts!", img: image8, about: "Hyper Solutions, a leading private manufacturer of mission-critical infrastructure solutions for data centers, is honored to announce the designation of Matthew Caldwell as Director of Hyperscale Accounts." },
    { role: "Employee Spotlight – Emily Hill", img: image9, about: "Today, we’re proud to highlight Ella Lacks, AP Accountant at Hyper Solutions! Explore Ella’s path and her contributions to our success." },
    { role: "Empowering Innovation and Progress in the Data Center Industry", img: image10, about: "Hyper Solutions is proud to lead innovation in the data center industry by harnessing untapped potential across industries, staying true to our “Made in America” commitment, and aligning with national initiatives for progress." },
    { role: "Employee Spotlight – Allen Miotke", img: image11, about: "Meet Allen Miotke, our Director of Automation Engineering at Hyper Solutions! With a background in transformer design, CAD engineering, and operations leadership, Allen brings system-level thinking, sharp problem-solving, and a whole lot of momentum to everything he builds." },
    { role: "Employee Spotlight – Karla Dickson", img: image12, about: "Meet Karla Dickson, our Planning Manager at Hyper Solutions! From her early passion for manufacturing to her focus on planning and process, Karla brings structure, clarity, and momentum to everything she touches." },
  ];

  return (
    <div className="resource container my-5">
      <div className="row g-4">
        {items.map((item, index) => (
          <div key={index} className="col-3">
            <div className="resource-item">
              <img src={item.img} alt={item.role} />
              <h5>{item.role}</h5>
              <p>{item.about}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resource;
