import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import AIDesignerPage from './pages/AIDesignerPage';
import ContactPage from './pages/ContactPage';

export function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#222222]">
        <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/ai-interior-designer" element={<AIDesignerPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback route so unknown subpaths stay gracefully within the app */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer onOpenConsultation={() => setConsultationOpen(true)} />
        <ConsultationModal
          isOpen={consultationOpen}
          onClose={() => setConsultationOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
