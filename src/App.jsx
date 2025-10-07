import React from 'react'
import { BrowserRouter , Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Components/Login'
import Home from './Pages/Home'
import Chatroom from './Pages/Chatroom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path="/chat/:contactId" element={<Chatroom />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
