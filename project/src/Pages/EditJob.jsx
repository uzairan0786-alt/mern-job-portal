
import React, { useState } from 'react';

const EditJob = ({ job, onUpdate, onCancel }) => {

  const [jobData, setJobData] = useState({
    title: job.title,
    company: job.company,
    location: job.location,
    salary: job.salary,
    type: job.type,
    description: job.description
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setJobData({
      ...jobData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (
    !jobData.title.trim() ||
    !jobData.company.trim() ||
    !jobData.location.trim() ||
    !jobData.salary.trim() ||
    !jobData.type ||
    !jobData.description.trim()
  ) {
    alert("Please fill all the fields!");
    return;
  }

  if (Number(jobData.salary) <= 0 || isNaN(Number(jobData.salary))) {
    alert("Please enter a valid salary!");
    return;
  }

  onUpdate(job._id, jobData);
};

  return (
    <div className="editjob">
      <h2>Edit Job</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          value={jobData.title}
          onChange={handleChange}
          placeholder="Job Title"
          required
        />

        <input
          type="text"
          name="company"
          value={jobData.company}
          onChange={handleChange}
          placeholder="Company"
          required
        />

        <input
          type="text"
          name="location"
          value={jobData.location}
          onChange={handleChange}
          placeholder="Location"
          required
        />

        <input
          type="text"
          name="salary"
          value={jobData.salary}
          onChange={handleChange}
          placeholder="Salary"
          required
        />

        <select
          name="type"
          value={jobData.type}
          onChange={handleChange}
          required
        >
          <option value="">Select Job Type</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>

        <textarea
          name="description"
          value={jobData.description}
          onChange={handleChange}
          placeholder="Job Description"
          required
        />

        <button type="submit">Update Job</button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>

      </form>
    </div>
  );
};

export default EditJob;
