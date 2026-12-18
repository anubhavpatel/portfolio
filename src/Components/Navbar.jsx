import React, { useEffect, useRef, useState } from 'react'
import { FaInstagram } from "react-icons/fa"
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import {Link} from "react-router-dom"

import "../Style/Navbar.css"

const SnowfallCanvas = () => {
  const canvasRef = useRef(null)
  const logoHovered = useRef(false)
  const pointer = useRef({ x: 0, y: 0, dx: 0, dy: 0, active: false, moved: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = canvas.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let lastAmbientSpawn = 0
    let lastLogoSpawn = 0
    let lastCursorSpawn = 0
    let animationFrame
    let flakes = []
    let logoBounds = { left: 0, top: 0, width: 0 }
    const logo = document.querySelector('.logo-link')

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const updateLogoBounds = () => {
      if (!logo) return
      const bounds = logo.getBoundingClientRect()
      logoBounds = { left: bounds.left, top: bounds.top, width: bounds.width }
    }

    const addFlake = (x, y, vx = (Math.random() - 0.5) * 0.3, vy = 0.8 + Math.random() * 0.8) => {
      flakes.push({
        x,
        y,
        vx,
        vy,
        radius: 0.6 + Math.random() * 1.4,
        opacity: 0.28 + Math.random() * 0.52,
        phase: Math.random() * Math.PI * 2,
      })
      if (flakes.length > 140) flakes.shift()
    }

    const updatePointer = (event) => {
      const point = pointer.current
      point.dx = event.clientX - point.x
      point.dy = event.clientY - point.y
      point.moved = Math.hypot(point.dx, point.dy) > 4
      point.x = event.clientX
      point.y = event.clientY
      point.active = true
    }

    const clearPointer = () => {
      pointer.current.active = false
      pointer.current.moved = false
    }

    const enterLogo = () => {
      logoHovered.current = true
    }

    const leaveLogo = () => {
      logoHovered.current = false
    }

    const animate = (time) => {
      context.clearRect(0, 0, width, height)
      const cursor = pointer.current

      if (time - lastAmbientSpawn > 360) {
        addFlake(Math.random() * width, -4)
        lastAmbientSpawn = time
      }

      if (logoHovered.current && time - lastLogoSpawn > 90) {
        addFlake(logoBounds.left + Math.random() * logoBounds.width, logoBounds.top - 8)
        lastLogoSpawn = time
      }

      if (cursor.moved && time - lastCursorSpawn > 45) {
        for (let index = 0; index < 2; index += 1) {
          addFlake(
            cursor.x + (Math.random() - 0.5) * 16,
            cursor.y + (Math.random() - 0.5) * 12,
            -cursor.dx * 0.05 + (Math.random() - 0.5) * 1.1,
            0.8 + Math.random() * 0.8,
          )
        }
        cursor.moved = false
        lastCursorSpawn = time
      }

      const darkTheme = document.documentElement.getAttribute('data-theme') === 'dark'
      for (let index = flakes.length - 1; index >= 0; index -= 1) {
        const flake = flakes[index]
        flake.vx += Math.sin(time * 0.001 + flake.phase) * 0.002

        if (cursor.active) {
          const dx = flake.x - cursor.x
          const dy = flake.y - cursor.y
          const distance = Math.hypot(dx, dy)
          if (distance > 0 && distance < 48) {
            const force = (48 - distance) / 48 * 0.22
            flake.vx += dx / distance * force
            flake.vy -= force * 0.2
          }
        }

        flake.x += flake.vx
        flake.y += flake.vy
        flake.vx *= 0.995

        if (flake.y > height + 4 || flake.x < -4 || flake.x > width + 4) {
          flakes.splice(index, 1)
          continue
        }

        context.globalAlpha = flake.opacity
        context.fillStyle = darkTheme ? '#fff' : '#afc2e5'
        context.shadowColor = darkTheme ? 'rgba(255,255,255,.8)' : 'rgba(111,139,190,.55)'
        context.shadowBlur = flake.radius > 1.2 ? 3 : 1
        context.beginPath()
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      context.shadowBlur = 0
      animationFrame = window.requestAnimationFrame(animate)
    }

    resize()
    updateLogoBounds()
    for (let index = 0; index < 38; index += 1) {
      addFlake(Math.random() * width, Math.random() * height)
    }
    for (let index = 0; index < 5; index += 1) {
      addFlake(logoBounds.left + Math.random() * logoBounds.width, logoBounds.top - Math.random() * 18)
    }
    window.addEventListener('pointermove', updatePointer, { passive: true })
    window.addEventListener('blur', clearPointer)
    window.addEventListener('resize', resize)
    window.addEventListener('resize', updateLogoBounds)
    window.addEventListener('scroll', updateLogoBounds, { passive: true })
    if (logo) {
      logo.addEventListener('pointerenter', enterLogo)
      logo.addEventListener('pointerleave', leaveLogo)
    }
    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', updatePointer)
      window.removeEventListener('blur', clearPointer)
      window.removeEventListener('resize', resize)
      window.removeEventListener('resize', updateLogoBounds)
      window.removeEventListener('scroll', updateLogoBounds)
      if (logo) {
        logo.removeEventListener('pointerenter', enterLogo)
        logo.removeEventListener('pointerleave', leaveLogo)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />
}

const Navbar = () => {
  const [theme, setTheme]=useState(() => localStorage.getItem("theme") || "light")

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
  }, [theme])

  return (
    <>
   <SnowfallCanvas />
   <nav className='main-nav'>
     <div className='logo'>
       <Link to={"/"} className="logo-link">
         <h1>Anubhav</h1>
       </Link>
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
