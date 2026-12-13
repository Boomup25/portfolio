import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Engineering from "./components/sections/Engineering";
import Services from "./components/sections/Services";
import Skills from "./components/sections/Skills";
import Approach from "./components/sections/Approach";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Engineering />
        <Services />
        <Skills />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
