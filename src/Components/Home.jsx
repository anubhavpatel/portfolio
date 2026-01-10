import React from "react";
import pic from "../assests/pic.jpg";
import "../Style/Home.css"
import Projects from "./Projects";
import {BsArrowDown, BsHexagon} from "react-icons/bs"
import {AiFillGithub, AiFillLinkedin} from "react-icons/ai"
import {FaFacebook,FaInstagram,FaYoutube} from "react-icons/fa"
import HexBack from "./HexBack";
import Education from "./Education";
import Skill from "./Skill";


const Home = () => {
  const scrollToTop = () =>{
    window.scrollTo({
      top: 1000, 
      behavior: 'smooth'
     
    });
  };

  const handlePrint = () => {
    window.print();
  };
  return (
    <>
   
     <div className="hexbackground">
    <HexBack/>
      <div className="home-container">
        <div className="home1">
             <h1 style={{marginRight:"6rem"}}>DATA ENG. &</h1>
             <div style={{
              display:"flex", color:"white",
              fontFamily: "play, sans sarif",
             justifyContent: "center",
            alignItems: 'center'
              }}
              >
             <h1 style={{marginRight:"1rem"}}>SOFTWARE</h1>
             <p>CREATIVE THINKING AND PROBLEM <br/>SOLVING ARE WHERE
             MY MIND WANDERS<br/> USING MY KNOWLEDGE AND PASSION FOR <br/>DESIGN AS MY MEDIUM.</p>
             </div>
            <div className="dev_text">
            <h1  style={{marginLeft:"0rem", color: "red"}}>DEVELOPER</h1>
            </div>
           
        </div>

        <div className="home2">
         <div className="social-link-mobile">
         <a href='https://github.com/anubhavpatel'  target="_blank"><AiFillGithub className='github'/></a>
          
    <a href='https://www.linkedin.com/in/anubhavpatel063/' target='_blank'><AiFillLinkedin className='linkedin'/></a>
           
    <a href='https://www.instagram.com/anubhav._patel/' target='_blank'><FaInstagram className='instagram'/></a>
         </div>
           
    

          <div className="scroll_down">
       <button onClick={scrollToTop}><BsArrowDown style={{color:"white"}} size={35}/></button>
          </div>
         
        </div>
</div>
      </div>
      <div className="aboutme">
         <h1>About Me</h1>
         <p>A graduated student in the Department of Information Technology pursuing Bachelor of Technology at
          Bundelkhand Institute of Engineering & Technology, Jhansi. My interests primarily lie in the areas of <b>Data Engineering and Web Development</b>
           and I am seeking exciting opportunities related to the same. Skilled in building data-driven and web-based solutions with hands-on experience in modern tools and technologies. here I enjoy working with data pipelines, databases, and building scalable web applications.<br/> <br/>I believe that the skills that i have attained
             from the dynamic environment and competitive university life define me, and I am looking forward to implementing and polishing
              them in any opportunity that i receive.</p>
        
      </div> 
      {/* <button onClick={handlePrint}>Print</button> */}
      <Skill/>
      <Education/>
    
     
    </>
  );
};

export default Home;