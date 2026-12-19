import React from 'react'
import { useNavigate } from "react-router-dom"

export default function Home() {
  const nav = useNavigate();
  return (
    <div> Welcome to my Code
      <button onClick={()=>nav("/About")}>About</button>
      <button onClick={()=>nav("/Products")}>Product</button>
      <button onClick={()=>nav("/state")}>State</button>
      <button onClick={()=>nav("/form")}>Form</button>

    </div>
  )
}
