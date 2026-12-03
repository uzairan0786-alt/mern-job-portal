import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
const Login = () => {
     const button = useNavigate()
    function register(){
       button("/signup")
    }

    let[data ,setdata] =useState({
      email:"",
      password:"",  
    })

    let[errors ,seterrors] = useState([]);
    let error = []

    function handlechange(e){
      const {name ,value} = e.target;
      setdata({...data ,[name]:value})
    }
    
    function validation(e){
      e.preventDefault();
      const{email,password} =data
        
  
    if(!/[@]/.test(email)){
      error.push("email must contain @")
    }

    if(password.length <8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[1-9]/.test(password) && /[!@#$%&*]/.test(password))
    {}
    else{
      error.push("password must contain atleast one capital , small letter , digit and one special character")
    }
      seterrors(error);
    }
  return (
    <>
    <div className='loginform'>
     <form onSubmit={validation} noValidate>
      {
        errors.length >0 &&errors.map((err)=>
          <p style={{backgroundColor:"red",color:"white"}}>{err}</p>
        )
      }
      <div className='loginheading'>
    <h1 className="jobportal">JobPortal</h1>
    <h2>Welcome Back!</h2>
    <p>Login to find your dream job</p>
    </div>
    <div className='form1'>
        <label htmlFor="email">Email Address</label>
        <input type="email" name="email" id='email' placeholder='Enter your email' required onChange={handlechange}/>
    </div>
      
      <div className='form2'>
        <label htmlFor="password" >Password</label>
        <input  type="password" name='password' id='password' placeholder='Enter your password' required onChange={handlechange}/>
      </div>

       <div  className='form3'>
        <label>
        <input type="checkbox" required/>Remember me
        </label>

        <a href="" style={{textDecoration:"none",color:"blue"}}>Forgot Password ?</a>

       </div>
        <div className="button-container">
        <button type="submit" onClick={validation} >Login</button>
        </div>

        <p>Don't have an account? <a href="" onClick={register}>Sign up</a></p>

    </form>
    
    </div>
    </>
  )
}

export default Login
