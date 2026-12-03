import { NavLink, Outlet } from "react-router-dom";
import styles from "../App5.module.css";

const getActiveLink = ({ isActive }) => (isActive ? "active-link" : "");

const Layout = () => {
  return (
    <>
      <header className={styles.header}>
        <NavLink to="/" className={getActiveLink}>
          Home
        </NavLink>
        <NavLink to="/contact" className={getActiveLink}>
          Contact
        </NavLink>
        <NavLink to="/about" className={getActiveLink}>
          About
        </NavLink>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>All rights...2026</footer>
    </>
  );
};

export default Layout;
