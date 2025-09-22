import React from 'react'
import { Link, Outlet, useLoaderData } from 'react-router'


function BlogList() {
  const data  = useLoaderData();
const books= data.docs;
    return (
    <>
    <h2>Post</h2>
  
    <div>
      <ul>
{books.slice(0,7).map((book)=>(
  <li key={book.key} >
    <Link to={'postdetails'}>{book.title}</Link>
    
    
  </li>
))}


      </ul>
    </div>


<Outlet/> 
    </>

  )
}

export default BlogList