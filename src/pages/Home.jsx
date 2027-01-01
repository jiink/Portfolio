import React from 'react';
import { Link } from "react-router-dom";
import viteLogo from '../assets/darkastro.png'; // Adjust the path if necessary
import led_board_thumb from "../assets/led-board-thumb.jpg";
import incrediplotter_thumb from "../assets/incrediplotter-thumb.jpg";
import disposable_furnaces_thumb from "../assets/disposable-furnaces-thumb.jpg";
import crankentimer_thumb from "../assets/crankentimer-thumb.jpg";
import incredicalc_thumb from "../assets/incredicalc-thumb.jpg";
import led_strip_thumb from "../assets/led-strip-temperature-thumb.jpg";
function Home() {
  return (
    <>
      <div>
        <img src={viteLogo} className="logo" alt="Avatar" />
      </div>
      <h1>Jacob C's Portfolio</h1>
      <p>
        I'm Jacob C. Sometimes I go by <a href="https://www.merriam-webster.com/dictionary/jink" target="_blank" rel="noopener noreferrer">jiink</a> online.
        Here's some stuff I made.
      </p>
      <div className="project-card" onClick={() => window.location.href = 'https://jiink.github.io/incredicalculator'}>
        <h3 className='project-card-title'>Incredicalculator</h3>
        <p className="project-card-subtitle">An open-source programmer calculator you can build, script, or run anywhere</p>
        <img className='thumbnail' src={incredicalc_thumb} />
      </div>
      <Link to="/projects/crankentimer">
        <div className="project-card">
          <h3 className="project-card-title">Crankentimer</h3>
          <p className="project-card-subtitle">That hand-powered timer that I hate</p>
          <img className='thumbnail' src={crankentimer_thumb} />
        </div>
      </Link>
      <Link to="/projects/esp32-desk-led-board">
        <div className="project-card">
          <h3 className="project-card-title">ESP32 Desk LED Board</h3>
          <p className="project-card-subtitle">interactable display of time, weather, and art</p>
          <img className='thumbnail' src={led_board_thumb} />
        </div>
      </Link>
      <Link to="/projects/incrediplotter">
        <div className="project-card">
          <h3 className='project-card-title'>The Incrediplotter</h3>
          <p className="project-card-subtitle">it can draw anything you tell it to</p>
          <img className='thumbnail' src={incrediplotter_thumb} />
        </div>
      </Link>
      <Link to="/projects/led-strip-temperature-controller">
        <div className="project-card">
          <h3 className="project-card-title">LED Strip Temperature Controller</h3>
          <p className="project-card-subtitle">a slider for the color temperature of a closet light</p>
          <img className='thumbnail' src={led_strip_thumb} />
        </div>
      </Link>
      <div className="project-card" onClick={() => window.location.href = 'https://modrinth.com/mod/disposable-furnaces'}>
        <h3 className='project-card-title'>Disposable Furnaces</h3>
        <p className="project-card-subtitle">Minecraft mod; quick smelting for the hurried traveler</p>
        <img className='thumbnail' src={disposable_furnaces_thumb} />
      </div>

      <p className="read-the-docs">
        Find this site's source on <a href="https://github.com/jiink/Portfolio" target="_blank" rel="noopener noreferrer">GitHub</a>.
      </p>
    </>
  );
}

export default Home;