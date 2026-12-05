import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Button } from "antd";
import {
  increment,
  decrement,
  incrementByAmount,
} from "../redux/counter/counterSlice";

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
  const counterValue = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleIncrementByAmount = (amount) => {
    dispatch(incrementByAmount(amount));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ fontSize: "24px", fontWeight: "700", color: "#2c2c32" }}>
        {counterValue}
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
