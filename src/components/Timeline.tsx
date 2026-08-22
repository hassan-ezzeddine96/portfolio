import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCode,
  faLaptopCode,
  faMapLocationDot,
  faBuilding,
  faClipboardList,
  faUserTie
} from "@fortawesome/free-solid-svg-icons";
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
           <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2026 - Present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faUserTie} />}
          >
            <h3 className="vertical-timeline-element-title">Pre Sales Engineer - Low Current Systems</h3>
            <h4 className="vertical-timeline-element-subtitle">Riyadh, KSA</h4>
            <p>
              Developed detailed BOQs, cost analyses, and technical designs for a wide range of low‑current systems including CCTV, access control, structured cabling, active network devices, IPTV, IP telephony, fire alarm, and public address solutions.
            </p>
            <p>
              Engaged with vendors to secure and validate quotations, coordinated with consultants to resolve technical and design issues, and delivered optimized system proposals that balanced performance, compliance, and cost efficiency.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2025 - 2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faClipboardList} />}
          >
            <h3 className="vertical-timeline-element-title">Project Coordinator - Low Current Systems</h3>
            <h4 className="vertical-timeline-element-subtitle">Riyadh, KSA</h4>
            <p>
              Coordinated implementation of low current systems including CCTV, access control, structured cabling,
              network switches, and security systems </p>
              <p>
              Acted as a link between clients, contractors, and internal teams to ensure project milestones were met </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2024 - 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faLaptopCode} />}
          >
            <h3 className="vertical-timeline-element-title">Freelance Full-Stack Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">Riyadh, KSA</h4>
            <p>
              Designe and developed a full production web application end-to-end </p>
              <p>
              Built backend APIs, database schema, and authentication </p>
              <p>
              Implement responsive UI/UX and system architecture </p>
              <p>
              Deployed and published the product (hosting, domain, CI/CD)
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2022 - 2024"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBuilding} />}
          >
            <h3 className="vertical-timeline-element-title">BMS Site Engineer</h3>
            <h4 className="vertical-timeline-element-subtitle">Riyadh, KSA</h4>
            <p>
              Building Management System in addition to various related work. </p>
              <p>
              king Salman Park Project.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2020 - 2021"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faMapLocationDot}  />}
          >
            <h3 className="vertical-timeline-element-title">GIS and Data analyst</h3>
            <h4 className="vertical-timeline-element-subtitle">Beirut, Lebanon</h4>
            <p> Creating a Geo-Database for the museum items based on exicting digital Datasets.</p>
            <p>Working with the Directorate General of Antiquities.</p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2019 - 2020"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faCode} />}
          >
            <h3 className="vertical-timeline-element-title">Full Stack Dev Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Beirut, Lebanon</h4>
            <p>Full-stack Development, API Development, User Experience.</p>
            <p>SE Factory</p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;