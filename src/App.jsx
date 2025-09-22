import {createBrowserRouter, RouterProvider } from 'react-router'
import NotFound from './Pages/NotFound.jsx'
import Home from './Pages/Home.jsx'
import Aboutus from './Pages/Aboutus.jsx'
import './App.css'
import LayOut from './Pages/LayOut.jsx'
import Blog from './Pages/Blog.jsx'
import BlogList from './Pages/BlogList.jsx'
import Postdetails from './Pages/Postdetails.jsx'

function App() {
const router=createBrowserRouter([
{
  path:'/',
  element:<LayOut/>,
  errorElement:<NotFound/>,
children:[
  {
  index:true,
    element:<Home/>,
  },
    {
      path:'/aboutus',
      element:<Aboutus/>
    },
  {
path:'/blog',
element:<Blog/>,
children:[
  {
    path:'bloglist',
    element:<BlogList/>,
    loader:async () => {
      const res = await fetch("https://openlibrary.org/search.json?q=harry+potter")
  if(!res.ok)throw new Error("blog details not found") ;
       return  res.json();
    },
    children:[
  {
path:'postdetails',
element:<Postdetails/>,
loader:async () => {
      const res = await fetch("https://openlibrary.org/search.json?q=harry+potter")
  if(!res.ok)throw new Error("blog details not found") ;
       return  res.json();
    },
},
    ],
  
},
]
  },
  
],
},

  ])
  
  return <RouterProvider router={router} />
}  


export default App
