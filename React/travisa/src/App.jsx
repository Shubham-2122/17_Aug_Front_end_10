import React from 'react'
import Home from './wesbite/Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './wesbite/Pages/About'
import Services from './wesbite/Pages/Services'
import Testi from './wesbite/Pages/Testi'
import Trainning from './wesbite/Pages/Trainning'
import Feacture from './wesbite/Pages/Feacture'
import Countries from './wesbite/Pages/Countries'
import Contact from './wesbite/Pages/Contact'
import NotFound from './wesbite/Pages/NotFound'
import Dashbord from './admin/Apages/Dashbord'
import ServicesManage from './admin/Apages/ServicesManage'
import ServicesAdd from './admin/Apages/ServicesAdd'
import { Slide, ToastContainer } from 'react-toastify'
import CountryManage from './admin/Apages/CountryManage'
import Alogin from './admin/Apages/Alogin'
import Login from './wesbite/Pages/Login'
import Register from './wesbite/Pages/Register'
import Profile from './wesbite/Pages/Profile'

function App() {
  return (
    <BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/service' element={<Services />} />
        <Route path='/testi' element={<Testi />} />
        <Route path='/training' element={<Trainning />} />
        <Route path='/feacture' element={<Feacture />} />
        <Route path='/countries' element={<Countries />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/newuser' element={<Register />} />
        <Route path='*' element={<NotFound />} />
        <Route path='/edituser' element={<Profile />} />


        {/* Admin route */}
        <Route path='/dash' element={<Dashbord />} />
        <Route path='/servicemange' element={<ServicesManage />} />
        <Route path='/serviceadd' element={<ServicesAdd />} />
        <Route path='/courtymange' element={<CountryManage />} />
        <Route path='/alogin' element={<Alogin />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App