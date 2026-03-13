import React,{useContext} from "react";
import {useParams} from "react-router-dom";
import products from "../data/products";
import {CartContext} from "../context/CartContext";

const ProductDetail=()=>{

const {id}=useParams()
const {addToCart}=useContext(CartContext)

const product=products.find(p=>p.id==id)

return(

<div style={{padding:"40px",textAlign:"center"}}>

<img src={product.image} width="300"/>

<h2>{product.name}</h2>

<p>${product.price}</p>

<button onClick={()=>addToCart(product)}>
Add to Cart
</button>

</div>

)

}

export default ProductDetail