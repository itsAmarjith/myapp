import React from 'react'

function Screen(props) {
  if(props.isLoggedIn){
    return <p>welcome to user</p>
  }
  else{
    return <p>please Log in</p>
  }
}

export default Screen
