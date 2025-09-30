import React from 'react'

function MarksList({scores}) {
  return (
    <div>
      {scores.map((score,index)=><p key={index}>Score: {score}</p>)}
    </div>
  )
}

export default MarksList
