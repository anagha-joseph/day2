import { LineAxisOutlined } from '@mui/icons-material';
import { Typography } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Apidata = () => {
    var [users,setUsers]=useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((chakka)=>{
            console.log(chakka)
            setUsers(res.data)
        })
        .catch((manga)=>{
            console.log(manga)
            setUsers(res.data)
        })
    },[])
  return (
    <div>
     <Typography variant='h1'>hello</Typography> 
    </div>
  )
}

export default Apidata
