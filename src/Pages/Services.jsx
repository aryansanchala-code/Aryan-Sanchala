function Service() {
  const services = [
    {
      number: "01",
      icon: "✦",
      title: "Web Design",
      description:
        "Beautiful, modern and user-friendly website designs that make your brand stand out."
    },
    {
      number: "02",
      icon: "⌘",
      title: "Web Development",
      description:
        "Responsive and powerful websites built with modern technologies."
    },
    {
      number: "03",
      icon: "◈",
      title: "UI / UX Design",
      description:
        "Simple and meaningful user experiences focused on usability."
    },
    {
      number: "04",
      icon: "↗️",
      title: "Digital Branding",
      description:
        "Creative brand identities that communicate your business vision."
    }
  ];

  return (
    <section className="services section-padding" id="services">

      <div className="section-heading">
        <p className="tag">WHAT WE DO</p>

        <h2>
          OUR CREATIVE
          <br />
          <span>SERVICES.</span>
        </h2>

        <p>
          We combine strategy, design and technology
          to create digital solutions.
        </p>
      </div>

      <div className="service-grid">

        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <div className="service-top">
              <span>{service.number}</span>
              <span className="service-icon">
                {service.icon}
              </span>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact">Explore Service ↗️</a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Service;