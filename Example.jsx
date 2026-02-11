import React,{useState} from 'react'
import { Box, Button,Stack,Typography } from '@mui/material'
const Example = () => {
    var[val,setval]=useState()
  return (
    <div>
        <Box
        display="flex"
        flexdirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh">
      <Typography variant='h3'>welcome</Typography>
      <Stack direction="row"spacing={2}>
      
      <Button variant='contained' color='secondary'onClick={()=>{setVal("Home")}}>home</Button>  
      <Button variant='contained' color='error'onClick={()=>{setVal("Habout")}}>about</Button>   
      <Button variant='contained' color='success'onClick={()=>{setVal("contact")}}>contact</Button>    
      </Stack>
      </Box>
    </div>
  )
}

export default Example
