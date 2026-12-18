import React from 'react'
import Counter from './Component/Counter'
import { useDispatch } from 'react-redux'
import { reset } from './Slicers/counterSlice'

function App() {

  const dispatch = useDispatch()

  return (
    <div>
      <Counter />
      <h2>App data</h2>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App