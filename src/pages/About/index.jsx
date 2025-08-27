import React from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import styles from "./index.module.css";

let About = ()=> {
  return (
    <div className={styles.aboutPage}>
      <Navbar />

      <section className={styles.hero}>
        <h1>About Us</h1>
        <p>
          Welcome to <span>A & H Store</span>, your one-stop shop for quality
          products at the best prices. Our mission is to provide a seamless and
          enjoyable shopping experience for everyone.
        </p>
      </section>

      <section className={styles.missionVision}>
        <div className={styles.card}>
          <h2>Our Mission</h2>
          <p>
            To deliver top-notch products that bring value and satisfaction to
            our customers while maintaining trust and reliability.
          </p>
        </div>
        <div className={styles.card}>
          <h2>Our Vision</h2>
          <p>
            To become the most customer-centric store in Pakistan, offering
            innovation and convenience at every step.
          </p>
        </div>
      </section>

    

      <Footer />
    </div>
  );
}


export default  About