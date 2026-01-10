import React from 'react'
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
import ACN from "../assests/ACN.png"
import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init();
const Skill = () => {
  return (
    <div className='skill-main'>
      <p className='skillstext'>Skills</p>
      <div className='main-skill-cont'>
        <p>Language -</p>
        <div className='skill-container'>
          <div className='item item1' data-aos="fade-up" data-aos-duration="1500">
            <img src={c1logo}></img>
            <p>C/C++</p>
          </div>
          <div className='item item2' data-aos="fade-up" data-aos-duration="1500">
            <img src={html}></img>
            <p>HTML</p>
          </div>
          <div className='item item3' data-aos="fade-up" data-aos-duration="1500">
            <img src={css}></img>
            <p>CSS</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={js}></img>
            <p>JavaScript</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={py}></img>
            <p>Python</p>
          </div>
          <div className='item item1' data-aos="fade-up" data-aos-duration="1500">
            <img src={sql}></img>
            <p>sql</p>
          </div>

        </div>
        <p style={{ marginTop: "4rem" }}>Libraries & Tools -</p>
        <div className='skill-container'>
          <div className='item item1 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={react}></img>
            <p>ReactJs</p>
          </div>
          <div className='item item2 t2' data-aos="fade-up" data-aos-duration="1500">
            <img src={redux}></img>
            <p>Redux </p>
          </div>
          <div className='item item2 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={node}></img>
            <p>Node Js </p>
          </div>
          <div className='item item3 t3' data-aos="fade-up" data-aos-duration="1500">
            <img src={git}></img>
            <p>GIT</p>
          </div>
          <div className='item item4 t3' data-aos="fade-up" data-aos-duration="1500">
            <img src={figma}></img>
            <p>Figma</p>
          </div>
          <div className='item item4 t4' data-aos="fade-up" data-aos-duration="1500">
            <img src={xcode}></img>
            <p>Xcode</p>
          </div>
          <div className='item item4 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={astudio}></img>
            <p>Android Studio</p>
          </div>
          <div className='item item4 t4' data-aos="fade-up" data-aos-duration="1500">
            <img src={vscode}></img>
            <p>Vscode</p>
          </div>

        </div>
        <p style={{ marginTop: "4rem" }}>Cloud & Azure DevOps Services -</p>
        <div className='skill-container'>
          <div className='item item1 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={bquery}></img>
            <p>Google BigQuery</p>
          </div>
          <div className='item item2 t2' data-aos="fade-up" data-aos-duration="1500">
            <img src={composer}></img>
            <p>Composer </p>
          </div>
          <div className='item item3 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={cfunction}></img>
            <p>Cloud run functionT</p>
          </div>
          <div className='item item4' data-aos="fade-up" data-aos-duration="1500">
            <img src={firebase}></img>
            <p>Firebase</p>
          </div>

          <div className='item item2 t5' data-aos="fade-up" data-aos-duration="1500">
            <img src={airflow}></img>
            <p>Apache Airflow</p>
          </div>

          <div className='item item4 t1' data-aos="fade-up" data-aos-duration="1500">
            <img src={azured}></img>
            <p>Azure DevOps Services</p>
          </div>


        </div>
        <p style={{ marginTop: "4rem" }}>Certificates - </p>
        <div className='skill-container'>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://www.credly.com/badges/e369a2fd-ba06-4b7e-889b-2433af28e4e4/public_url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://images.credly.com/size/680x680/images/08096465-cbfc-4c3e-93e5-93c5aa61f23e/image.png"
                alt="Google BigQuery" style={{ width: "4rem", height: "auto" }}></img>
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
                alt="Google" style={{ width: "4rem", height: "auto" }}></img>
              <p>Generative AI Leader</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://www.credly.com/badges/3febc660-061f-43c1-9f37-254304694083/public_url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://images.credly.com/size/680x680/images/772a2b31-1440-46a2-9c3c-96b8c05c5819/blob"
                alt="" style={{ width: "4rem", height: "auto" }}></img>
              <p>Reinvention with Agentic AI</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://drive.google.com/file/d/1Nx1hucFFtM7tUyNP7STYrOHE-mylpBVC/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://images.credly.com/size/680x680/images/677e8083-ea54-4b89-8605-84d7120408a4/blob"
                alt="" style={{ width: "4rem", height: "auto" }}></img>
              <p>MongoDB SI Association</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://drive.google.com/file/d/1Ny6VJ-pb7qDde5rwe7phy15X_Fm1BoZr/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={ACN}
                alt="accenture" style={{ width: "4rem", height: "auto" }}></img>
              <p>Accenture Graduation Program </p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://drive.google.com/file/d/117XUiW7nAQl6NwZGLQEqvJ2NVWw2InK_/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={vscode}
                alt="accenture" style={{ width: "4rem", height: "auto" }}></img>
              <p>WEB MERN Stack</p>
            </a>
          </div>
          <div className='item item1 t1 citem' data-aos="fade-up" data-aos-duration="1500">
            <a style={{ textAlign: 'center' }}
              href="https://drive.google.com/file/d/12p8vu7zyMyU14k_J6f4gnUxKtWjMGzt7/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="https://developer.android.com/static/images/brand/android-head_3D.svg"
                alt="accenture" style={{ width: "4rem", height: "auto" }}></img>
              <p>Android App Developer</p>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Skill
