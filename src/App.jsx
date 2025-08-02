import { Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div className="bg-gray-900 text-white font-sans min-h-screen">
      <h1>Hello fom App.jsx</h1>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
