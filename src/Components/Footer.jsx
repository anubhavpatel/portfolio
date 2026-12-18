import React from 'react'
import "../Style/Footer.scss"
const Footer = () => {
  return (
    <>
    <div className='footer'>
     
      <p>© Anubhav Patel <span>{new Date().getFullYear()}</span></p>
     <a href="mailto:anubhavpatel6391@gmail.com" title='anubhavpatel6391@gmail.com'> <button>Contact</button></a>
    </div>
    </>
  )
}

export default Footer