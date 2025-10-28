import React from 'react'
import Card from './compnents/Card'
const App = () => {

  let arr=["uday","lakshan","kiran","velluri","ketan","happy"]


  return (
    <div>
      {
        arr.map((e,i)=>(
          <Card
            key={i}
            name={e}
            value={`click me ${e}`}
            />
        ))
      }
    </div>
  )
}

export default App
