import React from 'react'

export const Error = ({ error }) => {
  return (
    <div style={{backgroundColor:'white',
        width:"180px", 
        color:'black', 
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        borderRadius:'5px',
        padding:'5px',}}>
        {error}
    </div>
  )
}
