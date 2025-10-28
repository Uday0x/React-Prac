import React, { useState } from 'react'

const App = () => {
  const [color,setColor] = useState("white");
  return (
    <div style={{backgroundColor:color, width:"100vw" ,height:"100vh"} }>
      <h1>Bg Changer Pro</h1>
      <button onClick={()=>setColor("red")} style={{backgroundColor:"red"}}>Red</button>
      <button onClick={()=>setColor("blue")} style={{backgroundColor:"blue"}}>Blue</button>
      <button onClick={()=>setColor("green")} style={{backgroundColor:"green"}}>Green</button>
      <button onClick={()=>setColor("yellow")} style={{backgroundColor:"yellow"}}>Yellow</button>
      <button onClick={()=>setColor("white")} style={{backgroundColor:"white"}}>White</button>
    </div>
  )
}

export default App
