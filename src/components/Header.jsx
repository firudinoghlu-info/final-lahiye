import React from 'react'
import {Link} from 'react-router-dom';
function Header() {
  return (
    <div>
      <nav style={{display:"flex",justifyContent:"center",justifyContent:"space-between", backgroundColor:"black",padding:"15px 30px",justifyItems:"center"}}>
        <h1 style={{color:"white"}}>My portfolio</h1>
        <ul style={{display:"flex",gap:"40px",fontSize:"20px"}}>  
            <Link to="/" style={{color:"white",textDecoration:"none"}}>Ana bölmə</Link>
            <Link to="/skills" style={{color:"white",textDecoration:"none"}}>Haqqımda və bacarıqlar</Link>
            <Link to="/projects" style={{color:"white",textDecoration:"none"}}>Lahiyələr</Link>
            <Link to="/contact" style={{color:"white",textDecoration:"none"}}>Əlaqələr</Link>
        </ul>
      
      </nav>
    </div>
  );
}

export default Header
