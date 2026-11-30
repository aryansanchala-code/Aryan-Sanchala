import Home from './Pages/Home';
import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Pages/About';
import Services from './Pages/Services';
import Project from './Pages/Project';
import project from './Pages/Contact'
import Contact from './Pages/Contact';



function App() {
  return(
      <>
        <Header />
        <Home />
        <About />
        <Services />
        <Project />
        <Footer />
        <Contact/>

      </>
  );
}
export default App;