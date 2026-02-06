import React from 'react'
import './style.css'


const Login = () => {


  return (
    
    <div className='main-card'>
        <div className='login'>
        <label htmlFor="Username">Username:</label> <br />
          
        <input type="text" placeholder='Enter your name:' /><br />
        <label htmlFor="">Number:</label>
        <br />
         
        <input type="number"  placeholder='Enter your number:'/> 
        <br />
        <label htmlFor="Email:">Email:</label> <br />
        <input type="Email"  placeholder='Enter ypur email:'/>
        <br />
        <br />
        <button className='style'>Sumit</button>
    </div>

    
    </div>
  )
  }

export default Login