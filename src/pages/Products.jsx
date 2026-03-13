import React,{useState} from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Products=()=>{

const [search,setSearch]=useState("")

const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"20px",padding:"40px"}

const filtered=products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))

return(

<div>

<div style={{textAlign:"center",marginTop:"20px"}}>

<input
placeholder="Search products..."
value={search}
onChange={e=>setSearch(e.target.value)}
style={{padding:"10px",width:"250px"}}
/>

</div>

<div style={grid}>

{filtered.map(p=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>

)

}

export default Products