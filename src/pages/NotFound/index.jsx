import React from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import styles from "./index.module.css";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <Navbar />
      <div className={styles.notFound}>
        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p>
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link to="/" className={styles.homeBtn}>
          Go Back Home
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default NotFound;
