import React from 'react'
import './Footer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <FontAwesomeIcon icon={faYoutube}  className='icon'/>
        <FontAwesomeIcon icon={faInstagram}  className='icon'/>
        <FontAwesomeIcon icon={faFacebook}  className='icon'/>
        <FontAwesomeIcon icon={faTwitter} className='icon'/>
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Media Centre Investor Relations</li>
        <li>Jobs</li>
        <li>Term and Use</li>
        <li>Privacy</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'> &copy; {new Date().getFullYear()} PHANIME,Inc.</p>
    </div>
  )
}

export default Footer
