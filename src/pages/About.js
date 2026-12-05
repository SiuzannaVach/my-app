import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "antd";

const backBtnStyle = {
  marginTop: "24px",
  padding: "8px 18px",
  backgroundColor: "#2c2c32",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
};

const About = () => {
  const [counter, setCounter] = useState(0);
  const navigate = useNavigate();

  const handleIncrement = () => {
    setCounter((prevState) => prevState + 1);
  };

  const handleDecrement = () => {
    setCounter((prevState) => prevState - 1);
  };

  const handleIncrementByAmount = (amount) => {
    setCounter((prevState) => prevState + amount);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ fontSize: "24px", fontWeight: "700", color: "#2c2c32" }}>
        {counter}
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "14px" }}>
        <Button onClick={handleIncrement}>Increment</Button>
        <Button onClick={handleDecrement}>Decrement</Button>
        <Button onClick={() => handleIncrementByAmount(5)}>
          Increment By Amount
        </Button>
      </div>

      <div>
        <button style={backBtnStyle} onClick={() => navigate(-1)}>
          ← Turn Back
        </button>
      </div>
    </div>
  );
};

export default About;
