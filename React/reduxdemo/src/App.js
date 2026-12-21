import React from 'react'
import Counter from './Component/Counter'
import TodoDemo from './Component/TodoDemo'
import TodoAdd from './Component/TodoAdd'
// import { useDispatch } from 'react-redux'
// import { reset } from './Slicers/counterSlice'

function App() {

  // const dispatch = useDispatch()

  return (
    <div>
      {/* <Counter /> */}
      {/* <h2>App data</h2> */}
      {/* <button onClick={() => dispatch(reset())}>Reset</button> */}

      <TodoAdd />
      <TodoDemo />
    </div>
  )
}

export default App