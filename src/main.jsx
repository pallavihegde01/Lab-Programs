import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Home from './components/home.jsx'
import Calci from './components/calci.jsx'
import Zero from './components/Zero.jsx'
import One from './components/one.jsx'
import Two from './components/two.jsx'
import Three from './components/Three.jsx'
import Four from './components/Four.jsx'
import Five from './components/Five.jsx'
import Six from './components/Six.jsx'
import Seven from './components/Seven.jsx'
import Eight from './components/Eight.jsx'
import Nine from './components/Nine.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="calci" element={<Calci />} />
          <Route path="calci/0" element={<Zero />} />
          <Route path="calci/1" element={<One />} />
          <Route path="calci/2" element={<Two />} />
          <Route path="calci/3" element={<Three />} />
          <Route path="calci/4" element={<Four />} />
          <Route path="calci/5" element={<Five />} />
          <Route path="calci/6" element={<Six />} />
          <Route path="calci/7" element={<Seven />} />
          <Route path="calci/8" element={<Eight />} />
          <Route path="calci/9" element={<Nine />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
