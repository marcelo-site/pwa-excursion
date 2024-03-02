import { Route, Routes } from "react-router-dom";
import { DashBoard } from "./pages/DashBoard";
import HomePage from "./pages/Home";
import { RegisterExcursion } from "./pages/Register";
import Login from "./pages/Login";
import { Edit } from "./pages/Profile";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DashBoard />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterExcursion />} />
        <Route path="/login" element={<Login />} />
        <Route path="/perfil" element={<Edit />} />
      </Route>
    </Routes>
  );
};
