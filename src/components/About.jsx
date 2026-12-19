import React from 'react'
import { useNavigate } from "react-router-dom"

export default function About() {
   const nav = useNavigate();
  return (
    <div>About
      <button onClick={()=>nav("/Products")}>Product</button>
       <button onClick={()=>nav("/Home")}>Home</button>
       <button onClick={()=>nav("/State")}>State</button>
    </div>
  )
}
