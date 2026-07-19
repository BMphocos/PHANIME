import React from 'react'
import './Home.css'
import Navbar from '../../component/Navbar/Navbar'
import Hero_banner from  '../../assets/cards/3.jpeg'
import Hero_title from '../../assets/cards/4.jpeg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfoCircle, faPlay } from '@fortawesome/free-solid-svg-icons'
import TitleCards from '../../component/TitleCards/TitleCards.jsx'
import Footer from '../../component/Footer/Footer.jsx'


function Home() {
  return (
    <div className='home'>
        <Navbar/>
        <div className="hero">
            <img src={Hero_banner} alt="" className='banner-img' />
            <div className="hero-caption">
                <img src={Hero_title} alt=""  className='caption-img'/>
                <p>Discovering his ties to a secret ancient order, a young
                    man living in modern Instanbul embarks on a quest to save the city from am immortal empty
                </p>
                <div className="hero-btns">
                    <button className='btn'><FontAwesomeIcon icon={faPlay} className='icons' />Play</button>
                    <button className='btn dark-btn'><FontAwesomeIcon icon={faInfoCircle} className='icons' />More Info</button>
                </div>

                <TitleCards/>
            </div>
        </div>
        <div className="more-cards">
            <TitleCards title={"Blockbuster movies"} category={"top_rated"}/>
            <TitleCards title={"Only on PHANIME"} category={"popular"}/>
            <TitleCards title={"Upcoming"} category={"upcoming"}/>
            <TitleCards title={"Top Pics for you"} category={"now_playing"}/>
        </div>

        <Footer />
      
    </div>
  )
}

export default Home
