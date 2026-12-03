import React from "react";
import '@fortawesome/free-regular-svg-icons'
import Chip from '@mui/material/Chip';
import LinkRounded from '@mui/icons-material/LinkRounded';
import '../assets/styles/Certificate.scss';
import esri from '../assets/images/esri.png';
import udemy from '../assets/images/udemy.png';
import CommScope from '../assets/images/commscope_logo2.png';
import Huawei from '../assets/images/huawei.jpg';
import sefactory from '../assets/images/sefactory.png';

const labels1 = [
    "ReactJS",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "SQL",
    "Postman",
    "Laravel",
    "Firebase",
    "PHP",
];

const labels2 = [
    "Databases",
    "Programming Languages",
];

const labels3 = [
    "Databases",
    "Programming Languages",
];
const labels4 = [
    "Flutter",
    "Dart",
    "Android Studio",
    "kotlin",
    "Firebase",
];
const labels5 = [
    "Django",
    "Django REST Framework",
    "python",
];
const labels6 = [
    "Git",
    "GitHub",
];
const labels7 = [
    "Django",
    "Python",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "jQuery",
    "Amazon Web Services (AWS)",
    "Payments",
    "PostgreSQL",
];
const labels8 = [
    "Figma",
    "Web Design",
    "Logo Design",
    "User Interface (UI)",
    "User Experience (UX)",
    "Product Design",
];
const labels9 = [
    "ReactJs",
    "ReduxJs",
    "TypeScript",
    "Front-End Development",
];
const labels10 = [
    "Python",
    "Django",
    "Django REST Framework",
    "PostgreSQL",
    "Docker",
    "Git",
    "GitHub",
    "Unit Testing",
    "Amazon Web Services (AWS)",
    "Swagger API",
    "Serialization",
];
const labels11 = [
    "Structured Cabling",
    "Copper Cabling",
    "Fiber Optic Cabling",
    "Testing",
    "Cable Management",
];
const labels12 = [
    "Huawei Enterprise Solutions",
    "Technical Presales",
    "Solution Design",
    "IP Networking",
    "Network Architecture",
];
const labels13 = [
    "Advanced Network Architecture",
    "Huawei Datacom Solutions",
    "Campus Network Design",
    "Technical Consulting",
];

function Certificate() {
    return (
        <div className="container" id="certifications">
            <div className="certifications-container">
                <h1>Licences & Certifications</h1>
                <div className="certifications-grid">
                    <div className="certification">
                        <div className="row">
                            <img src={Huawei}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://drive.google.com/file/d/1MoClTvyZbCsZWHZsoesubMGTrej8yqFD/view?usp=sharing" target="_blank" rel="noreferrer">
                                        Huawei Certified Specialist Expert Presales-Datacom (HCSE)  <LinkRounded /></a>
                                </h3>
                                <p>Valid Through Nov 30 2028 </p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels13.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="certification">
                        <div className="row">
                            <img src={Huawei}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://drive.google.com/file/d/13HbrwnAnDTcLsCtVFao3oyPT_lpvkNFw/view?usp=sharing" target="_blank" rel="noreferrer">
                                        Huawei Certified Specialist Associate Presales-IP Network (HCSA)  <LinkRounded /></a>
                                </h3>
                                <p>Valid Through Oct 31 2028 </p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels12.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                     <div className="certification">
                        <div className="row">
                            <img src={CommScope}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.commscopetraining.com/training/achievement/17e9274f9a447bf" target="_blank" rel="noreferrer">
                                        SYSTIMAX Cabling Installer <LinkRounded /></a>
                                </h3>
                                <p>Valid Through Dec 22 2028 </p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels11.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-fc7bc423-9d07-46ed-8f0a-3fde98ea35b6/" target="_blank" rel="noreferrer">
                                        Backend REST API with Python & Django <LinkRounded /></a>
                                </h3>
                                <p>Issued Jan 2025</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels10.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-484f5dcd-aa54-4977-a27c-f4611f4c7f75/" target="_blank" rel="noreferrer">
                                        Modern React with Redux <LinkRounded /></a>
                                </h3>
                                <p>Issued Dec 2024</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels9.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-2d93d189-b1c9-42c8-8af0-6445122ef2ef/" target="_blank" rel="noreferrer">
                                        Complete Web & Mobile Designer: UI/UX, Figma <LinkRounded /></a>
                                </h3>
                                <p>Issued Nov 2024</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels8.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-09aee74f-2222-4c2e-8087-aef6a3999e2f/" target="_blank" rel="noreferrer">
                                        Python Django Ecommerce Web App <LinkRounded /></a>
                                </h3>
                                <p>Issued Aug 2024</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels7.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-114157dd-c0f2-4d48-b231-bbf43947166b/" target="_blank" rel="noreferrer">
                                        Git & GitHub Actions Bootcamp <LinkRounded /></a>
                                </h3>
                                <p>Issued Jul 2024</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels6.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-27204ede-af05-4a7c-8146-9c818099e4f8/" target="_blank" rel="noreferrer">
                                        Python and Django Full Stack Web Developer <LinkRounded /></a>
                                </h3>
                                <p>Issued Jul 2024</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels5.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={udemy}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://www.udemy.com/certificate/UC-3ad3fdf2-48b2-4ccb-8193-f14e4e6e34fc/" target="_blank" rel="noreferrer">
                                        Flutter & Dart Mobile App Development <LinkRounded /></a>
                                </h3>
                                <p>Issued Feb 2023</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels4.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={esri}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://drive.google.com/file/d/1YijcCzM5pNXcJJyHdmzsos-JBfhBQyF5/view" target="_blank" rel="noreferrer">
                                        Spatial Analysis Using ArcGIS Pro <LinkRounded /></a>
                                </h3>
                                <p>Issued Jan 2021</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels3.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={esri}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://drive.google.com/file/d/1sie2C2nMgcOrhFbndXaP_4tOTSo29Pvq/view" target="_blank" rel="noreferrer">
                                        Data Interoperability for ArcGIS <LinkRounded /></a>
                                </h3>
                                <p>Issued Nov 2020</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels2.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>

                    <div className="certification">
                        <div className="row">
                            <img src={sefactory}
                                alt="" width="60px" height="60px" />
                            <div className="column">
                                <h3>
                                    <a href="https://drive.google.com/file/d/1zKcKMjiF-OH1AdaI7pQhGGzSz0PfKrpa/view" target="_blank" rel="noreferrer">
                                        Full-Stack Web Development Bootcamp <LinkRounded /></a>
                                </h3>
                                <p>Issued Jan 2020</p>
                            </div>
                        </div>
                        <div className="flex-chips">
                            <span className="chip-title">Skills:</span>
                            {labels1.map((label, index) => (
                                <Chip key={index} className='chip' label={label} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Certificate;