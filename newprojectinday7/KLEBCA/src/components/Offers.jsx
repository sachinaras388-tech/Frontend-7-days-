import React from 'react'
import './style.css'
import { Link } from 'react-router-dom'

const Offers = () => {
  return (
    <div>
        <div id="offers" class="page">
  <h2>Live Offers 🔥</h2>
  <div class="offer">50% OFF on Pizza 🍕
    <Link to="/Pizza" style={{color:"#fff" ,fontSize:"1.5rem"}} className='link'>Pizza</Link>
     </div>
  <div class="offer">Buy 1 Get 1 Burger 🍔
     <Link to="/Burger" style={{color:"#fff" ,fontSize:"1.5rem"}} className='link'>Burger</Link>
  </div>
  <div class="offer">Free Delivery 🚴
     <Link to="/Free" style={{color:"#fff" ,fontSize:"1.5rem"}} className='link'>Free delivary</Link>
  </div>
</div>

    </div>
  )
  
}


export default Offers