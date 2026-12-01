import React from 'react'
import {NavLink,useNavigate} from 'react-router-dom'
import job from '../assets/job.avif';

import '../first.css'

const Header = () => {
 
    const navigate = useNavigate()
    function handlelogin(){
        navigate("/login")
    }

    const button = useNavigate()
    function register(){
       button("/signup")
    }

  return (
    <>
    <nav> 
        <img src={job} alt=""  style={{height:"50px" , width:"100px"}} />
        <div className="link"style={{
        display:"flex",
        alignItems:"center",
        gap:"90px"
    }}>
      <div style={{display:"flex",gap:"80px",alignItems:"center",justifyContent:"center"}}>
   <NavLink to="/">Home</NavLink>
    <NavLink to="/about" >About</NavLink>
    <NavLink to="/contact" >Contact</NavLink>
    <NavLink to="/job">Find Job</NavLink>
    <NavLink to="/addjob">Add Job</NavLink>
    </div>
    </div>
    <div className='btn' style={{display:'flex',gap:'30px'}}>
    <button className='btn1' onClick={handlelogin}>Login</button>
    <button className='btn2' onClick={register}>Register</button>
    </div>
    </nav>

    
    </>
  )
}

export default Header
