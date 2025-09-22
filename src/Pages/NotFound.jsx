import React from 'react'
import { useNavigate } from 'react-router';

function NotFound() {
 const navigate = useNavigate();

  const back = () => {
    navigate(-1); // ek step peeche le jayega
  };
  
  return (
   <>
    <div>NotFound</div>
   <button onClick={back} >back</button>
   </>
  )
}

export default NotFound