import React from 'react'
import { Table,TableContainer,TableHead,TableRow,TableCell,TableBody } from '@mui/material'


const Tabel = () => {
  var mca=[
    {name:"anagha",place:"thrissur",rn:1},
    {name:"salman",place:"aluva",rn:2},
      { name:"anjana",place:"thrissur",rn:3},
  ]
  return (
    <div style={{marginTop:'50px'}}>
       <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>name </TableCell>
            <TableCell>place</TableCell>
            <TableCell>rn</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {mca.map((val,i)=>{
            return(<TableRow>
              <TableCell>{val.name}</TableCell>
              <TableCell>{val.place}</TableCell>
              <TableCell>{val.rn}</TableCell>
              </TableRow>
            )})}
       
             
        
    </TableBody>
    
    </Table>
 
    </TableContainer>
    </div>
  )
}

export default Tabel
