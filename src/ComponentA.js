import React, { useState } from 'react'
import ComponentB from './ComponentB'
import { createContext } from 'react';

export const myUser=createContext();
function ComponentA() {
    const [user, ]=useState("Teks Academy");
  return (
    <div  className='box'>
        <h3> Component A</h3>
        <p>{`Hello ${user}`}</p>
        
        <myUser.Provider value={user}>
            <ComponentB  user={user}/>
        </myUser.Provider>
      
    </div>
  )
}

export default ComponentA
