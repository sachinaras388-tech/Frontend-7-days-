import React from 'react'
import { useState } from 'react'

const condition = () => {
    const[state,setState]= useState(false)
  return (
    <div>
        <button onClick={()=>setState(!state)}>chenge state</button>
        <h1>{state}</h1>
    </div>
  )
}



export default condition