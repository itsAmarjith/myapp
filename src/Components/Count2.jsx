import React, { useEffect, useState } from 'react'

function Count2() {
    const[count,setCount]=useState(0)
    const increment=()=>{
        setCount(count+1)
        
    }
        

        useEffect(()=>{
            const a=10
            const b=20
            const sum=a+b
            console.log(sum)
        },[])
    

  return (
    <div>
      <button onClick={increment}>
        click me
      </button>
      <p>count:{count}</p>
    </div>
  )
}

export default Count2
