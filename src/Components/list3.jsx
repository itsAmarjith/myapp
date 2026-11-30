import React from 'react'

function list3() {
    const car=[{id:1,brand:'FORD'},
        {id:2,brand:'BMW'},
        {id:3,brand:'BMW'}]

    const filvalue=car.filter(i=>(i.brand==="BMW"))
    console.log(filvalue)    
  return (
    <div>
      {filvalue.map(i=><h1 key={i.id}>{i.id},{i.brand}</h1>)}
    </div>
  )
}

export default list3
