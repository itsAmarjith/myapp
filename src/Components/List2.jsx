import React from 'react'

function List2() {
 const car=[{id:1,brand:'FORD'},
        {id:2,brand:'BMW'},
        {id:3,brand:'AUDI'}
    ]
  return (
    <div>
        <ol>
      {car.map(i=><li key={i.id}>{i.id},{i.brand}</li>)}
      </ol>
    </div>
  )
}

export default List2
