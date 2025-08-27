import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

 let Navbar = ()=> {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <NavLink to="/" end className={styles.brand}>
  <span className={styles.brandLetterA}>A</span>
  <span className={styles.brandAmp}>&</span>
  <span className={styles.brandLetterH}>H</span>
</NavLink>



        <input type="checkbox" id="menu-toggle" className={styles.menuToggle} />
        <label htmlFor="menu-toggle" className={styles.burger}>
          <span className={styles.burgerBar}></span>
          <span className={styles.burgerBar}></span>
          <span className={styles.burgerBar}></span>
        </label>

        <ul className={styles.menu}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}


export default Navbar