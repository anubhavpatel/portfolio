import React from 'react'
import "../Style/Contact.css"
const Contact = () => {
  return (
    <section className='contact' id="contact">
      <p className="contact-label">Get in touch</p>
      <h2>Let’s build reliable<br/><span>data solutions.</span></h2>
      <div className="contact-links">
        <a href="mailto:anubhavpatel6391@gmail.com">anubhavpatel6391@gmail.com</a>
        <a href="tel:+916391857675">+91 6391857675</a>
      </div>
      <div className="contact-socials">
        <a href="https://github.com/anubhavpatel" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/anubhavpatel063/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="https://www.instagram.com/anubhav._patel/" target="_blank" rel="noreferrer">Instagram ↗</a>
      </div>
    </section>

  )
}

export default Contact
