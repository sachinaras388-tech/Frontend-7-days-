import React from 'react'
import { useState } from 'react'

const App = () => {
const[variable,setVeriable]= useState(10)
  return (
    <div>
        <h1>{variable}</h1>
        <button onClick={()=>setVeriable(variable+1)}>Increse</button>
        <button onClick={()=>setVeriable(variable-1)}>Decrese</button>
        <button onClick={()=>setVeriable(0)}>Reset</button>
    </div>
  )
}

export default App