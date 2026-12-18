import React from 'react'
import { FaCodeBranch, FaDatabase, FaExchangeAlt, FaKey, FaProjectDiagram, FaShieldAlt } from "react-icons/fa"
import "../Style/Skill.css"
import c1logo from "../assests/clogo.png"
import html from "../assests/html.png"
import css from "../assests/css.png"
import js from "../assests/js.png"
import py from "../assests/py.png"
import sql from "../assests/sql.png"
import xcode from "../assests/xcode.png"
import figma from "../assests/figma.png"
import astudio from "../assests/astudio.png"
import node from "../assests/node.png"
import react from "../assests/react.png"
import redux from "../assests/redux.png"
import git from "../assests/git.png"
import vscode from "../assests/vscode.png"
import bquery from "../assests/BigQuery.png"
import azured from "../assests/azured.png"
import airflow from "../assests/airflow.png"
import composer from "../assests/composer.png"
import cfunction from "../assests/cfunction.png"
import firebase from "../assests/firebase.png"
import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init();

const additionalTools = [
  { name: "Cloud Storage", icon: <img src="/gcp-icons/cloud-storage.svg" alt="" /> },
  { name: "Pub/Sub", icon: <img src="/gcp-icons/pubsub.svg" alt="" /> },
  { name: "Dataflow", icon: <img src="/gcp-icons/dataflow.svg" alt="" /> },
  { name: "Dataform", icon: <FaDatabase aria-hidden="true" /> },
  { name: "Cloud Data Fusion", icon: <FaProjectDiagram aria-hidden="true" /> },
  { name: "IAM", icon: <FaShieldAlt aria-hidden="true" /> },
  { name: "Secret Manager", icon: <FaKey aria-hidden="true" /> },
  { name: "Looker", icon: <img src="/gcp-icons/looker.svg" alt="" /> },
  { name: "Vertex AI", icon: <img src="/gcp-icons/vertex-ai.svg" alt="" /> },
  { name: "ETL / ELT", icon: <FaExchangeAlt aria-hidden="true" /> },
  { name: "CI/CD", icon: <FaCodeBranch aria-hidden="true" /> },
]

const Skill = () => {
  return (
    <div className='skill-main'>
      <p className='skillstext'>Skills</p>
      <div className='main-skill-cont'>
        <p>Language -</p>
        <div className='skill-container'>
          <div className='item item1' data-aos="fade-up" data-aos-duration="1500">
            <img src={c1logo} alt="" />
            <p>C/C++</p>
          </div>
          <div className='item item2' data-aos="fade-up" data-aos-duration="1500">
            <img src={html} alt="" />
            <p>HTML</p>
          </div>
          <div className='item item3' data-aos="fade-up" data-aos-duration="1500">
            <img src={css} alt="" />
            <p>CSS</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={js} alt="" />
            <p>JavaScript</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={py} alt="" />
            <p>Python</p>
          </div>
          <div className='item item1' data-aos="fade-up" data-aos-duration="1500">
            <img src={sql} alt="" />
            <p>sql</p>
          </div>

        </div>
        <p style={{ marginTop: "4rem" }}>Libraries & Tools -</p>
        <div className='skill-container'>
          <div className='item item1 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={react} alt="" />
            <p>ReactJs</p>
          </div>
          <div className='item item2 t2' data-aos="fade-up" data-aos-duration="1500">
            <img src={redux} alt="" />
            <p>Redux </p>
          </div>
          <div className='item item2 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={node} alt="" />
            <p>Node Js </p>
          </div>
          <div className='item item3 t3' data-aos="fade-up" data-aos-duration="1500">
            <img src={git} alt="" />
            <p>GIT</p>
          </div>
          <div className='item item4 t3' data-aos="fade-up" data-aos-duration="1500">
            <img src={figma} alt="" />
            <p>Figma</p>
          </div>
          <div className='item item4 t4' data-aos="fade-up" data-aos-duration="1500">
            <img src={xcode} alt="" />
            <p>Xcode</p>
          </div>
          <div className='item item4 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={astudio} alt="" />
            <p>Android Studio</p>
          </div>
          <div className='item item4 t4' data-aos="fade-up" data-aos-duration="1500">
            <img src={vscode} alt="" />
            <p>Vscode</p>
          </div>

        </div>
        <p style={{ marginTop: "4rem" }}>Cloud, Data &amp; Platform Services -</p>
        <div className='skill-container'>
          <div className='item item1 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={bquery} alt="" />
            <p>Google BigQuery</p>
          </div>
          <div className='item item2 t2' data-aos="fade-up" data-aos-duration="1500">
            <img src={composer} alt="" />
            <p>Composer </p>
          </div>
          <div className='item item3 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={cfunction} alt="" />
            <p>Cloud Run &amp; Functions</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={firebase} alt="" />
            <p>Firebase</p>
          </div>

          <div className='item item2 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={airflow} alt="" />
            <p>Apache Airflow</p>
          </div>

          <div className='item item4 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={azured} alt="" />
            <p>Azure DevOps Services</p>
          </div>


        </div>
        <div className="tech-stack-extra" aria-label="Additional GCP and data engineering technologies">
          <strong>More GCP &amp; pipeline tools</strong>
          <div className="tech-stack-tags">
            {additionalTools.map((tool) => (
              <span key={tool.name}>
                {tool.icon}
                {tool.name}
              </span>
            ))}
          </div>
        </div>
        <p style={{ marginTop: "4rem" }}>Certifications &amp; Achievements - </p>
        <div className='skill-container'>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://www.credly.com/badges/e369a2fd-ba06-4b7e-889b-2433af28e4e4/public_url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://images.credly.com/size/680x680/images/08096465-cbfc-4c3e-93e5-93c5aa61f23e/image.png"
                alt="Google Associate Cloud Engineer certification" style={{ width: "4rem", height: "auto" }} />
              <p>Associate Cloud Engineer</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://www.credly.com/badges/634db1f8-58d0-4c10-9783-56692b8871a8/public_url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://images.credly.com/size/680x680/images/ec23e41a-0f32-4a98-9c00-28925621b281/blob"
                alt="Google Generative AI Leader certification" style={{ width: "4rem", height: "auto" }} />
              <p>Generative AI Leader</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-fundamentals-badge.svg"
                alt="Microsoft Azure Data Fundamentals certification" style={{ width: "4rem", height: "auto" }} />
              <p>Azure Data Fundamentals</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://leetcode.com/anubhavpatel/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://leetcode.com/static/images/LeetCode_logo_rvs.png"
                alt="LeetCode profile" style={{ width: "4rem", height: "auto" }} />
              <p>500+ Coding Questions</p>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Skill
