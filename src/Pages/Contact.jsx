function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-content">

        <p className="tag">GET IN TOUCH</p>

        <h2>
          LET'S <span>CONNECT.</span>
        </h2>

        <p className="contact-description">
          Have a project in mind? Feel free to contact me.
          I would love to hear from you.
        </p>

        <div className="contact-details">

          <div className="contact-item">
            <span>EMAIL ADDRESS</span>
            <a href="mailto:YOUR_EMAIL@gmail.com">
              YOUR_EMAIL@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>PHONE NUMBER</span>
            <a href="tel:+91 8469131030">
              +91 8469131030
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;