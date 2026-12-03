import React, { useState ,useEffect } from 'react'
import JobCard from './JobCard';
import EditJob from './EditJob';

const Job = () => {

const [jobs, setJobs] = useState([]);
const [company, setcompany] = useState('');
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
const [isAdmin, setIsAdmin] = useState(false);
const [editJob, setEditJob] = useState(null);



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

const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this job?");

  if (!confirmDelete) return;

  try {
    const response = await fetch(`https://mern-job-portal-backend-1ita.onrender.com/api/jobs/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete job");
    }

    setJobs((prevJobs) =>
      prevJobs.filter((job) => job._id !== id)
    );

    alert("Job deleted successfully!");
  } catch (error) {
    alert(error.message);
  }
};

const handleEdit = (job) => {
  setEditJob(job);
};

const handleUpdate = async (id, jobData) => {

  try {
    const response = await fetch(`https://mern-job-portal-backend-1ita.onrender.com/api/jobs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(jobData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Failed to update job");
    }

    setJobs(jobs.map((job) =>
      job._id === id ? data.job : job
    ));

    setEditJob(null);

    alert("Job updated successfully!");

  } catch (error) {
    alert(error.message);
  }

};
    

const findjob = jobs.filter((job) =>
    job.title.toLowerCase().includes(company.toLowerCase()) ||
    job.company.toLowerCase().includes(company.toLowerCase()) ||
    job.location.toLowerCase().includes(company.toLowerCase())
  );
  return (
    <>

    <button
  className="admin-toggle"
  onClick={() => setIsAdmin(!isAdmin)}
>
  {isAdmin ? "Switch to User" : "Switch to Admin"}
</button>

   {editJob && (
  <EditJob
    job={editJob}
    onUpdate={handleUpdate}
    onCancel={() => setEditJob(null)}
  />
   )}
   
    <div className='jobsection'>
         <h1 style={{textAlign:'center',fontSize:"48px"}}>Find your job</h1>
    <form className='jobform' onSubmit={(e) => e.preventDefault()} >
      <input type="text" placeholder='Enter Job title , company or location...' value={company} onChange={(e) => setcompany(e.target.value)}/>
      <button type='submit'>Search job</button>
    </form>

    <div className='job-container'>

          {
  loading ? (
    <p>Loading jobs...</p>

  ) : error ? (
    <p>{error}</p>

  ) : findjob.length > 0 ? (

    findjob.map((job) => (
      <JobCard key={job._id} job={job} isAdmin={isAdmin} onDelete={handleDelete} onEdit={handleEdit} />
    ))

  ) : (
    <p>No jobs found!</p>
  )
}
        </div>
        
      </div>
    </>
  )
}

export default Job
