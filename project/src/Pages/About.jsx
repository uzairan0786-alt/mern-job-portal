import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import people from '../assets/peoples.webp'
import { useNavigate } from 'react-router-dom'
const About = () => {

  const button = useNavigate()
    function job(){
       button("/job")
    }
  return (
    <>
    <Header/>

     <section className="about-hero">

        <div className="about-content">
          <h1>
            About <span>Us</span>
          </h1>

          <h2 style={{paddingRight:"200px"}}>Connecting Talent With Opportunities</h2>

          <p style={{paddingRight:"20px"}}>
            We help job seekers find their dream jobs
            and connect companies with talented people.
            Your career journey starts here!
          </p>

          <button onClick={job}>Explore Jobs</button>
        </div>

        <div className="about-image">
          <img
            src={people}
            alt="People working together"
            style={{
              border:'none',borderRadius:"10px"
            }}
          />
        </div>

      </section>
   
    
    <Footer/>
    </>
  )
}

export default About
