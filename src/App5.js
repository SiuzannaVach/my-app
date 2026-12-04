import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import SinglContact from "./pages/singleContact/SingleContact";
import Login from "./pages/Login";
import PrivateRoutes from "./pages/PrivateRoutes";
import { AuthContext } from "./context/AuthContext";

const App5 = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("email"),
  );

  const handleLogin = () => setIsAuthenticated(true);

  const handleLogout = () => {
    localStorage.removeItem("email");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, handleLogin, handleLogout }}
    >
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="login"
            element={
              isAuthenticated ? (
                <Navigate to="/contact" replace />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          <Route element={<PrivateRoutes />}>
            <Route path="contact" element={<Contact />} />
            <Route path="contacts/:id" element={<SinglContact />} />
            <Route path="about" element={<About />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AuthContext.Provider>
  );
};

export default App5;
