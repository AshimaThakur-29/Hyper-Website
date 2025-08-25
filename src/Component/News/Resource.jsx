import React from "react";
import "./Resource.css";
import image1 from"../../..assets/new1.png";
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
    { role: "News 1", img: image1, about: "Description 1" },
    { role: "News 2", img: image2, about: "Description 2" },
    { role: "News 3", img: image3, about: "Description 3" },
    { role: "News 4", img: image4, about: "Description 4" },
    { role: "News 5", img: image5, about: "Description 5" },
    { role: "News 6", img: image6, about: "Description 6" },
    { role: "News 7", img: image7, about: "Description 7" },
    { role: "News 8", img: image8, about: "Description 8" },
    { role: "News 9", img: image9, about: "Description 9" },
    { role: "News 10", img: image10, about: "Description 10" },
    { role: "News 11", img: image11, about: "Description 11" },
    { role: "News 12", img: image12, about: "Description 12" },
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
