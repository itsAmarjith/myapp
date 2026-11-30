import React from 'react'

function Screen1(props) {
  return (
    <div>
      {props.isLoggedIn && <p>Welcome user</p>}
      {!props.isLoggedIn && <p>please Log In</p>}
    </div>
  )
}

export default Screen1
