import { Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'


const StateBasics = () =>{
    var name="anagha"
    var car="ciaz"
    var[myCar,setMyCar]=useState("ciaz")  
    var[input,setInput]=useState();
    var[out,setOut]=useState();
    const changeName=()=>{
    
        setMyCar("benz")
    }
        const inputval=(e)=>{
            console.log(e.target.value);
            setInput(e.target.value)
        };
        const addName=()=>{
            setOut(input);

        };
    return (
    
      <div style={{marginTop:"2%",marginLeft:"40%"}}>
        <Typography variant='h3'>welcome{myCar}</Typography>
<Button variant='contained' onClick={changeName}>change</Button>   
<Button variant='contained' onClick={()=>{setMyCar("aura")}}>switch</Button>
<Typography variant='h3'>hello{out}</Typography>   
<TextField variant="outlined"label="input your name"onChange={inputval}/> 
<br />
<Button variant='contained'onClick={addName} >add</Button>   </div>
  )
}

export default StateBasics
