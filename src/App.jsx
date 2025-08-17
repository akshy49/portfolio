import Home from "./components/Home";
import About from "./components/About";
import Skill from "./components/Skill";
import Project from "./components/Project";
import Contact from "./components/Contact";
import {BrowserRouter as Router,Routes, Route } from "react-router-dom";
import LightRays from "./components/LightRays";




function App() {
    return (
    <>

     <Home/>
     <About/>  
    <Skill/>
    <Project/>
    <Contact/>


    {/* <div style={{ width: '100%', height: '900px', position: 'relative'  }}>
  <LightRays
    raysOrigin="top-center"
    raysColor="#00ffff"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
</div> */}




    </>
  
    );
}



export default App
