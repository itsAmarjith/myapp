import React from 'react'

function list4() {
     const car=[{id:1,brand:'FORD'},
        {id:2,brand:'BMW'},
        {id:3,brand:'BMW'}]
  return (
    <div>
      {car.map(i=>(i.brand==="BMW")?<p>this is BMW</p>:<p>this is not BMW</p>)}
    </div>
  )
}

export default list4
