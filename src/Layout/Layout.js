import { Link, Outlet } from "react-router-dom";
import styles from "../App5.module.css";

const Layout = () => {
  return (
    <>
      <header className={styles.header}>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>All rights...2026</footer>
    </>
  );
};
export default Layout;
