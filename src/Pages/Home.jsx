function Home() {
  return (
    <section className="home" id="home">

      <div className="home-container">

        <div className="home-content">

          <p className="tag">
            WELCOME TO CREATIVE AGENCY
          </p>

          <h1>
            WE CREATE
            <br />
            <span>AMAZING</span>
            <br />
            DIGITAL EXPERIENCES.
          </h1>

          <p className="home-text">
            We help businesses grow with modern design,
            creative ideas and powerful digital solutions.
            Let's build something extraordinary together.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="btn-primary">
              Explore Our Work ↗️
            </a>

            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
          </div>

        </div>

        <div className="home-visual">
          <div className="visual-circle">
            <span>CREATIVITY</span>
            <h2>IDEAS<br />INTO<br />REALITY.</h2>
            <p>DESIGN • DEVELOP • INSPIRE</p>
          </div>

          <div className="floating-box box-one">
            ✦ Creative
          </div>

          <div className="floating-box box-two">
            ↗️ Innovation
          </div>
        </div>

      </div>

      <div className="home-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </div>

    </section>
  );
}

export default Home;