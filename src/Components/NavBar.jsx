import React from 'react'
import { NavLink } from 'react-router'

function NavBar() {
  return (
    <>
    <nav>

        <NavLink to={'/'} >Home</NavLink>
        <NavLink to={'/blog'} >Blog</NavLink>
        <NavLink to={'/aboutus'} >About US</NavLink>


    </nav>

    </>
  )
}

export default NavBar