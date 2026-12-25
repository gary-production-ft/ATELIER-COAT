import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';
import { BrandIntroSection } from './sections/BrandIntroSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TransformationSection } from './sections/TransformationSection';
import { ProcessSection } from './sections/ProcessSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { QuotationWizardSection } from './sections/QuotationWizardSection';
import { FooterSection } from './sections/FooterSection';
import { AdminDashboard } from './pages/AdminDashboard';

function PortfolioHome() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleEnquireService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F1EBDD] text-[#252725]">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <BrandIntroSection />
        <CapabilitiesSection onEnquireService={handleEnquireService} />
        <ProjectsSection />
        <TransformationSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <QuotationWizardSection preselectedService={selectedService} />
      </main>
      <FooterSection />
      <FloatingWhatsApp selectedService={selectedService} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
