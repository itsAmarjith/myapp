import React from 'react'
import { useLocation } from 'react-router-dom'

function Login() {
  const location = useLocation();
  const { name = 'Guest', age = '-' } = location.state || {};

  return (
    <div>
      <h1>this is Login page</h1>
      <h2>{name}</h2>
      <h2>{age}</h2>
    </div>
  )
}

export default Login
