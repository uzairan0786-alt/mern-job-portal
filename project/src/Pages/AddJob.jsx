import React from "react";
import { useState } from "react";
const AddJob = () => {
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    type: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setJobData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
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
    try {
      const response = await fetch(
        "https://mern-job-portal-backend-1ita.onrender.com/api/jobs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(jobData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add job");
      }

      alert("Job Added Successfully!");

      setJobData({
        title: "",
        company: "",
        location: "",
        salary: "",
        type: "",
        description: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <div className="addjob">
        <h1>Add New Job</h1>

        <form onSubmit={handleSubmit}>
          <label>Job Title</label>
          <input
            type="text"
            name="title"
            value={jobData.title}
            onChange={handleChange}
            placeholder="Enter job title"
          />

          <label>Company Name</label>
          <input
            type="text"
            name="company"
            value={jobData.company}
            onChange={handleChange}
            placeholder="Enter company name"
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            value={jobData.location}
            onChange={handleChange}
            placeholder="Enter location"
          />

          <label>Salary</label>
          <input
            type="text"
            name="salary"
            value={jobData.salary}
            onChange={handleChange}
            placeholder="Enter salary"
          />

          <label>Job Type</label>
          <select name="type" value={jobData.type} onChange={handleChange}>
            <option value="">Select Job Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            value={jobData.description}
            onChange={handleChange}
            placeholder="Enter job description"
          ></textarea>

          <button type="submit">Add Job</button>
        </form>
      </div>
    </>
  );
};

export default AddJob;
