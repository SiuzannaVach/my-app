import { Link } from "react-router-dom";

const notFoundStyles = {
  width: "100%",
  height: "calc(100vh - 70px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const NotFoundPage = () => {
  return (
    <div style={notFoundStyles}>
      <h1>This page not found</h1>
      <Link style={{ color: "pink" }} to="/">
        press to go home page
      </Link>
    </div>
  );
};

export default NotFoundPage;
