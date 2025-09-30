import React from 'react'
import ComponentD from './ComponentD'
import { useContext } from 'react'
import { myUser } from './ComponentA'

function ComponentC() {
    const user=useContext(myUser);
  return (
    <div className='box'>
        <h3> Component C</h3>
        <ComponentD/>
        <p>{`Bye ${user}`}</p>
      
    </div>
  )
}

export default ComponentC
