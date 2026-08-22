import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faAppStoreIos } from '@fortawesome/free-brands-svg-icons';
import { faEthernet } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "ReactJs",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Python",
    "SQL",
    "PostgreSQL",
    "Postman",
    "Laravel",
    "Django",
    "ASP.NET",
    "PHP",
    "REST API",
];

const labelsSecond = [
    "Git",
    "GitHub Actions",
    "Docker",
    "AWS",
    "Linux",
    "Unit Test",
];

const labelsThird = [
    "Flutter",
    "Dart",
    "Android Studio",
    "kotlin",
    "Firebase",
];
const labelsLowCurrent = [
    "ELV / Low Current",
    "ICT Infrastructure",
    "Structured Cabling",
    "Fiber Optics",
    "Networking",
    "CCTV",
    "Access Control",
    "Fire Alarm",
    "BMS",
    "Public Address",
    "Testing & Commissioning",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x" style={{ color: '#61DAFB' }}/>
                    <h3>Full Stack Web Development</h3>
                    <p>I have built a diverse array of web applications from scratch using modern technologies such as React and Django. I have a strong proficiency in the SDLC process and frontend + backend development.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x" style={{ color: '#2496ED' }}/>
                    <h3>DevOps & Automation</h3>
                    <p>Once the application is built, I help clients set up DevOps testing, CI/CD pipelines, and deployment automation to support the successful Go-Live.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faAppStoreIos} size="3x" style={{ color: '#0D96F6' }}/>
                    <h3>Mobile Development</h3>
                    <p>I have developed and designed few Mobile Applications for iOS and Android platforms using Flutter.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
                <div className="skill">
    <FontAwesomeIcon 
        icon={faEthernet} 
        size="3x" 
        style={{ color: '#0D96F6' }}
    />

    <h3>Low Current & ICT Systems</h3>

    <p>
    I have experience in Low Current, ELV, and ICT systems, covering
    passive and active infrastructure, structured cabling, security,
    fire alarm, BMS, public address, and system testing and commissioning.
</p>

    <div className="flex-chips">
        <span className="chip-title">Tech stack:</span>
        {labelsLowCurrent.map((label, index) => (
            <Chip 
                key={index} 
                className="chip" 
                label={label} 
            />
        ))}
    </div>
</div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;