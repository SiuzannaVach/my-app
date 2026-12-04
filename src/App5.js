import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import SinglContact from "./pages/singleContact/SingleContact";

import Login from "./pages/Login";
import PrivateRoutes from "./pages/PrivateRoutes";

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
    <Routes>
      <Route
        path="/"
        element={
          <Layout isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        }
      >
        <Route index element={<Home />} />
        <Route path="login" element={<Login onLogin={handleLogin} />} />

        <Route element={<PrivateRoutes isAuthenticated={isAuthenticated} />}>
          <Route path="contact" element={<Contact />} />
          <Route path="contacts/:id" element={<SinglContact />} />
          <Route path="about" element={<About />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default App5;
