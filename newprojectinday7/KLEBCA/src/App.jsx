



















import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Offers from './components/Offers'
import Top from './components/Top'
import Middile from './components/Middile'
import Login from './components/Login'
import Restorent from './components/restorent'
import Footer from './components/Footer'
import Pizza from './components/Pizza';
import Burger from './components/Burger'
import Free from './components/Free';

const App = () => {
  return (
    <BrowserRouter>

    
      <Top />


      <Routes>
        <Route path="/" element={<Middile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/restaurant" element={<Restorent />} />
        <Route path='/offers'  element={<Offers/>} />
        <Route path='/Pizza'  element={<Pizza/>} />
        <Route path='/Burger'  element={<Burger/>} />
         <Route path='/Free'  element={<Free/>} />
      </Routes>
    
     
     
      <Footer />
      

    </BrowserRouter>
   
  )
}

export default App
