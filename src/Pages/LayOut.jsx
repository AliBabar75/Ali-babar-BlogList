import React from 'react'
import NavBar from '../Components/NavBar'
import { Outlet } from 'react-router'
import Footer from '../Components/Footer'

function LayOut() {
  return (
    <>
    <NavBar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default LayOut