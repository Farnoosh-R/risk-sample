import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Diagram from './pages/Diagram/Diagram'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/diagram' element={<Diagram />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
