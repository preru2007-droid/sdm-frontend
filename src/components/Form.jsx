import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data,setData]=useState({
        pname:'',
        pprice:'',
        pimage:''
    })
      const [products,setProducts]= useState([])
    const handleChange= (e)=>{
         setData({...data,[e.target.name]:e.target.value})
    }
    const handleSubmit=async()=>{
       try{
           const res = await axios.post("http://localhost:5000/api/add",data)
           console.log(res)
          alert("Data added")
       }catch(error){
        console.log(error)
        alert(error)

       }
    }

    const fetchData = async()=>{
          try{
            const dt=await axios.get("http://localhost:5000/api/ret")
            setProducts(dt.data.data)
            console.log(dt)
          }catch(error){
               console.log(error)
          }
    }
    useEffect(()=>fetchData,[products])
      
    
  return (
   <div>
        
             <label >Name:</label>
             <input type="text" placeholder='product name' name='pname' 
             onChange={handleChange} value={data.pname}/>
             <br/>
             <label >Price:</label>
             <input type="number" placeholder='product price' name='pprice'
             onChange={handleChange} value={data.pprice}/>
             <br/>
             <label >Image:</label>
             <input type="text" placeholder='product image' name='pimage'
             onChange={handleChange} value={data.pimage} />
             <br/>
             <button onClick={handleSubmit}>Submit</button>
             <br />

   <div style={{display:'flex', gap:"15px",alignItems:"center",justifyContent:"center"}}>
    {products.map((prod,idx)=>(
 <Card key={idx} image={prod.pimage} name={prod.pname} price={prod.pprice} pid={prod._id}/>
    ))}
    </div>     
    </div>
  )
}

