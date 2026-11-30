function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>ARYA<span>.</span></h2>
          <p>
            We create meaningful digital experiences
            that help brands grow and stand out.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
        </div>

        <div className="footer-social">
          <h3>Contact Details</h3>

          <a href="mailto:YOUR_EMAIL@gmail.com">
            YOUR_EMAIL@gmail.com
          </a>

          <a href="tel:+91 8469131030">
            +91 8469131030
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Arya Creative Agency. All Rights Reserved.</p>
        <p>Designed with passion.</p>
      </div>
    </footer>
  );
}

export default Footer;