import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import CurriculumPage from "./pages/CurriculumPage.jsx";
import TeachersPage from "./pages/TeachersPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import ApplyPage from "./pages/ApplyPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="curriculum" element={<CurriculumPage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="apply" element={<ApplyPage />} />
        {/* 정의되지 않은 주소는 홈으로 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
