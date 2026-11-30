import React from 'react'

function List1() {
    const car=[{id:1,brand:'FORD'},
        {id:2,brand:'BMW'},
        {id:3,brand:'AUDI'}
    ]
  return (
    <div>
      {car.map(i=><p key={i.id}>{i.brand}</p>)}
    </div>
  )
}

export default List1
