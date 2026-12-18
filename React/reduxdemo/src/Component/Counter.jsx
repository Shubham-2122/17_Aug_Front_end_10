import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../Slicers/counterSlice'

function Counter() {

    const {value} = useSelector((state)=> state.count)
    console.log(value)

    // / function access
    const dispatch = useDispatch()

  return (
    <div>
        <h1>Hello Counter data</h1>

        <h1>Count : {value}</h1>
        <button onClick={()=>dispatch(increment())}>Increment</button>
         <button onClick={()=>dispatch(decrement())}>decrement</button>
    </div>
  )
}

export default Counter