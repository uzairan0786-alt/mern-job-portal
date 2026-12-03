import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'


const SignUp = () => {
    const navigate = useNavigate()
    function handlelogin(){
        navigate("/login")
    }

    let[data ,setdata] =useState({
        name:"",
        email:"",
        password:"",
        cpassword:""
    })
    let [errors ,seterrors] = useState([]);
    let error =[];
    
     function handleChange(e) {
    const { name, value } = e.target;
    setdata({
      ...data,
      [name]: value,
    });
    
  }

  function validateData(e) {
    e.preventDefault();
    const { name, email, password, cpassword } = data;

    if (name.length <= 3) {
      error.push("USername must be 4 characters");
    }

    if (
      password.length < 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[1-9]/.test(password) &&
      /[!@#$%*()]/.test(password)
    ) {}
    
    else {
      error.push(
        "Password must be 8 characters , must containe alphabet with upper and lower case and  also must contain special charcters",
      );
    }

    if (cpassword != password) {
      error.push("Password do not match !!");
    }

    if (!/[@]/.test(email)) {
      error.push("email must contain @");
    }
    seterrors(error);
  }
    

  return (
    <>
    <div className="container mt-5 loginform">
    <div className="row justify-content-center">
        <div className="col-md-5">

            <div className="card shadow p-4">
                <h2 style={{marginTop:"120px"}} >Create Your Account</h2>
                <p style={{textAlign:"center",marginTop:"10px"
                }}>Join us and find your dream job</p>

                <form onSubmit={validateData} noValidate>
                    {
                        errors.length >0 && errors.map((err)=> <p style={{backgroundColor:"red" ,color:"white"}}>{err}</p>)
                    }
                    <div className="mb-3 form1">
                        <label className="form-label" htmlFor='name'>Full Name</label>
                        <input type="text" className="form-control" name="name" placeholder="Enter your name" required onChange={handleChange}/>
                    </div>

                    <div className="mb-3 form1">
                        <label className="form-label" htmlFor='email'>Email</label>
                        <input type="email" className="form-control" name="email" placeholder="Enter your email" required onChange={handleChange}/>
                    </div>

                    <div className="mb-3 form2">
                        <label className="form-label" htmlFor='password'>Password</label>
                        <input type="password" className="form-control"  name="password"placeholder="Enter password" required onChange={handleChange}/>
                    </div>

                    <div className="mb-3 form2">
                        <label className="form-label" style={{marginTop:"10px"}} htmlFor='cpassword'>Confirm Password</label>
                        <input type="password" name="cpassword" className="form-control" placeholder="Confirm password" required style={{marginBottom:"30px"}} onChange={handleChange}/>
                    </div>

                    <button className="btn btn-primary w-100 " onClick={validateData} style={{
                        color:"white",border:'none',backgroundColor:"#2b2bf0",display:"flex",
                        alignItems:"center",justifyContent:"center", margin:"auto", padding:"10px 140px",borderRadius:"10px"
                    }} onMouseEnter={(e)=> e.target.style.backgroundColor="#102a56"}onMouseLeave={(e)=> e.target.style.backgroundColor="#2b2bf0"}>Register</button>

                    <div style={{marginTop:"25px",textAlign:"center"}}> Or</div>

                    <p style={{color:"gray"}}>Already have an account ? <a href="" onClick={handlelogin} style={{textDecoration:"none"}}>Login</a></p>
                </form>

            </div>
        </div>
    </div>
</div>
    


    
    </>
  )
}

export default SignUp
