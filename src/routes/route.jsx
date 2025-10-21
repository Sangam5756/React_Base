import {  Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";
const AppRoutes = () => {
    return (

        <Routes>
            <Route path="/" element={<ProtectedRoute>
                <HomePage />
            </ProtectedRoute>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<RegisterPage />} />

        </Routes>

    )

}


export default AppRoutes;