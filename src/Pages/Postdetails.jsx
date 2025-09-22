import React from 'react'
import { Outlet, useLoaderData, useNavigation } from 'react-router'

function Postdetails() {
    const data  = useLoaderData();
     const navigation = useNavigation();

  if (navigation.state === "loading") {
    return <p>Loading...</p>;
  }
const books= data.docs;
    return (
    <>
    <div><h2>Post details</h2></div>
  
    <div className='card' >
      <div className='ul2' >
{books.slice(0,7).map((book)=>(
  <div  className='li2' key={book.key} >
    <h3>{"Book Name " + book.title}</h3>
    <br />
    {book.cover_i ? (<img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}   width={100}/>): ( <p>No Cover</p>)}
    <h4>Author Name: {book.author_name ? book.author_name.join(", ") : "Unknown Author"}</h4>
    <br />
    <h5>Publish-Year: {book.first_publish_year}</h5>
  </div>
))}


      </div>
    </div>


<Outlet/> 
    </>

  )
}

export default Postdetails