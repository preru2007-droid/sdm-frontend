import React from 'react'
import Card from './Card'
import Picture from '../assets/image.png'
import { useNavigate } from "react-router-dom"

export default function Product(image,name,price) {
   const nav = useNavigate();
  return (
    
    <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
     <Card image={Picture} name={"Screenshot"} price={"450"}/>
     <Card image={Picture} name={"Screenshot"} price={"450"}/>
     <Card image={Picture} name={"Screenshot"} price={"450"}/>
     <Card image={Picture} name={"Screenshot"} price={"450"}/>
     <button onClick={()=>nav("/About")}>About</button>
     </div>

  )
}
