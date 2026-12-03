import React, { useState,useEffect } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import JobCard from './JobCard';
import { Link } from 'react-router-dom'
import Companies from './Companies';


const Home = () => {
const [jobs, setJobs] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [search, setSearch] = useState("");

  useEffect(() => {

  const fetchJobs = async () => {
    try {
      const response = await fetch("https://mern-job-portal-backend-1ita.onrender.com/api/jobs");

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }

      setJobs(data.jobs);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchJobs();

}, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
    
    <Header/>
    <div className='herosection'>
    <h1 className='mainheading'>Find Your <span> Dream Job</span> Today</h1>

     <p className="heropara">
            Discover thousands of job opportunities and take
            the next step in your career.
     </p>
    <form className='jobform' onSubmit={(e) => e.preventDefault()}>
      <input type="text" placeholder='Enter Job title , company or location...' value={search} onChange={(e) => setSearch(e.target.value)}/>
      <button type='submit'>Search job</button>
    </form>
        
    </div>

    <section className='hero2'>
     
    <h2 className="job" style={{marginTop:"30px"}}>Latest Job</h2>
    <p className='joboppo'>Explore the latest opportunities</p>
     
      <>
        <div className='job-container'>

         {
  loading ? (
    <p>Loading jobs...</p>

  ) : error ? (
    <p>{error}</p>

  ) : filteredJobs.length > 0 ? (

    filteredJobs.slice(0, 4).map((job) => (
  <JobCard key={job._id} job={job} />
    ))

  ) : (
    <p>No jobs found!</p>
  )
}
        </div>
        <div className="viewall">
     <Link to="/job">
    <button >View All Jobs →</button>
    </Link>
   </div>
        </>
    </section>
    <Companies/>
    
    <Footer/>
    </>
  )
}

export default Home
