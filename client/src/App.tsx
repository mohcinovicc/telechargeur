import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Converter } from './components/Converter';
import { Features } from './components/Features';
import { Platforms } from './components/Platforms';
import { FAQ } from './components/FAQ';
import { AdminDashboard } from './components/AdminDashboard';
import { AdPlaceholder } from './components/AdPlaceholder';
import { PricingModal } from './components/PricingModal';
import { DonationModal } from './components/DonationModal';
import { Footer } from './components/Footer';

export const AppContent: React.FC = () => {
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [isDonationOpen, setIsDonationOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B0F19] dark:text-slate-100 transition-colors duration-300">
      {/* Navigation Header */}
      <Navbar
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onOpenPricing={() => setIsPricingOpen(true)}
        onOpenDonation={() => setIsDonationOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1">
        {/* Hero Banner */}
        <Hero />

        {/* Top Ad Slot */}
        <div className="max-w-7xl mx-auto px-4">
          <AdPlaceholder type="leaderboard" />
        </div>

        {/* Core Video to MP3 Converter Widget */}
        <Converter />

        {/* Mid Page Ad Slot */}
        <div className="max-w-7xl mx-auto px-4">
          <AdPlaceholder type="leaderboard" />
        </div>

        {/* Key Features */}
        <Features />

        {/* Supported Social Platforms */}
        <Platforms />

        {/* FAQ Accordion */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onOpenDonation={() => setIsDonationOpen(true)} />

      {/* Modals */}
      <AdminDashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />

      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
      />

      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
