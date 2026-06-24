import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutUs";
import { BlogsPage } from "./pages/BlogsPage";
import { CareersPage } from "./pages/CareersPage";
import { PressPage } from "./pages/PressPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { CookiePage } from "./pages/CookiePage";
import { RefundPage } from "./pages/RefundPage";
import { FarmhousesPage } from "./pages/FarmhousePage";
import { VillasPage } from "./pages/VillasPage";
import { WeddingLawnsPage } from "./pages/WeddingLawnsPage";
import { WeekendGetawaysPage } from "./pages/WeekendGetawaysPage";
import { CorporatePage } from "./pages/CorporatePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/blogs" element={<BlogsPage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/press" element={<PressPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/cookie-policy" element={<CookiePage />} />
      <Route path="/refund-policy" element={<RefundPage />} />
      <Route path="/farmhouses" element={<FarmhousesPage />} />
      <Route path="/villas" element={<VillasPage />} />
      <Route path="/wedding-lawns" element={<WeddingLawnsPage />} />
      <Route path="/weekend-getaways" element={<WeekendGetawaysPage />} />
      <Route path="/corporate" element={<CorporatePage />} />
    </Routes>
  );
}