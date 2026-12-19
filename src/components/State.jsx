import React from 'react'
import { useState, useEffect } from 'react'



export default function State() {
    // const [state, setState] = useState[initial state]
    const[text,setText] = useState("MongoDB")
    const[num,setNum] =useState(0)
    const [isDark, setIsDark]= useState(false)
    const addnum=()=>{
        setNum(num+1)

    }   
      const divnum=()=>{
        setNum(num-1)

    }   

    useEffect(()=>{
        console.log("this is useEffect")
     } ,[num,isDark] )

  return (
    <div style={{
        backgroundColor: isDark? "black":"white"
    }}>
          <p>{text}</p>
          <button onClick={()=>setText("MERN")}>Click</button>
          <br />
          <button onClick={addnum}>+</button>
          <p>{num}</p>
          <button onClick={divnum} >-</button>
          <button onClick={()=>setIsDark(!isDark)}>toggle</button>
    </div>
  )
}
