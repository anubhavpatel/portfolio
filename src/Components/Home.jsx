import React from "react";
import "../Style/Home.css"
import Education from "./Education";
import Skill from "./Skill";
import Contact from "./Contact";


const Home = () => {
  return (
    <main className="portfolio-content">
   
     <div className="hexbackground">
      <div className="home-container">
        <div className="home1">
          <p className="hero-kicker">
            <span aria-hidden="true"></span>
            <img className="hero-cloud-logo" src="/google-cloud-logo.webp" alt="Google Cloud logo" />
            Google Cloud · Data Engineering
          </p>
          <h1>GCP DATA<br/><em>ENGINEER</em></h1>
          <div className="hero-bottom">
            <div className="hero-intro">
              <span>Profile</span>
              <p>I build reliable data pipelines and cloud workflows with Python, SQL, BigQuery, and Apache Airflow.</p>
            </div>
          </div>
        </div>

        <div className="home2">
          <div className="impact-card">
            <div className="impact-head">
              <div>
                <span>Data engineering · Google Cloud</span>
                <strong>Turning data into business value</strong>
              </div>
              <b>GCP</b>
            </div>
            <div className="impact-flow">
              <div className="impact-stage">
                <div className="impact-icon source-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <ellipse cx="24" cy="12" rx="13" ry="6"/>
                    <path d="M11 12v11c0 3.3 5.8 6 13 6s13-2.7 13-6V12"/>
                    <path d="M11 23v11c0 3.3 5.8 6 13 6s13-2.7 13-6V23"/>
                  </svg>
                </div>
                <b>Collect</b>
                <small>Apps · APIs · Databases</small>
                <div className="service-chips collect-services">
                  <span><img src="/gcp-icons/cloud-storage.svg" alt=""/>Cloud Storage</span>
                  <span><img src="/gcp-icons/pubsub.svg" alt=""/>Pub/Sub</span>
                </div>
              </div>
              <div className="impact-arrow"><span></span></div>
              <div className="impact-stage featured">
                <div className="impact-icon gcp-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <path d="M14 34h19a8 8 0 0 0 1-15.9A12 12 0 0 0 11.8 23 5.5 5.5 0 0 0 14 34z"/>
                    <circle cx="18" cy="25" r="2"/>
                    <circle cx="25" cy="25" r="2"/>
                    <circle cx="32" cy="25" r="2"/>
                  </svg>
                </div>
                <b>Process on GCP</b>
                <div className="service-chips">
                  <span>
                    <img src="/gcp-icons/pubsub.svg" alt=""/>
                    Pub/Sub
                  </span>
                  <span>
                    <img src="/gcp-icons/dataflow.svg" alt=""/>
                    Dataflow
                  </span>
                  <span>
                    <img src="/gcp-icons/cloud-composer.svg" alt=""/>
                    Composer
                  </span>
                </div>
              </div>
              <div className="impact-arrow"><span></span></div>
              <div className="impact-stage">
                <div className="impact-icon insight-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <path d="M8 38V25h7v13M21 38V18h7v20M34 38V10h7v28"/>
                    <path d="M6 38h38"/>
                  </svg>
                </div>
                <b>Use insights</b>
                <small>Dashboards · Forecasts · KPIs</small>
                <div className="service-chips insight-service">
                  <span>
                    <img src="/gcp-icons/bigquery.svg" alt=""/>
                    BigQuery
                  </span>
                  <span>
                    <img src="/gcp-icons/looker.svg" alt=""/>
                    Looker
                  </span>
                  <span>
                    <img src="/gcp-icons/vertex-ai.svg" alt=""/>
                    Vertex AI
                  </span>
                </div>
              </div>
            </div>
            <div className="impact-value-label">Business outcomes</div>
            <div className="impact-outcomes">
              <div><span>↗</span><strong>Faster decisions</strong></div>
              <div><span>✓</span><strong>Trusted reporting</strong></div>
              <div><span>↓</span><strong>Optimized cost</strong></div>
            </div>
          </div>
        </div>
</div>
      </div>
      <div className="aboutme">
         <h1>About Me</h1>
         <p><b>GCP Data Engineer</b> with about 3 years of experience building and maintaining scalable ETL and ELT pipelines using Python, SQL, BigQuery, and Cloud Composer. I work across data ingestion, transformation, validation, BigQuery administration, query optimization, workflow automation, and production support.<br/><br/>My Google Cloud toolkit includes Cloud Run, Cloud Functions, Pub/Sub, Dataflow, IAM, Dataform, and Cloud Data Fusion. I combine hands-on GCP engineering with strong engineering practices across Git, Azure DevOps, CI/CD, testing, debugging, documentation, collaboration, and ownership.</p>
        
      </div> 
      {/* <button onClick={handlePrint}>Print</button> */}
      <Skill/>
      <Education/>
      <Contact/>
    </main>
  );
};

export default Home;