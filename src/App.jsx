import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom"; // Все импорты на верхнюю часть
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import ProtectedRoute from "./Components/ProtectedRoute";
import AuthLoader from "./Components/AuthLoader"; 
import Main from "./Pages/Main";
import SearchPage from "./Pages/SearchPage";
import Profile from "./Pages/Profile";
import AdminPage from "./Pages/AdminPage";
import ModeratorPage from "./Pages/ModeratorPage";
import TabBar from './TabBar';
import Chats from './Pages/Chats';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import BadWordController from "./Pages/BadWordController"; // Добавьте импорт компонента BadWordController

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

function AppRoutes() {
  const location = useLocation(); 
  const isLoginPage = location.pathname === '/login';
  const isSignUpPage = location.pathname === '/signUp';

  return (
    <div className="app">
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
                <Chats />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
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

          {/* Добавьте маршрут для BadWordController */}
          <Route
            path="/bad-words"
            element={
              <ProtectedRoute allowedRoles={['MODERATOR', 'ADMIN']}>
                <BadWordController />
              </ProtectedRoute>
            }
          />

          {/* Фолбэк: редирект на /login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        {!isLoginPage && !isSignUpPage && <TabBar />}
      </AuthLoader>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
