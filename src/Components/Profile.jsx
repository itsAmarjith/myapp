import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Profile() {
  const location = useLocation()
  const navigate = useNavigate()
  const currentUrl = `${location.pathname}${location.search}${location.hash}`

  return (
    <div>
      <h1>Profile</h1>
      <p>Current URL: {currentUrl}</p>
      <button onClick={() => navigate('/')}>Go to Home</button>
    </div>
  )
}

export default Profile
