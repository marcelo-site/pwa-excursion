import { Route, Routes } from "react-router-dom";
import { DashBoard } from "./pages/DashBoard";
import HomePage from "./pages/Home";
import { RegisterExcursion } from "./pages/Register";
import Login from "./pages/Login";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DashBoard />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterExcursion />} />
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
};
