import { Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import { useAppSelector } from "./hooks/hooks";
import CategoriesPage from "./pages/CategoriesPage";
import VocabsPage from "./pages/VocabsPage";
import FlashcardPage from "./pages/FlashcardPage";
import QuizzPage from "./pages/QuizzPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const { user } = useAppSelector((state) => state.user);

  return (
    <Routes>
      {/* Các trang public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Các trang cần đăng nhập */}
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/vocabs" element={<VocabsPage />} />
      <Route path="/flashcard" element={<FlashcardPage />} />
      <Route path="/quizz" element={<QuizzPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/categories" element={user ? <CategoriesPage /> : <Navigate to="/" />} />
      {/* <Route
        path="/flashcard"
        element={user ? <FlashcardPage /> : <Navigate to="/login" replace />}
      /> */}
      {/* Chặn tất cả đường dẫn không hợp lệ */}
      <Route
        path="*"
        element={<Navigate to={user ? "/" : "/login"} />}
      />
    </Routes>
  );
}
