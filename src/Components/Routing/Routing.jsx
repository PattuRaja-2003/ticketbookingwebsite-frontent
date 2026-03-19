import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from '../Home'
import MoviesList from '../MoviesList/MoviesList'
import Login from '../LoginPage/Login'
import Booknow from '../BookNow/Booknow'
import TicketBooking from '../TicketBook/TicketBooking'



const Routing = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/MoviesList' element={<MoviesList/>}/>
            <Route path='/LoginPage'  element={<Login />}/>
            <Route path='/BookNow/:id'  element={<Booknow/>} />
            <Route path='/TicketBooking/:id' element={<TicketBooking/>}/>
        </Routes>
    </div>
  )
}

export default Routing