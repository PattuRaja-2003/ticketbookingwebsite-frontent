import React, { useContext, useEffect, useState } from 'react'
import icon from '../assest/logo-BHx-5GOD.svg'
import { BiSearch } from 'react-icons/bi'
import { BiMenu } from 'react-icons/bi'
import NavStyle from './NavBar.module.css'
import { CgClose } from 'react-icons/cg'
import { Link } from 'react-router-dom'
import Login from '../LoginPage/Login'
import { SelectedMovieContext } from '../../Context/SelectMovies'

const NavBar = () => {
  const{SignUp}=useContext(SelectedMovieContext)
  const{setSignup}=useContext(SelectedMovieContext)
  const[open,setopen]=useState(false)
  const{isLogin}=useContext(SelectedMovieContext)
  const{user}=useContext(SelectedMovieContext)
  const{setisLogin}=useContext(SelectedMovieContext)
  const{setUser}=useContext(SelectedMovieContext)
  console.log(user)
    useEffect(()=>{
      if(user){
        setisLogin(true)
      }
    },[user])
    const logOut=()=>{
      setUser(null)
      alert("logout successfully")
      setisLogin(false)
    }
  return (
    <div className={NavStyle.Navbar}>
        <div className={NavStyle.RightSide}>
          <img src={icon} alt="icon"/>
        </div>
        <div className={NavStyle.Center} style={{left:open?'0':'-100%'}} >
          <ul className={NavStyle.NavItem}>
            <CgClose  className={NavStyle.NavClose} onClick={()=>(setopen())}/>
           <Link to={'/'}><li> Home </li></Link>
           <Link to={'/MoviesList'}><li> Movies</li> </Link>
            <li>Theaters</li> 
            <li>Releases</li>
          </ul>
        </div>
        <div className={NavStyle.LeftSide}>
           <BiSearch fontSize={"30px"}/>
          { isLogin?<button className={NavStyle.Navbtn} onClick={logOut}>Logout</button>:<button className={NavStyle.Navbtn} onClick={()=>(setSignup(true))} >Login</button>}
            <BiMenu  fontSize={"35px"} className={NavStyle.MenuBar} onClick={()=>(setopen(!open))}/>
        </div> 
        <div className={NavStyle.LoginStyle} style={{display:SignUp? 'block':'none'}}>
          <Login />
        </div>
    </div>
  )
}

export default NavBar