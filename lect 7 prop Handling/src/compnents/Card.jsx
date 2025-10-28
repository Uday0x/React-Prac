import React from 'react'

const Card = (props) => {

    console.log(props);
  return (
    <div>
      HeLLo world from Card component

      <button>{props.value}</button>
      <p>NAME:{props.name}</p>
    </div>
  )
}

export default Card
