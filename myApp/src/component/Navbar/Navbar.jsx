import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch, faBell, faCaretDown } from '@fortawesome/free-solid-svg-icons'
import Logo from '../../assets/Logo.png'
import Profile from '../../assets/Prof.jpg'
import { logout } from '../../firebase'



function Navbar() {

    const navRef = useRef();
    useEffect(()=>{
        window.addEventListener("scroll",()=>{
            if(window.scrollY >= 80){
                navRef.current.classList.add("navbar-scroll")
            }else{
                navRef.current.classList.remove("navbar-scroll")
            }
        })
    },[])


  return (
    <div ref={navRef} className='navbar'>
        <div className="navbar-left">
           <img src={Logo} alt="" className='logo' />
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">TV Shows</a></li>
                <li><a href="#">Movies</a></li>
                <li><a href="#">New & Popular</a></li>
                <li><a href="#">My list</a></li>
                <li><a href="#">Browse by Languages</a></li>
            </ul>
        </div>
        <div className="navbar-right">
            <FontAwesomeIcon icon={faSearch} className='icons' />
            <p>Children</p>
            <FontAwesomeIcon icon={faBell} className='icons' />
            <div className="navbar-profile">
                <img src={Profile} alt="" className='profile' />
                <FontAwesomeIcon icon={faCaretDown} className='icons' />
                <div className="dropdown">
                    <p onClick={()=>{logout()}}>Sign Out of PHANIME</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar
