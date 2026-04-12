import React from 'react'
import { useNavigate } from 'react-router-dom'
const navbar2 = () => {
  const navigate = useNavigate()
  return (
    <div>
      <button onClick={()=>{
        navigate('/')
      }}>Return to Home Page</button>
      <button onClick={()=>{
        navigate(1)
      }}>Next</button>
      <button onClick={()=>{
        navigate(-1)
      }}>Previous</button>
    </div>
  )
}

export default navbar2