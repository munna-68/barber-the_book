import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import CrewPage from "./pages/CrewPage";
import BookACutPage from "./pages/BookACutPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/the-crew" element={<CrewPage />} />
      <Route path="/book-a-cut" element={<BookACutPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
