import React from 'react'
import { useParams } from 'react-router-dom'

export const VerifiedUser = () => {
    const {code} = useParams()
    console.log(code)
  return (
    <div>VerifiedUser</div>
  )
}
