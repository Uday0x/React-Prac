import React, { useState } from 'react'

const App = () => {

  const [count,setCount] = useState(0);


  function addValue(){
    setCount(count+1)


    //else it can be done like this as well

    setCount(prec => prec+1)
    setCount(prec => prec+1)
    setCount(prec => prec+1)
    setCount(prec => prec+1)
  }
  return (
    <div>
      {count}
      <h1>{count}</h1>
      <button
      onClick={addValue}
      ></button>
    </div>
  )
}

export default App
