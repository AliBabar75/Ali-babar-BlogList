import React from 'react'
import { Outlet } from 'react-router'

function Home() {
  return (
    <>
    <h2>Home</h2>
    <Outlet/>
    </>
  )
}

export default Home