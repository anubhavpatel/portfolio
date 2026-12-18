import React from 'react'
import '../Style/Education.css'
import { FaSchool, FaUserGraduate } from "react-icons/fa"
import accentureLogo from "../assests/ACN.png"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { BsLink45Deg } from "react-icons/bs"

AOS.init();
const Education = () => {
  return (
    <>
      <div className='timeline-main'>
        <p className='edutxt'>Experience</p>
        <div className='timeline'>

          <div className='container-t'>

            <div className='logo-t logo-accenture' data-aos="zoom-in">
              <img className="timeline-logo-image" src={accentureLogo} alt="Accenture logo" />
            </div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">

              <span className='arrow-t'></span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}> <h3> Accenture </h3>
                <a href='https://www.accenture.com/in-en' target='_blank' rel='noreferrer' className=''><BsLink45Deg size={25} color='#7e7e82' /></a>
              </div>

              <p>Nov 2024 - Present · Hybrid, Pune</p>
              <h4>Associate Software Developer · Full-Time</h4>
              <h4>Tech Stack:<strong> GCP, BigQuery, Python, SQL, Cloud Run, Cloud Composer, Apache Airflow, Git, Azure DevOps</strong></h4>
              <p><strong>ETL/ELT Development:</strong> Developed and maintained scalable data pipelines for data ingestion, loading, transformation and processing using Python, SQL and BigQuery.<br />
                <strong>Serverless Processing:</strong> Built and deployed Cloud Run functions to execute SQL queries and processing workloads on GCP.<br />
                <strong>BigQuery & Optimization:</strong> Managed table creation, schema updates, CRUD operations, complex joins, CTEs, window functions, partitioning, clustering, query and cost optimization.<br />
                <strong>Orchestration & Cloud:</strong> Automated scheduling and dependency management with Cloud Composer and Apache Airflow DAGs. Worked with IAM, service accounts, Secret Manager, secure access and CI/CD deployments.<br />
                <strong>Collaboration:</strong> Delivered operational support, issue escalation, stakeholder tracking and problem-solving for critical deployments.
              </p>
            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t logo-shaurya' data-aos="zoom-in">
              <img className="timeline-logo-image shaurya-mark" src="/shaurya-mark.png" alt="Shaurya Software logo" />
            </div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">

              <span className='arrow-t'></span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}> <h3> Shaurya Software Pvt. Ltd. </h3>
                <a href='https://www.shauryasoft.com/' target='_blank' rel='noreferrer' className=''><BsLink45Deg size={25} color='#7e7e82' /></a>
              </div>

              <p>Feb 2024 - Nov 2024 · On-Site, Delhi</p>
              <h4>Software Developer · Full-Time</h4>
              <h4>Tech Stack:<strong> HTML, CSS, JavaScript, SQL, VB.NET, React.js, React Native, Firebase, Microsoft SQL Server</strong></h4>
              <p><strong>Application Development:</strong> Maintained web and mobile applications, resolved technical issues, implemented bug fixes and improved application performance.<br />
                <strong>App Management:</strong> Maintained React Native Android and iOS applications through bug fixes, content updates and new feature enhancements.<br />
                <strong>Database Operations:</strong> Managed application databases, wrote and optimized SQL queries, and troubleshot data retrieval workflows to support reliable backend functionality.

              </p>
            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t third' data-aos="zoom-in" ></div>
            {/* data-aos="zoom-in" */}
          </div>

        </div>
      </div>

      <div className='timeline-main'>
        <p className='edutxt'>Education</p>
        <div className='timeline'>

          <div className='container-t'>
            <div className='logo-t education-university' data-aos="zoom-in"><FaUserGraduate aria-hidden="true" /></div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">
              <span className='arrow-t'></span>
              <h3>Bundelkhand Institute of Engineering & Technology, Jhansi </h3>
              <p>2019-2023</p>
              <h4>B.Tech in IT</h4>
              <p>CGPA: 7.53</p>

            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t education-intermediate' data-aos="zoom-in"><FaSchool aria-hidden="true" /></div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">

              <span className='arrow-t'></span>
              <h3> Rashtriya Inter College Sujanganj, Jaunpur</h3>
              <p>2016-2018</p>
              <h4>HSC</h4>
              <p>Percentage: 81.6%</p>
            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t third' data-aos="zoom-in" ></div>
            {/* data-aos="zoom-in" */}
          </div>

        </div>
      </div>
    </>
  )
}

export default Education
