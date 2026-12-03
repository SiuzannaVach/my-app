import { Link } from "react-router-dom";

const btnStyle = {
  display: "inline-block",
  marginTop: "15px",
  padding: "10px 20px",
  backgroundColor: "#2c2c32",
  color: "white",
  textDecoration: "none",
  borderRadius: "6px",
};

const HomeTodo = () => {
  return (
    <div>
      <h1>Ласкаво просимо до вашого Todo List!</h1>
      <p>
        Тут ви можете зручно планувати свої справи, додавати нові завдання та
        редагувати їх.
      </p>
      <Link to="/todo-list" style={btnStyle}>
        Розпочати
      </Link>
    </div>
  );
};

export default HomeTodo;
