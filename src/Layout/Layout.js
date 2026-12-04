import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import styles from "../App5.module.css";
import { AuthContext } from "../context/AuthContext";

const Layout = () => {
  const { isAuthenticated, handleLogout } = useContext(AuthContext);

  return (
    <>
      <header className={styles.header}>
        <NavLink to="/">Home</NavLink>
        {isAuthenticated ? (
          <>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/about">About</NavLink>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Log Out
            </button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </header>

      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>All rights reserved 2026</footer>
    </>
  );
};

export default Layout;
