import React, { useEffect, useState } from 'react'
import axios from 'axios'
import User from './User'



export default function Home() {
  const[productData,setProductData]=useState([]);

  const fetchDAta=()=>{
    axios.get("https://api.freeapi.app/api/v1/public/randomproducts").then((res)=>{ 
      setProductData(res.data.data.data); 
      console.log(res.data.data.data);
    })
  }
  const product={
    name:"Richard Mille",
    price: "10 million",
    Description:"real rm watch matalic body"
  }
 
  return (
      
    <div>
      <button onClick={fetchDAta}>see</button>
      <h3>Home</h3>
      <table>
          <tr>
            <th>Title</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Rating</th>
          </tr>
          {productData?.map((p)=>(
            <tr>
            <td>{p.title}</td>
            <td>{p.brand}</td>
            <td>{p.price}</td>
            <td>{p.rating}</td>
          </tr>

          ))}
  
        </table>
        <User/>
       
    </div>
  )
  } 
