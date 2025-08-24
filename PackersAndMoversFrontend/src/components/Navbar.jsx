import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <div className="navbar">
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div style={{width:46,height:46, borderRadius:10, background:'linear-gradient(135deg,#6C5CE7,#00B894)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>PM</div>
        <div style={{fontWeight:800}}>PACKERS AND MOVERS</div>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/queries">Queries</Link>
      </div>
    </div>
  )
}
