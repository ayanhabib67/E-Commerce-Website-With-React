import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Footer.module.css";

let Footer = ()=> {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h2>A & H Store</h2>
          <p>© 2025 A & H Store. All rights reserved.</p>
        </div>

        <div className={styles.center}>
          <h3>Quick Links</h3>
          <ul>
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? styles.activeLink : undefined}
              >
                Home
              </NavLink>
            </li>
            
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => isActive ? styles.activeLink : undefined}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => isActive ? styles.activeLink : undefined}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        <div className={styles.right}>
          <h3>Contact Us</h3>
          <p>Email: ayanh7455@gmail.com</p>
          <p>Phone: +92 313 2179328</p>
          <div className={styles.socials}>
        
          </div>
        </div>
      </div>
    </footer>
  );
}


export default Footer