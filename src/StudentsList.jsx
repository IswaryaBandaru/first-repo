import React from 'react'

function StudentsList({names}) {
  return (
    <div>
      {names.map((name,index)=><p key={index}>name :{name}</p>)}
    </div>
  )
}

export default StudentsList
