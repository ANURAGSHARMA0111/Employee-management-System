import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from '../components/register/Register'
//import { AddEmp } from '../components/addEmp/AddEmp'
import Hero from '../components/Hero/Hero'
import  About  from '../components/about/About'
import  Login  from '../components/login/Login'
//import Register from '../components/register/Register'
//import  UpdateEmp  from 'firebase/database'
import UpdateEmp from '../components/updateEmp/UpdateEmp'
import  AddEmp  from '../components/addEmp/AddEmp'

export default function RoutePath() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Hero />}/>
        <Route path='/about-us' element={<About />}/>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />}/>
        <Route path='/addEmp' element={<AddEmp />}/>
        <Route path='/update/:id' element={<UpdateEmp />} />
        {/* <Route path='/navbar' element={<Navbar />} /> */}
      </Routes>
    </div>
  )
}
