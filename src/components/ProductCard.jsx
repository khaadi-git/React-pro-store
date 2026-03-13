import React,{useContext} from "react";
import {Link} from "react-router-dom";
import {CartContext} from "../context/CartContext";

const ProductCard = ({product}) => {

const {addToCart} = useContext(CartContext)

const card={
background:"white",
padding:"20px",
borderRadius:"10px",
textAlign:"center",
boxShadow:"0 3px 10px rgba(0,0,0,0.1)",
display:"flex",
flexDirection:"column",
justifyContent:"space-between",
height:"350px"
}

const img={
width:"200px",
height:"150px",
objectFit:"cover",
margin:"auto"
}

const button={
background:"#007bff",
color:"white",
border:"none",
padding:"10px",
cursor:"pointer",
marginTop:"10px"
}

return(

<div style={card}>

<Link to={"/product/"+product.id}>
<img src={product.image} style={img}/>
</Link>

<h3>{product.name}</h3>

<p>${product.price}</p>

<button style={button} onClick={()=>addToCart(product)}>
Add to Cart
</button>

</div>

)
}

export default ProductCard