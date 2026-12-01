import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { TmsCaseStudyPage } from './pages/case-studies/TmsCaseStudyPage';
import { MilestoneCaseStudyPage } from './pages/case-studies/MilestoneCaseStudyPage';
import { WmsCaseStudyPage } from './pages/case-studies/WmsCaseStudyPage';
import { DmsCaseStudyPage } from './pages/case-studies/DmsCaseStudyPage';
import { FmsCaseStudyPage } from './pages/case-studies/FmsCaseStudyPage';
import { StarsInCaseStudyPage } from './pages/case-studies/StarsInCaseStudyPage';
import { LogistikGuruCaseStudyPage } from './pages/case-studies/LogistikGuruCaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { ContactPage } from './pages/ContactPage';

function AppContent() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleOpenContact = () => {
    setContactModalOpen(true);
  };

  const handleCloseContact = () => {
    setContactModalOpen(false);
  };

  return (
    <div className="bg-[#050507] text-[#F5F5F7] min-h-screen flex flex-col font-sans antialiased selection:bg-[#0A84FF]/30 selection:text-white">
      <Header onOpenContact={handleOpenContact} />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage onOpenContact={handleOpenContact} />} />
          <Route path="/work" element={<WorkPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/tms" element={<TmsCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/milestone" element={<MilestoneCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/wms" element={<WmsCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/dms" element={<DmsCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/fms" element={<FmsCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/starsin" element={<StarsInCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/logistikguru" element={<LogistikGuruCaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/work/:slug" element={<CaseStudyPage onOpenContact={handleOpenContact} />} />
          <Route path="/about" element={<AboutPage onOpenContact={handleOpenContact} />} />
          <Route path="/expertise" element={<ExpertisePage onOpenContact={handleOpenContact} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenContact={handleOpenContact} />} />
        </Routes>
      </div>

      <Footer onOpenContact={handleOpenContact} />
      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </MotionConfig>
  );
}
