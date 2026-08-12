import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { NavBar } from './components/NavBar'
import { Routes, Route } from 'react-router-dom'
import { AddEvent } from './pages/AddEvent'
import { UpdateEvent } from './pages/UpdateEvent'

function App() {

  return (
    <>
      
      <NavBar />

      <Routes>
        <Route path='/add-event' element={<AddEvent />}></Route>
        <Route path='/update-event' element={<UpdateEvent />}></Route>
      </Routes>
    </>
  )
}

export default App
