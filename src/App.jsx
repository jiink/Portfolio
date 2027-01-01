import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/darkastro.png'
import { Link, BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import Esp32DeskLedBoard from './pages/Esp32DeskLedBoard';
import Incrediplotter from './pages/Incrediplotter';
import Crankentimer from './pages/CrankenTimer';
import LedStripTemperatureController from './pages/LedStripTemperatureController';

function App() {
  return (
    <>
      <Router basename="/Portfolio">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/crankentimer" element={<Crankentimer />} />
          <Route path="/projects/esp32-desk-led-board" element={<Esp32DeskLedBoard />} />
          <Route path="/projects/incrediplotter" element={<Incrediplotter />} />
          <Route path="/projects/led-strip-temperature-controller" element={<LedStripTemperatureController />} />
        </Routes>
      </Router>
    </>
  )
}

export default App