import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const inputStyle = {
  display: "block",
  width: "100%",
  maxWidth: "320px",
  padding: "10px 14px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid #f4a2b8",
  fontSize: "15px",
  boxSizing: "border-box",
};

const LoginPage = () => {
  const { isAuthenticated, handleToggleAuth } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.from?.pathname || "/todo-list";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Будь ласка, заповніть логін та пароль");
      return;
    }

    setError("");
    handleToggleAuth(true);
    navigate(fromPage, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <div>
        <h1>Ви авторизовані</h1>
        <p>Тепер вам доступні розділи «Туду Ліст» та «Про застосунок».</p>
        <button className="btn" onClick={() => handleToggleAuth(false)}>
          Вийти з акаунту
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Вхід у застосунок</h1>
      <p>Введіть ваші дані, щоб отримати доступ до списку завдань:</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Логін або Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        {error && (
          <p style={{ color: "#d6336c", marginBottom: "10px" }}>{error}</p>
        )}

        <button type="submit" className="btn">
          Увійти
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
