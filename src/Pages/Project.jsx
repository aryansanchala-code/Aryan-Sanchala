function Project() {
  return (
    <section className="projects section-padding" id="projects">

      <div className="section-heading">
        <p className="tag">OUR PORTFOLIO</p>
        <h2>
          SELECTED <span>WORK.</span>
        </h2>
        <p>
          A collection of creative ideas transformed
          into digital experiences.
        </p>
      </div>

      <div className="project-grid">

        {/* Project 1 */}
        <div className="project-card">

          <a
            href="https://www.starbucks.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-image coffee"
          >
            <span>01</span>

            <div className="project-image-text">
              <h2>Coffee Shop Website</h2>
              <p>WEB DESIGN</p>
            </div>

            <div className="project-arrow">↗️</div>
          </a>

          <div className="project-info">
            <div>
              <h3>Coffee Shop Website</h3>
              <p>A modern coffee brand website.</p>
            </div>
            <span>01</span>
          </div>

        </div>

        {/* Project 2 */}
        <div className="project-card">

          <a
            href="https://www.amazon.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-image shopping"
          >
            <span>02</span>

            <div className="project-image-text">
              <h2>Online Shopping</h2>
              <p>E-COMMERCE</p>
            </div>

            <div className="project-arrow">↗️</div>
          </a>

          <div className="project-info">
            <div>
              <h3>Online Shopping</h3>
              <p>A modern online shopping experience.</p>
            </div>
            <span>02</span>
          </div>

        </div>

        {/* Project 3 */}
        <div className="project-card">

          <a
            href="https://www.zomato.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-image restaurant"
          >
            <span>03</span>

            <div className="project-image-text">
              <h2>Restaurant Website</h2>
              <p>WEB DEVELOPMENT</p>
            </div>

            <div className="project-arrow">↗️</div>
          </a>

          <div className="project-info">
            <div>
              <h3>Restaurant Website</h3>
              <p>A creative restaurant website experience.</p>
            </div>
            <span>03</span>
          </div>

        </div>

      </div>

      <div className="project-bottom">
        <p>HAVE A PROJECT IN MIND?</p>
        <a href="#contact">LET'S WORK TOGETHER ↗️</a>
      </div>

    </section>
  );
}

export default Project;