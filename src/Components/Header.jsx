function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <a href="#home" className="logo">
          ARYA<span>.</span>
        </a>

        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact" >Contact</a>
        </nav>

      </div>
    </header>
  );
}

export default Header