import React, { useState,useEffect, useContext } from 'react'
import TicketStyle from './Ticket.module.css'
import Screenimg from '../assest/screen.svg'
import { FaRegClock } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import Footer from '../Footer/Footer';
import { FaArrowRightLong } from "react-icons/fa6";
import axios from 'axios';
import { useParams, useSearchParams } from 'react-router-dom';
import { SelectedMovieContext } from '../../Context/SelectMovies';
import { ToastContainer,toast } from 'react-toastify';


const TicketBooking = () => {
  const[bgcolor,setbgcolor]=useState(null);
  const[selecttime,setselecttime]=useState()
  const[selectseat,setSelectedSeats]=useState([])
  const[selectmovie,setSelectMovie]=useState({})
  const [loading,setLoading]=useState(false)
  const[booking,setBooking]=useState(false)
  const{user}=useContext(SelectedMovieContext)
  const[searchParam]=useSearchParams()
  const params=useParams()
  const date=searchParam.get('date')
 const handleSelect = (id) => {
    if(bgcolor==null){
    toast('Please Select Your Time')
     }
   else if(selectseat.includes(id)) {
      setSelectedSeats(selectseat.filter(s => s !== id));
    } else {
      setSelectedSeats([...selectseat, id]); 
    }
  };
  const times=['06:19PM','08:19PM']
    const rows = [
  ["A1","A2","A3","A4","A5","A6","A7","A8","A9"],
  ["B1","B2","B3","B4","B5","B6","B7","B8","B9"],
];
const rows2=[
   ["C1","C2","C3","C4","C5","C6","C7","C8","C9"],
  ["D1","D2","D3","D4","D5","D6","D7","D8","D9"],
];
const rows3=[
    ["E1","E2","E3","E4","E5","E6","E7","E8","E9"],
  ["F1","F2","F3","F4","F5","F6","F7","F8","F9"],
];
const rows4=[
  ["G1","G2","G3","G4","G5","G6","G7","G8","G9"],
  ["H1","H2","H3","H4","H5","H6","H7","H8","H9"],
];
const rows5=[
  ["I1","I2","I3","I4","I5","I6","I7","I8","I9"],
  ["J1","J2","J3","J4","J5","J6","J7","J8","J9"],
];
const movie=async()=>{
  try {
    let res=await axios.get('https://ticketbookingwebsite.onrender.com/movies/findOne/'+params.id)
    setSelectMovie(res.data.data.result)
  } catch (error) {
    console.log(error)
  }
}
useEffect(()=>{
  movie()
},[])
const clickTime=(id,time)=>{
  setbgcolor(id)  
 setselecttime(time)
}
const handleBooking=()=>{
    if(!user){
    toast('Please Login in your account')
  }
  else if(selectseat.length==0){
    toast('Please Select Your Seats')
  }
   else{
    setBooking(true)
  }
}

const handleClick=async()=>{
  try{
    setLoading(true);
    const payload={
      movieId:params.id,
      time:selecttime,
      seats:selectseat,
      date:date
    }
    let res=await axios.post(`https://ticketbookingwebsite.onrender.com/booking/`,payload,{headers:{
      'Authorization':`Bearer ${localStorage.getItem('token')}`
    }})
    
  }
  catch(error){
    console.log(error)
  }finally{
    setLoading(false)
  }
  setBooking(false)
}
  return (
    <div className={TicketStyle.MainContainer} >
      <ToastContainer position='top-center'/>
      <div style={{display:booking?"block":"none"}}>
      <div className={TicketStyle.cardContainer} >
          <div className={TicketStyle.bookingContainer}>
        <div className={TicketStyle.movieCard}>
          <div className={TicketStyle.movieDetails}>
          <img src={selectmovie.img} alt="movieImage" width={100}  style={{borderRadius:"10px"}}/>
          <div className={TicketStyle.movieText}>
          <h4>{selectmovie.Title}</h4>
          <h6>{selectmovie.Language}</h6>
          <p>Rate <FaStar style={{color:"#f84565"}}/>{selectmovie.Rateing}</p>
          <p style={{fontSize:"0.6rem"}}>{selectmovie.duration}</p>
          </div>
          </div>
          <div className={TicketStyle.bookingDetails}>
            <div className={TicketStyle.bookingDate}>
              <h5>Date:{date}</h5>
              <h5>Time:{selecttime}</h5>
            </div>
            <p>Seats:{selectseat}</p>
          </div>
        </div>
        <button className={TicketStyle.BookingBtn} onClick={handleClick}>
          {loading?"Processing...":"Confirm Booking"}
        </button>
        </div>
      </div>
      </div>
      <div className={TicketStyle.Container} >
        <div className={TicketStyle.TimeContainer}>
        <div className={TicketStyle.Timings}>
          <h3 style={{padding:'1rem'}}>Available Timings</h3>
          {
            times.map((time,id)=>(
              <h6 key={id} className={TicketStyle.TimingsBtn}
               onClick={()=>(clickTime(id,time))} style={{backgroundColor:bgcolor==id?"#f84565":''}} ><FaRegClock/> {time}</h6>
            ))
          }
        </div>
        </div>
        <div className={TicketStyle.SeatContainer}>
          <div className={TicketStyle.ScreenContainer}>
            <div className={TicketStyle.Screen}>
              <h2>Select your seat</h2>
              <img src={Screenimg} alt="" />
              <h6>SCREEN SIDE</h6>
            </div>
          <div className={TicketStyle.SeatLine1}>
            {
              rows.map((Row,id)=>(
                <div key={id} className={TicketStyle.Seats}>
                  {Row.map((id)=>(
                    <div key={id} className={TicketStyle.seat} onClick={()=>handleSelect(id) } style={{backgroundColor:selectseat.includes(id)?'#f84565':'transparent'}}>{id}</div>
                  ))}
                </div>
              ))
            }
          </div>
          </div>
          <div className={TicketStyle.ScreenSeats}>
          <div className={TicketStyle.SeatLine1}>
            {
              rows2.map((Row,id)=>(
                <div key={id} className={TicketStyle.Seats}>
                  {Row.map((id)=>(
                    <div key={id} className={TicketStyle.seat }  onClick={()=>handleSelect(id)} style={{backgroundColor:selectseat.includes(id)?'#f84565':'transparent'}}>{id}</div>
                  ))}
                </div>
              ))
            }
          </div>
          <div className={TicketStyle.SeatLine1}>
            {
              rows3.map((Row,id)=>(
                <div key={id} className={TicketStyle.Seats}>
                  {Row.map((id)=>(
                    <div key={id} className={TicketStyle.seat}  onClick={()=>handleSelect(id)} style={{backgroundColor:selectseat.includes(id)?'#f84565':'transparent'}}>{id}</div>
                  ))}
                </div>
              ))
            }
          </div>
          <div className={TicketStyle.SeatLine1}>
            {
              rows4.map((Row,id)=>(
                <div key={id} className={TicketStyle.Seats}>
                  {Row.map((id)=>(
                    <div key={id} className={TicketStyle.seat}  onClick={()=>handleSelect(id)} style={{backgroundColor:selectseat.includes(id)?'#f84565':'transparent'}}>{id}</div>
                  ))}
                </div>
              ))
            }
          </div>
          <div className={TicketStyle.SeatLine1}>
            {
              rows5.map((Row,id)=>(
                <div key={id} className={TicketStyle.Seats}>
                  {Row.map((id)=>(
                    <div key={id} className={TicketStyle.seat}  onClick={()=>handleSelect(id)} style={{backgroundColor:selectseat.includes(id)?'#f84565':'transparent'}}>{id}</div>
                  ))}
                </div>
              ))
            }
          </div>
          </div>
           <button className={TicketStyle.btn} onClick={handleBooking}>Proceed To CheckOut  <FaArrowRightLong style={{fontSize:'1rem'}}/></button>
        </div>
      </div>
      <div className={TicketStyle.Footer}>
        <Footer/>
      </div>
    </div>
  )
}

export default TicketBooking