import React,{useContext} from "react";
import {Link} from "react-router-dom";
import {CartContext} from "../context/CartContext";

const Navbar=()=>{

const {cart}=useContext(CartContext)

const nav={display:"flex",justifyContent:"space-between",padding:"15px 40px",background:"#111",color:"white"}
const menu={display:"flex",gap:"20px",listStyle:"none"}
const link={color:"white",textDecoration:"none"}

return(
<nav style={nav}>
<h2>ProStore</h2>

<ul style={menu}>
<li><Link style={link} to="/">Home</Link></li>
<li><Link style={link} to="/products">Products</Link></li>
<li><Link style={link} to="/cart">Cart ({cart.length})</Link></li>
</ul>

</nav>
)

}

export default Navbar