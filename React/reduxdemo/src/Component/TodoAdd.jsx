import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addtodo } from '../Slicers/todosSlice'

function TodoAdd() {

    const [name,setname] = useState("")

    const dispatch = useDispatch()

    const getsubmit=(e)=>{
        e.preventDefault()
        dispatch(addtodo(name))
        setname("")
    }


  return (
    <div>
        <h1>ToDo List Data Add</h1>
        <form action="" onSubmit={getsubmit}>
            <input value={name} onChange={(e)=>setname(e.target.value)} type="text" placeholder='Enter your name' />
            <input type="submit" value="add" />
        </form>
    </div>
  )
}

export default TodoAdd