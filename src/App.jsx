import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import ProtectedRoute from "./Components/ProtectedRoute";
import AuthLoader from "./Components/AuthLoader"; 
import Main from "./Pages/Main";
import CareerPage from "./Pages/CareerPage";
import SearchPage from "./Pages/SearchPage";
import ChatsPage from "./Pages/ChatsPage";
import ProfilePage from "./Pages/ProfilePage";
import SettingsPage from "./Pages/SettingsPage";
import AdminPage from "./Pages/AdminPage";
import ModeratorPage from "./Pages/ModeratorPage";

export default function App() {
  return (
    <Router>
      <AuthLoader>
        <Routes>
          {/* Редирект с корня на /login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Публичные маршруты */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Защищённые маршруты */}
          <Route
            path="/main"
            element={
              <ProtectedRoute>
                <Main />
              </ProtectedRoute>
            }
          />
          <Route
            path="/career"
            element={
              <ProtectedRoute>
                <CareerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chats"
            element={
              <ProtectedRoute>
                <ChatsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/admin"  
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminPage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/moderator"  
            element={
              <ProtectedRoute allowedRoles={['MODERATOR', 'ADMIN']}>
                <ModeratorPage />
              </ProtectedRoute>
            } 
          />

          {/* Фолбэк: редирект на /login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthLoader>
    </Router>
  );
}
