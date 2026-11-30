import React, { useState } from 'react'

function Count1() {
    const [Count, setCount] = useState(0)

    const increment=() => {
        setCount(Count + 1)
        console.log(`Count:${Count}`)
    }
  return (
    <div>
       <div>

      <button onClick={increment}>clickme</button>
      <p>count:{Count}</p>
    </div>
    </div>
  )
}

export default Count1
