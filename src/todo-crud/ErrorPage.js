import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div>
      <h1>Упс! Виникла помилка сервера</h1>
      <p>Не вдалося завантажити дані. Перевірте, чи запущений сервер.</p>
      <Link to="/" className="btn" style={{ textDecoration: "none" }}>
        Повернутися на головну
      </Link>
    </div>
  );
};

export default ErrorPage;
