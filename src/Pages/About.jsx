function About() {
  return (
    <section className="about section-padding" id="about">

      <div className="section-heading">
        <p className="tag">WHO WE ARE</p>
        <h2>
          TURNING IDEAS INTO
          <br />
          <span>REALITY.</span>
        </h2>
      </div>

      <div className="about-container">

        <div className="about-left">
          <div className="about-image">
            <div className="about-image-content">
              <span>THINK</span>
              <h3>CREATE.</h3>
              <span>INSPIRE.</span>
            </div>
          </div>
        </div>

        <div className="about-right">

          <h3>
            We are a creative team
            building digital futures.
          </h3>

          <p>
            We believe every great brand starts with
            a powerful idea. Our mission is to transform
            those ideas into beautiful, meaningful and
            effective digital experiences.
          </p>

          <p>
            From creative designs to modern websites,
            we combine creativity and technology to
            deliver solutions that make a difference.
          </p>

          <div className="about-stats">

            <div>
              <h2>03+</h2>
              <span>Projects Completed</span>
            </div>

            <div>
              <h2>100%</h2>
              <span>Creative Passion</span>
            </div>

            <div>
              <h2>24/7</h2>
              <span>New Ideas</span>
            </div>

          </div>

          <a href="#contact" className="btn-primary">
            Know More About Us ↗️
          </a>

        </div>

      </div>

    </section>
  );
}

export default About