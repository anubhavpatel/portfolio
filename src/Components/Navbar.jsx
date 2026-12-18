import React, { useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa"
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import {Link} from "react-router-dom"

import "../Style/Navbar.css"
const Navbar = () => {
  const [theme, setTheme]=useState(() => localStorage.getItem("theme") || "light")

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
  }, [theme])

  return (
    <>
   <nav className='main-nav'>
     <div className='logo'>
       <Link to={"/"} className="logo"> <h1>Anubhav</h1></Link>
     </div>
     <div className='resume'>
       <a href='/Anubhav_Resume_GCP_12dec.pdf' download='Anubhav_Resume_GCP_12dec.pdf'>
         <button className="button" type="button">Resume</button>
       </a>
     </div>
     <div className="header-right">
       <div className='social-link'>
         <ul className='social-links-desktop'>
           <li><a href='https://github.com/anubhavpatel' target="_blank" rel="noreferrer" aria-label="GitHub"><AiFillGithub /></a></li>
           <li><a href='https://www.linkedin.com/in/anubhavpatel063/' target='_blank' rel="noreferrer" aria-label="LinkedIn"><AiFillLinkedin /></a></li>
           <li><a href='https://www.instagram.com/anubhav._patel/' target='_blank' rel="noreferrer" aria-label="Instagram"><FaInstagram /></a></li>
         </ul>
       </div>
       <button
         type="button"
         className="theme-toggle"
         aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
         onClick={() => setTheme(theme === "light" ? "dark" : "light")}
       >
         <span className="theme-toggle-icon">{theme === "light" ? "☾" : "☀"}</span>
       </button>
     </div>
     <div className="mobile-header-actions">
       <button
         type="button"
         className="theme-toggle mobile-theme-toggle"
         aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
         onClick={() => setTheme(theme === "light" ? "dark" : "light")}
       >
         <span className="theme-toggle-icon">{theme === "light" ? "☾" : "☀"}</span>
       </button>
       <a className="mobile-resume" href='/Anubhav_Resume_GCP_12dec.pdf' download='Anubhav_Resume_GCP_12dec.pdf'>
         Resume
       </a>
       <div className="social-link mobile-social-link">
         <ul className="social-links-desktop">
           <li><a href='https://github.com/anubhavpatel' target="_blank" rel="noreferrer" aria-label="GitHub"><AiFillGithub /></a></li>
           <li><a href='https://www.linkedin.com/in/anubhavpatel063/' target='_blank' rel="noreferrer" aria-label="LinkedIn"><AiFillLinkedin /></a></li>
           <li><a href='https://www.instagram.com/anubhav._patel/' target='_blank' rel="noreferrer" aria-label="Instagram"><FaInstagram /></a></li>
         </ul>
       </div>
     </div>
   </nav>

</>
  )
}

export default Navbar
