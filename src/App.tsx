import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Project from './components/project'
import Contact from './components/contact'
import Footer from './components/Footer'


function App() {
  return (
    <>
      <div className='min-h-screen'>
        <Header></Header>
        <Hero></Hero>
        <Skills></Skills>
        <Experience></Experience>
        <Project></Project>
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
