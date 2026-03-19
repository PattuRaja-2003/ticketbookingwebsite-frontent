import React, { useContext, useEffect, useState } from 'react'
import MoviesStyle from './Movies.module.css'
import { FaStar } from "react-icons/fa6";
import { Link } from 'react-router-dom' 
import axios from 'axios'
const Movies = () => {
  const[movies,setMovies]=useState([])
    const moviesList= async()=>{
    try {
      let res= await axios.get('https://ticketbookingwebsite.onrender.com/movies?limit=4')
      console.log()
      setMovies(res.data.data.result)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    moviesList()
  },[])

  return (
    <div className={MoviesStyle.Condeinar}>
      <div className={MoviesStyle.Movieslist}>
        {movies.map((movie,id)=>(
          <div className={MoviesStyle.MoviesCard} key={id} >
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%'}}>
          <img src={movie.img} alt="Movies" width={"235px"} height={"265px"} style={{borderRadius:"0.2rem"}}/>
          </div>
          <h3>{movie.Title}</h3>
          <p>{movie.duration}</p>
          <div className={MoviesStyle.btn}>
            <button className={MoviesStyle.Buybtn}> <Link to={'/BookNow/'+movie._id}>Buy Tickets </Link></button>
            <p style={{fontSize:"1.1rem"}}><FaStar style={{color:'#f84565'}} fontSize={"1rem"}/> {movie.Rateing}</p>
          </div>
          </div>
        ))}
      </div>
      <div style={{display:'flex',alignItems:'center', justifyContent:'center'}}>
       <button className={MoviesStyle.ShowBtn} ><Link to={'/MoviesList'}>Show More </Link></button>
       </div>
    </div>
  )
}

export default Movies