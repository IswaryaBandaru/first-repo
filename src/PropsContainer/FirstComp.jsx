import React from 'react'

const FirstComp = (props) => {

    const{name, age, marks, city}=props.user;
  return (
    <div>
      <div>{name}</div>
      <div>{age}</div>
      <div>{marks}</div>
      <div>{city}</div>
    </div>
  )
}

export default FirstComp
