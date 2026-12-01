import React from 'react'

const JobCard = ({job,isAdmin , onDelete , onEdit }) => {
  return (
    <>
    <div className='mainjobcard'>
    <div className='jobcard'  style={{ width: isAdmin ? "320px" : "320px" }}>
     
      <h3 className='jobtitle'>{job.title}</h3>

      <p style={{color:"#2563eb"}}>{job.company}</p>

      <p>{job.location}</p>
      <p>{job.salary}</p>
      <p>{job.type}</p>
      <button style={{backgroundColor:"#2563eb",border:"none",padding:'10px 100px',color:"white" ,marginTop:'10px',borderRadius:"10px",marginLeft:'10px'}}>Apply Now</button> 
      
       {isAdmin && (
       <div className="admin-actions"  style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <button className="edit-btn" type="submit" style={{backgroundColor:"#2563eb",border:"none",padding:'10px 120px',color:"white" ,marginTop:'10px',borderRadius:"10px",marginLeft:'10px'}} onClick={() => onEdit(job)}>Edit</button>
        <button className="delete-btn" type="submit"  style={{backgroundColor:"#2563eb",border:"none",padding:'10px 113px',color:"white" ,marginTop:'10px',borderRadius:"10px",marginLeft:'10px'}} onClick={() => onDelete(job._id)}>Delete</button>
        </div>
         )}


    </div>
    </div>
    
    </>
  )
}

export default JobCard
