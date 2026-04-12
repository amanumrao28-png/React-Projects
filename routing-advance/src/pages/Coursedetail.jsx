import React from 'react'
import { useParams } from 'react-router-dom'
const Coursedetail = () => {
  const params = useParams()
  return (
    <div> {params.courseId} Coursedetail</div>
  )
}

export default Coursedetail