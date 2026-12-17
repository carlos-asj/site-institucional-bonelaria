import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RouterLayout } from './layouts/RouterLayout.jsx'
import Home from './pages/Home.jsx';
import Prods from './pages/Prods.jsx';
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RouterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Prods />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
