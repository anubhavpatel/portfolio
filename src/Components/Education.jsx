import React from 'react'
import '../Style/Education.css'
import { FaUserGraduate } from "react-icons/fa"
import { RiCodeSSlashFill } from "react-icons/ri"
import { FaLaptopCode } from "react-icons/fa";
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

            <div className='logo-t second' data-aos="zoom-in"><FaLaptopCode style={{ color: "white" }} /></div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">

              <span className='arrow-t'></span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}> <h3> Accenture </h3>
                <a href='https://www.accenture.com/in-en' target='_blank' className=''><BsLink45Deg size={25} color='#7e7e82' /></a>
              </div>

              <p>Nov 24 - Present</p>
              <h4>Associate Software Developer</h4>
              <h4>Tech Stack:<strong> SQL, Python, ETL, Google Cloud Plaeform, Google BigQuery, Apache Airflow, Azure DevOps Service</strong></h4>
              <p><strong>ETL Pipelines:</strong> Built and maintained ETL pipelines using Python and SQL to load and
                transform data into Google BigQuery.<br />
                <strong>BigQuery Operations:</strong> Performed daily data loading, table creation, schema updates, and
                CRUD operations on BigQuery tables.<br />
                <strong>Cloud Functions:</strong> Developed and deployed serverless data processing functions using Cloud
                Run on GCP to execute SQL queries.<br />
                <strong>Workflow Automation:</strong> Automated data refresh and scheduling using Apache Airflow DAGs.
              </p>
            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t second' data-aos="zoom-in"><RiCodeSSlashFill style={{ color: "white" }} /></div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">

              <span className='arrow-t'></span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}> <h3> Shaurya Software Pvt. Ltd. </h3>
                <a href='https://www.shauryasoft.com/' target='_blank' className=''><BsLink45Deg size={25} color='#7e7e82' /></a>
              </div>

              <p>Feb 24 - Nov 24</p>
              <h4>Software Developer</h4>
              <h4>Tech Stack:<strong> HTML, CSS, JavaScript, SQL, VB.Net, ReactJs, React Native, Firebase</strong></h4>
              <p><strong>Website Operations:</strong> Actively involved in website maintenance activities, including
                troubleshooting issues, updating content, and optimizing performance to enhance the overall
                user experience.<br />
                <strong>Database Management:</strong> Managed and optimized databases related to the company website,
                ensuring efficient data storage, retrieval, and security measures.<br />
                <strong>App Management:</strong> Played an active role in the continuous maintenance of React Native-based Android
                and Ios applications, encompassing bug troubleshooting, content updates, and added new features, aimed at enhancing
                the overall user experience.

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
            <div className='logo-t' data-aos="zoom-in"><FaUserGraduate style={{ color: "white" }} /></div>
            <div className='text-box' data-aos="fade-up" data-aos-duration="1500">
              <span className='arrow-t'></span>
              <h3>Bundelkhand Institute of Engineering & Technology, Jhansi </h3>
              <p>2019-2023</p>
              <h4>B.Tech in IT</h4>
              <p>CGPA: 7.53</p>

            </div>
          </div>
          <div className='container-t'>

            <div className='logo-t second' data-aos="zoom-in"><RiCodeSSlashFill style={{ color: "white" }} /></div>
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
