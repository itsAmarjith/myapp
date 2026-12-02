import React from 'react'
import {useNavigate} from 'react-router-dom'
function Home() {
    const navigate=useNavigate();
    function handleclick(){
        navigate('/login',{
            state:{
                name:"amarjith",
                age:23
            }
        })
    }
  return (
    <div>
      <h1>this is Home page</h1>
      <button onClick={handleclick}>Go to Login </button>
    </div>
  )
}

export default Home
