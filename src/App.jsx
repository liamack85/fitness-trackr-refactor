import { Routes, Route } from "react-router";
import Layout from "./layout/Layout.jsx";
import ActivitiesPage from "./activities/ActivitiesPage";
import Register from "./auth/Register";
import Login from "./auth/Login";
import Error404 from "./Error404.jsx";
import Details from "./activities/Details";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/activities/:id" element={<Details />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
