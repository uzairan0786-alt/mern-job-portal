
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2 style={{paddingRight:"260px"}}>Job<span>Portal</span></h2>
          <p>
            Find your dream job and take the next
            step in your career with JobPortal.
          </p>
        </div>

        <div className="footer-links">
          <h3 >Quick Links</h3>
          <a href="/">Home</a>
          <a href="/jobs">Jobs</a>
          <a href="/login">Login</a>
          <a href="/signup">Signup</a>
        </div>

        <div className="footer-contact">
          <h3 style={{paddingLeft:"100px"}}>Contact Us</h3>
          <p>Email: support@jobportal.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p >
          © {new Date().getFullYear()} JobPortal.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
