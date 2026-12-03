import { NavLink, Outlet } from "react-router-dom";
import styles from "../App5.module.css";

const TodoLayout = () => {
  return (
    <>
      <header className={styles.header}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/todo-list">Туду Ліст</NavLink>
        <NavLink to="/about">Про застосунок</NavLink>
      </header>

      <main className="glass-card">
        <Outlet />
      </main>
    </>
  );
};

export default TodoLayout;
