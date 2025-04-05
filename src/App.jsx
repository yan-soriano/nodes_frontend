import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Home from "./Pages/Home";
import ProtectedRoute from "./Components/ProtectedRoute";
import AuthLoader from "./Components/AuthLoader"; // 👈 добавили

export default function App() {
  return (
    <Router>
      <AuthLoader>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthLoader>
    </Router>
  );
}
