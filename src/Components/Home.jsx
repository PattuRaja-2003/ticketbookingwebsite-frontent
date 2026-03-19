import React from 'react'
import logo from '../Components/assest/marvelLogo-D2PF-9pQ.svg'
import { BsClock } from 'react-icons/bs'
import { BiCalendarAlt } from 'react-icons/bi'
import { BsArrowRight } from 'react-icons/bs'
import Footer from './Footer/Footer'
import { Trailers } from './Trailers/Trailers'
import Movies from './Movies/Movies'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
  <div className='container'>
    <div className='Home-container'>
        <div className='Home'>
          <div className='homeParagraph'>
          <img src={logo} alt="Logo" className='HomeLogo'/>
          <h1 >Guardians of the Galaxy</h1>
          <p> Action | Adventure | Sci-Fi <BiCalendarAlt/>  2018 <BsClock/>  2h 8m</p>
          <p>In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.</p>
          </div>
          <button className='HomeBtn'>Explore Movies  <BsArrowRight  fontSize={"1.5rem"}/> </button>
        </div>
    </div>
    <div className='Link-Container'>
        <div className='MoviesPage'>
          <div className='Headling'>
        <h3>Now Showing</h3>
        <h4 style={{cursor:'pointer'}}> <Link to={'/MoviesList'}> Viwe All <BsArrowRight/> </Link></h4>
      </div>
        <Movies />
        </div>
        <div className='trailers'>
          <h3>Trailers</h3>
        <Trailers/>
        </div>
        
  </div>
  <Footer/>
  </div>
  )
}

export default Home