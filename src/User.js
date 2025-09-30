import React from 'react'
import {useParams}from 'react-router-dom';

function User() {
    const {id}=useParams();
  return (
    <div>
        <h1>User page</h1>
        <p>user: {id}</p>
      
    </div>
  )
}

export default User
