import { Link } from "react-router-dom";

const NotFoundTodoPage = () => {
  return (
    <div>
      <h1>404 — Сторінку не знайдено</h1>
      <p>Такої адреси не існує у нашому застосунку.</p>
      <Link to="/" className="btn" style={{ textDecoration: "none" }}>
        Повернутися на головну
      </Link>
    </div>
  );
};

export default NotFoundTodoPage;
