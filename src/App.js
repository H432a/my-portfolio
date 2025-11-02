import React, { useState } from "react";
import Navbar from "./components/Navbar";
import DarkModeToggle from "./components/DarkModeToggle";
import About from "./sections/About";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Achievements from "./sections/Achievements";
import Highlights from "./sections/Highlights";
import Contact from "./sections/Contact";  // new
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      <Navbar />
      <DarkModeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Highlights />
        <Contact />   
      </main>
    </div>
  );
}

export default App;


