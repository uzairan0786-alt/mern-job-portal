import Header from '../Components/Header'
import Footer from '../Components/Footer'
import customer from '../assets/customersupport.avif'
import st from '../assets/st.jpg'
import React, { useState } from "react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Your message has been submitted!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  }

  return (
    <>
    <Header/>
      <section className="contact-hero">
        <div>
          <h1>Contact <span>Us</span></h1>
          <p>We would love to hear from you!</p>
        </div>

        <img
          src={customer}
          alt="Customer support" style={{borderRadius:"10px"}}
        />
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p className="info-description">
            Have a question or need help?
            Feel free to contact our team anytime.
          </p>

          <div className="info-item">
            <span>✉️</span>
            <div>
              <h3>Email Us</h3>
              <p>support@jobportal.com</p>
            </div>
          </div>

          <div className="info-item">
            <span>📞</span>
            <div>
              <h3>Call Us</h3>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="info-item">
            <span>📍</span>
            <div>
              <h3>Our Office</h3>
              <p>Chandigarh, India</p>
            </div>
          </div>

          <div className="social-links">
            <h3>Follow Us</h3>
            <a href="https://www.facebook.com/">Facebook</a>
            <a href="https://www.linkedin.com/">LinkedIn</a>
            <a href="https://www.instagram.com/">Instagram</a>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message →
            </button>

          </form>
        </div>

      </section>

      
      <section className="support-section">
        <img
          src={st}
          alt="Support team" style={{borderRadius:"10px"}}
        />

        <div>
          <h2>Our Support Team Is Here!</h2>
          <p>
            We are always ready to help you.
            Let's build your career together.
          </p>
        </div>
      </section>
   <Footer/>
    </>
  );
};

export default Contact;

