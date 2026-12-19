import React from 'react'
import axios from 'axios'

export default function Card({image,name,price,pid}) {
    const stl ={backgroundColor:' yellow',
        color:'black',height:'350px',width:'350px',
        border:'50px solid white'}
        const handleDelete = async(idd)=>{
          try{
               const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
               console.log(del)
          }catch(error){
            console.log(error)

          }
        }
  return (
    <div style={stl}>
            <img src={image} alt="" style={{height:'300px',width:'300px'}}/>
            <h1>{name}</h1>
            <h4>${price}</h4>
            <button onClick={()=>handleDelete(pid)}>delete</button>
            </div>
  )
}


