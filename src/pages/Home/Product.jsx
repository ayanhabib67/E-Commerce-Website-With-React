import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import Swal from "sweetalert2";
import ButtonCmp from '../../components/ButtonCmp';
import Navbar from '../../components/navbar';
import styles from "./ProductDetails.module.css";
import Footer from '../../components/footer';

function Product() {

let params = useParams()
let [singleProduct ,setSingleProduct] = useState({})

let [quentity,setQuentity] = useState(0)


useEffect(()=>{
    fatchSingleProduct()
},[])


let fatchSingleProduct = async()=>{

try {
    
let singleProductResponce = await axios.get(`https://fakestoreapi.com/products/${params.id}`)
setSingleProduct(singleProductResponce.data)
console.log(singleProductResponce.data);



} catch (error) {
    console.log(error.message);
    Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK"
      });
}

}



return (
  <>
    <Navbar />

    <div className={styles.productDetails}>
    
      <div className={styles.imageBox}>
        <img
          src={singleProduct.image}
          alt={singleProduct.title}
          className={styles.productImg}
        />
      </div>

  
      <div className={styles.infoBox}>
        <h1 className={styles.title}>{singleProduct.title}</h1>
        <p className={styles.description}>{singleProduct.description}</p>
        <p className={styles.rating}>
  Rating: ⭐ {singleProduct.rating?.rate || "No Rating"}
</p>

        <h2 className={styles.price}>${singleProduct.price}</h2>

  
        <div className={styles.quantity}>
        <ButtonCmp
  title="-"
  onClick={() => setQuentity(quentity > 0 ? quentity - 1 : 0)}
  style={{
    padding: "10px 18px",
    fontSize: "clamp(16px, 2vw, 22px)", 
    borderRadius: "8px",
    backgroundColor: "#ef4444", 
    color: "#fff",
    border: "none",
    cursor: "pointer",
    margin: "5px",
    minWidth: "40px", 
    maxWidth: "60px", 
  }}
/>

<h3 className={styles.quantity}>
  Quantity: <strong>{quentity}</strong>
</h3>
          <ButtonCmp
  title="+"
  onClick={() => setQuentity(quentity + 1)}
  style={{
    padding: "10px 18px",
    fontSize: "clamp(16px, 2vw, 22px)", 
    borderRadius: "8px",
    backgroundColor: "#22c55e", 
    color: "#fff",
    border: "none",
    cursor: "pointer",
    margin: "5px",
    minWidth: "40px",
    maxWidth: "60px", 
  }}
/>

        </div>

    
       

<p className={styles.total}>
  Total: <strong>${quentity * (singleProduct.price || 0)}</strong>
</p>


       
        <Link to="/">
  <ButtonCmp
    title="Back to Home"
    style={{
      marginTop: "20px",
      padding: "12px 24px",
      backgroundColor: "#22d3ee",
      color: "#0f172a",
      fontSize: "clamp(14px, 2vw, 18px)", 
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      width: "clamp(150px, 40%, 250px)", 
      textAlign: "center",
    }}
  />
</Link>

      </div>
    </div>

    <Footer />
  </>
);
}

export default Product



