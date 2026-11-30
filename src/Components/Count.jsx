import React from 'react'

function Count() {
    let Count=0
    const increment=()=>{
        Count++;
        console.log(`Count:${Count}`)
    }
  return (
    <div>

      <button onClick={increment}>clickme</button>
      <p>Count:{Count}</p>
    </div>
  )
}

export default Count
