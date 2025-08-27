import React from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import styles from "./index.module.css";

let  Contact = ()=> {
  return (
    <div className={styles.contactPage}>
      <Navbar />

      <section className={styles.hero}>
        <h1>Contact Us</h1>
        <p>
          Have questions or need support? <span>We’d love to hear from you.</span>
        </p>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.formContainer}>
          <h2>Get in Touch</h2>
          <form className={styles.form}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="button">Send Message</button>

          </form>
        </div>

        <div className={styles.infoContainer}>
          <h2>Our Information</h2>
          <p><strong>Email:</strong> support@ayansite.com</p>
          <p><strong>Phone:</strong> +92 313 2179328</p>
          <p><strong>Address:</strong> Karachi, Pakistan</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;
