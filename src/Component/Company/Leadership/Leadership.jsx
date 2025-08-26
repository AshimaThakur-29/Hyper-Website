import React, { useState } from 'react';
import "./Leadership.css";
import person1 from "../../../assets/person1.jpg";
import person2 from "../../../assets/person2.jpg";
import person3 from "../../../assets/person3.png";
import person4 from "../../../assets/person4.jpeg";
import person5 from "../../../assets/person5.jpeg";
import person6 from "../../../assets/person6.jpeg";
import person7 from "../../../assets/person7.jpeg";
import person8 from "../../../assets/person8.jpg";
import vedio from "../../../assets/bg-vedio1.mp4";
import bg from "../../../assets/bg img3.png";
import Modal from "./Modal"; 
import { Link } from 'react-router-dom';

const Leadership = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedLeader, setSelectedLeader] = useState(null);

    const leaders = [
        { id: 1, name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person1,content:"Vladimir Gulkarov is a highly respected and accomplished leader in the data center power distribution industry. With over 15 years of experience in the field, he is known for his innovative approach to solving complex challenges and his ability to bring cutting-edge technologies to market. As the CEO and co-founder of Hyper Solutions, Inc., he has played a crucial role in the company’s success and growth." },
        { id: 2, name: "Dennis Strieter", role: "Co-Founder & Chief Revenue Officer", img: person2 ,content:`"Dennis Strieter is a Mission Critical industry veteran with over 20 years of experience in the design, construction, and operations of the world’s largest data center ecosystems.

The companies owned by Dennis have well-defined ESG processes that include zero-emissions vehicle incentives and recognition as a leader in climate-forward processes as a Platinum member of the Green Building Council"` },
        { id: 3, name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person3,content:"Franklin Herrera is a highly experienced Operations Management Professional with a proven track record of success in large manufacturing environments. With over 25 years of experience across a range of industries, including pharma, power distribution, and mission critical market segments, he brings a wealth of expertise and a broad perspective to his role as a member of Hyper’s Executive Team." },
        { id: 4, name: "Christina Waller", role: "VP, Finance", img: person4 ,content:"Meet Christina Waller, Hyper’s strategic VP of Finance and one of the most valuable members of our team. With over a decade of experience in public and private accounting in the power distribution industry, Christina’s wealth of knowledge and expertise directly aligns with our company’s mission."},
        { id: 5, name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person5 , content:"Vladimir Gulkarov is a highly respected and accomplished leader in the data center power distribution industry. With over 15 years of experience in the field, he is known for his innovative approach to solving complex challenges and his ability to bring cutting-edge technologies to market. As the CEO and co-founder of Hyper Solutions, Inc., he has played a crucial role in the company’s success and growth."},
        { id: 6, name: "Christina Waller", role: "VP, Finance", img: person6 ,content:"Meet Christina Waller, Hyper’s strategic VP of Finance and one of the most valuable members of our team. With over a decade of experience in public and private accounting in the power distribution industry, Christina’s wealth of knowledge and expertise directly aligns with our company’s mission." },
        { id: 7, name: "Vladimir Gulkarov", role: "Co-Founder & Chief Executive Officer", img: person7 ,content:"Vladimir Gulkarov is a highly respected and accomplished leader in the data center power distribution industry. With over 15 years of experience in the field, he is known for his innovative approach to solving complex challenges and his ability to bring cutting-edge technologies to market. As the CEO and co-founder of Hyper Solutions, Inc., he has played a crucial role in the company’s success and growth." },
        { id: 8, name: "Franklin Herrera", role: "President & Chief Operations Officer", img: person8 ,content:"Franklin Herrera is a highly experienced Operations Management Professional with a proven track record of success in large manufacturing environments. With over 25 years of experience across a range of industries, including pharma, power distribution, and mission critical market segments, he brings a wealth of expertise and a broad perspective to his role as a member of Hyper’s Executive Team."}
    ];

    const handleLearnMore = (leader) => {
        setSelectedLeader(leader);
        setShowModal(true);
    };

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
                                <button onClick={() => handleLearnMore(leader)}>Learn More</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            <Modal 
                show={showModal} 
                onClose={() => setShowModal(false)} 
                leader={selectedLeader} 
            />

            <div className='mission'>
                <div className='mission-back'>
                    <video autoPlay muted loop playsInline className="mission-vedio">
                        <source src={vedio} type="video/mp4" />
                    </video>
                </div>
                <div className='mission-front'>
                    <h1>Our Mission:</h1>
                    <p>
                      At Hyper Solutions, our mission is to be your most trusted private 
                      manufacturer of data center infrastructure solutions...
                    </p>
                </div>
            </div>

            <div className='build'>
                <div className='build-back'>
                    <img src={bg} alt='backgrund' />
                </div>
                <div className='build-front'>
                    <h3>Build the Future with Us!</h3>
                    <button>
                          <Link to="/Partner">Explore Careers</Link>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Leadership;
