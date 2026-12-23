import React from 'react'
import Home from './Compoenent/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddUser from './Compoenent/AddUser'
import Header from './Coman/Header'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/add' element={<AddUser />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App