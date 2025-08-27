import React, { useEffect } from 'react'
import axios from "axios";
import { useState } from 'react';
import { Link } from "react-router-dom";
import ButtonCmp from '../../components/ButtonCmp';
import InputCmp from '../../components/InputCmp';
import Navbar from '../../components/navbar';
import styles from "./index.module.css";
import Footer from '../../components/footer';
let  Home =() => {


let [product , setProduct] = useState([])
let [search , setSearch] = useState("")

useEffect(()=>{
  fatchProductApi()
},[])

let fatchProductApi = async ()=>{


try {
  let responseApi =  await axios.get(`https://fakestoreapi.com/products`)
  console.log(responseApi.data);
  setProduct(responseApi.data)
  
  
} catch (error) {
  console.log(error.message);
  
}



}  





  return (
    <>
<Navbar />
<div
  style={{
    display: "flex",
    flexDirection: "column",       
    alignItems: "center",
    margin: "30px 0",
  }}
>
  <div style={{ textAlign: "center", marginBottom: "40px" }}>
  <h1
    style={{
      color: "#22d3ee",
      fontSize: "32px",
      marginBottom: "15px",
      fontWeight: "700",
      fontFamily: "'Poppins', sans-serif",
    }}
  >
    A & H Store
  </h1>

  <p
    style={{
      color: "#a1a1aa",           
      fontSize: "18px",
      fontFamily: "'Poppins', sans-serif",
      letterSpacing: "0.5px",
      lineHeight: "1.6",
      fontWeight: "500",
      maxWidth: "650px",
      margin: "0 auto",
    }}
  >
    Discover the best products curated just for you, with amazing deals and exclusive offers waiting for you today!
  </p>
</div>



  
  

  </div>

  <input
  type="text"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search products..."
  className={styles.searchInput}
/>





<div className={styles.container}>
      {product.map((item) => {
        if (
          search === "" ||
          item.title.toLowerCase().includes(search.toLowerCase())
        ) {
          return (
            <div className={styles.card} key={item.id}>
            <div className={styles.cardContent}>
              <img src={item.image} alt={item.title} className={styles.productImage} />
              <h1 className={styles.title}>{item.title}</h1>
            </div>
            <Link to={`/product/${item.id}`}>
              <ButtonCmp title="See More"  
              
              style={{
                padding: "10px 20px",
                backgroundColor: "#22d3ee", 
                color: "#0f172a",          
                fontWeight: "600",
                fontSize: "14px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              
              
              />
            </Link>
          </div>
          
          );
        }
        return null;
      })}
    </div>
<Footer />

      
    </>
  )
}

export default Home
