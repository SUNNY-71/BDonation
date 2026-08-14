import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { EmergencySOSModal } from './components/EmergencySOSModal';
import { DonorCardModal } from './components/DonorCardModal';
import { CertificateModal } from './components/CertificateModal';
import { SanjivaniChatbot } from './components/SanjivaniChatbot';

import { HomeView } from './views/HomeView';
import { BloodSearchView } from './views/BloodSearchView';
import { LiveMapView } from './views/LiveMapView';
import { OrganDonationView } from './views/OrganDonationView';
import { NGOCampsView } from './views/NGOCampsView';
import { DonorDashboard } from './views/DonorDashboard';
import { PatientDashboard } from './views/PatientDashboard';
import { HospitalDashboard } from './views/HospitalDashboard';
import { BloodBankDashboard } from './views/BloodBankDashboard';
import { AdminDashboard } from './views/AdminDashboard';
import { Heart, Shield } from 'lucide-react';

const MainLayout = () => {
  const { currentRole } = useApp();
  const [activeTab, setActiveTab] = useState('home');

  // Render role-specific dashboard if tab is 'dashboard'
  const renderDashboardView = () => {
    switch (currentRole) {
      case 'donor':
        return <DonorDashboard />;
      case 'patient':
        return <PatientDashboard />;
      case 'hospital':
        return <HospitalDashboard />;
      case 'bloodbank':
        return <BloodBankDashboard />;
      case 'ngo':
        return <NGOCampsView />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <DonorDashboard />;
    }
  };

  // Main Active View tab router
  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={setActiveTab} />;
      case 'search':
        return <BloodSearchView />;
      case 'map':
        return <LiveMapView />;
      case 'organ':
        return <OrganDonationView />;
      case 'camps':
        return <NGOCampsView />;
      case 'dashboard':
        return renderDashboardView();
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-white font-extrabold text-sm mb-1">
              <span className="text-rose-500">🩸 LifeFlow India</span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                Digital Health Ecosystem
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Compliant with NOTTO, Ministry of Health & Family Welfare, and Indian Transplant Act guidelines.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#organ" onClick={() => setActiveTab('organ')} className="hover:text-white">NOTTO Guidelines</a>
            <a href="#search" onClick={() => setActiveTab('search')} className="hover:text-white">Blood Banks Directory</a>
            <a href="#map" onClick={() => setActiveTab('map')} className="hover:text-white">Live Map</a>
          </div>
        </div>
      </footer>

      {/* Global Modals & Floating Tools */}
      <AuthModal />
      <EmergencySOSModal />
      <DonorCardModal />
      <CertificateModal />
      <SanjivaniChatbot />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
