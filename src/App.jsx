import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Portfolio from './components/Portfolio';
import './App.css'

function App() {


  return (
    <>
    <Header/>
    <Navbar/>
    

    <Routes>
      <Route path="/" element={<Portfolio/>}/>
      <Route path="/portfolio" element={<Portfolio/>}/>
      <Route path="/" element={<Home/>}/>
      <Route path="/skills" element={<Skills/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
  
    </>
  );
}

export default App
