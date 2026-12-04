import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import styles from "../App5.module.css";
import { AuthContext } from "../context/AuthContext";

const TodoLayout = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <>
      <header className={styles.header}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/todo-list">Туду Ліст</NavLink>
        <NavLink to="/about">Про застосунок</NavLink>
        <NavLink to="/login">{isAuthenticated ? "Профіль" : "Увійти"}</NavLink>
      </header>

      <main className="glass-card">
        <Outlet />
      </main>
    </>
  );
};

export default TodoLayout;
