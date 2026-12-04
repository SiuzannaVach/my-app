import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center" }}>
      <h1>About Page</h1>
      <button className="btn" onClick={() => navigate(-1)}>
        Turn Back
      </button>
    </div>
  );
};

export default About;
