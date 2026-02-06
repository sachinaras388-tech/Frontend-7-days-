





import React from 'react'
import { Link, Links } from "react-router-dom";
import './top.css'

const Top = () => {
  return (
    <div className="main-head">
      <h1 style={{fontSize:"3rem"}}>Tomoto</h1>

      <nav className="tomoto">
        <Link to="/" style={{color:"#fff" ,fontSize:"1.5rem"}} className='link'>Home</Link>
        <Link to="/restaurant"  style={{color:"#fff" ,fontSize:"1.5rem"}} className='link2'>Restaurant</Link>
        <Link to="/login"  style={{color:"#fff",fontSize:"1.5rem"}} className='link3'>Login</Link>
       <Link to="/Offers" style={{color:"#fff",fontSize:"1.5rem"}} className='link4'>Offers</Link>
      </nav>
    </div>
  )
}

export default Top
