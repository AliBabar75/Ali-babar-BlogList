import React from 'react'
import { Link, Outlet } from 'react-router'

function Blog() {
  return (
      <>
      <h2>Please click Bloglist to see details</h2>
      <h2><Link to={'blogList'}  >bloglist</Link></h2>
    <Outlet/>
    </>
  )
}

export default Blog