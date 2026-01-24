import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import "./Components/style.css";
import Home from "./Components/Home";
import Projects from "./Components/Projects";
import About from "./Components/About";
import Skills from "./Components/Skils";
import Contact from "./Components/Contact";



function App() {
  return (
    <>
      <Navbar />
      <Home></Home>
      <Skills></Skills>
      <Projects></Projects>
       <About></About>
      <Contact></Contact>
  
     
    </>
  );
}

export default App;
