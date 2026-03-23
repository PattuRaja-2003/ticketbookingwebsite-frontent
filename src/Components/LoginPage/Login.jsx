import React, { useContext, useState } from 'react'
import style from './Login.module.css'
import { IoCloseSharp } from "react-icons/io5";
import { SelectedMovieContext } from '../../Context/SelectMovies';
import axios from 'axios';
import { FaPlay } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { ToastContainer,toast } from 'react-toastify';
const Login = () => {
  const{signup}=useContext(SelectedMovieContext)
  const{setSignup}=useContext(SelectedMovieContext)
  const[login,setlogin]=useState(true)
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[formatPassword,setformatPassword]=useState(false)
  const[error,setError]=useState([])
  const{setUser}=useContext(SelectedMovieContext)
  const[token,settoken]=useState('')
  localStorage.setItem('token',token)
  console.log(token)
const validate=()=>{
  const newError=[]
  if(!email.trim()){
    newError.email='Email is required:'
  }
  else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)){
    newError.email='Email is invalied'
  }

  if(!password.trim()){
    newError.password='Password is required:'
  }
  else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)){
    newError.password='Password is invalied:'
  }
  setError(newError)
  return Object.keys(newError).length==0;
}
const sumbitSignup= async()=>{
  if(validate()){
    try {
      const payload={
        email:email,password:password
      }
      let res=await axios.post(`https://ticketbookingwebsite.onrender.com/user/register`,payload)
      settoken(res.data.data.token)
      setUser(res.data.data.result)
      toast(res.data.massage)
    } catch (error) {
      alert(error.response.data.massage)
    }
       setEmail("")
       setPassword("")
       setSignup(false)
  }
  
}
const sumbitSignin= async()=>{
 
  if(validate()){
    try {
      const payload={
        email:email,password:password
      }
      let res=await axios.post(`https://ticketbookingwebsite.onrender.com/user/login`,payload)
      settoken(res.data.data.token)
      setUser(res.data.data.user)
     toast(res.data.massage)
    } catch (error) {
      console.log(error)
    }
      setEmail("")
      setPassword("")
      setSignup(false)
  }
  
}

  return (
    <div className={style.condeiner} >
      
      <div className={style.loginCondeiner} style={{display:signup?'none':'block'}}>
        <ToastContainer position='top-center'/>
        <IoCloseSharp className={style.close} onClick={()=>(setSignup(false))}/>
        <div className={style.signinCondeiner} style={{display:login?'block':'none'}}>
          <div className={style.signHeading}>
            <h2>Create your account</h2>
            <p>Welcome! Please fill in the details to get started</p>
          </div>
          <div className={style.signInputbox}>
            <button className={style.btn1}><FcGoogle />Continue with Google</button>
            {error.email?<label htmlFor="" style={{color:'red'}}>{error.email}</label>:"Email Address"}
            <input style={{border:error.email? '2px solid red':''}} type="text" placeholder='Enter Email' value={email} onChange={(e)=>(setEmail(e.target.value))} />
            {error.password?<label htmlFor="" style={{color:'red'}}>{error.password}</label>:"Password"}
            <input id='password' style={{border:error.password? '2px solid red':''}} type="text" placeholder='Enter Password' value={password}  onChange={(e)=>(setPassword(e.target.value))} onClick={()=>(setformatPassword(true))} />
            {formatPassword?<label style={{fontSize:"0.7rem"}}>Your password must contain 8 or more characters</label>:null}
            <button className={style.btn2} onClick={sumbitSignup}>Continue <FaPlay /></button>
          </div>
        </div>
        <div className={style.signinCondeiner} style={{display:!login?'block':'none'}}>
          <div className={style.signHeading}>
            <h3>Sign in to QuickShow-Live</h3>
            <p>Welcome back! Please sign in to continue</p>
          </div>
          <div className={style.signInputbox}>
            <button className={style.btn1}><FcGoogle />Continue with Google</button>
            {error.email?<label htmlFor="" style={{color:'red'}} >{error.email}</label>:"Email Address"}
            <input style={{border:error.email? '2px solid red':''}} type="text" placeholder='Enter Email' value={email} onChange={(e)=>(setEmail(e.target.value))} />
            {error.password?<label htmlFor="" style={{color:'red'}}>{error.password}</label>:"Password"}
            <input id='password' style={{border:error.password? '2px solid red':''}} type="text" placeholder='Enter Password'value={password} onChange={(e)=>(setPassword(e.target.value))} onClick={()=>(setformatPassword(true))}/>
            {formatPassword?<label style={{fontSize:"0.7rem"}}>Your password must contain 8 or more characters</label>:null}
            <button className={style.btn2} onClick={sumbitSignin}>Continue <FaPlay /></button>
          </div>
        </div>
        <div className={style.Login}>
           {login? <p>Already have an account? <b onClick={()=>(setlogin(false))} style={{cursor:'pointer'}}>Sign In</b></p>:<p>Don’t have an account? <b onClick={()=>(setlogin(true))} style={{cursor:'pointer'}}>Sign Up</b></p>}
        </div>
      </div>
    </div>
  )
}

export default Login