
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LegalSectionFinder from './components/LegalSectionFinder';
import FirReports from './components/FirReports';
import CivicComplaintForm from './components/CivicComplaintForm';
import ViewReports from './components/ViewReports';
import LegalGuideChatbot from './components/LegalGuideChatbot';
import ConstitutionExplorer from './components/ConstitutionExplorer';
import DocumentAnalyzer from './components/DocumentAnalyzer';
import RightsGuides from './components/RightsGuides';
import Auth from './components/auth/Auth';
import CaseLawFinder from './components/CaseLawFinder';
import { AppView, User } from './types';
import { initParticleEffect } from './utils/particle-effect';
import { getCurrentUser, logout } from './services/authService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [currentUser, setCurrentUser] = useState<User | null>(getCurrentUser());
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      initParticleEffect('particle-canvas');
    }
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentView(AppView.DASHBOARD); // Redirect to dashboard on login
  };

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
  };

  const isOfficer = currentUser?.role === 'Law Officer' || currentUser?.role === 'Admin';

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard setCurrentView={setCurrentView} />;
      case AppView.LEGAL_SECTION_FINDER:
        return <LegalSectionFinder />;
      case AppView.CASE_LAW_FINDER:
        return <CaseLawFinder />;
      case AppView.FIR_REPORTS:
        return <FirReports isOfficer={isOfficer} />;
      case AppView.CIVIC_COMPLAINT_REPORTER:
        return <CivicComplaintForm />;
      case AppView.VIEW_REPORTS:
        return <ViewReports isOfficer={isOfficer} />;
      case AppView.LEGAL_GUIDE_CHATBOT:
        return <LegalGuideChatbot />;
      case AppView.CONSTITUTION_EXPLORER:
        return <ConstitutionExplorer />;
      case AppView.DOCUMENT_ANALYZER:
        return <DocumentAnalyzer />;
      case AppView.RIGHTS_GUIDES:
        return <RightsGuides />;
      default:
        return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  if (!currentUser) {
    return (
        <div className="bg-transparent text-brand-light font-sans min-h-screen">
            <Auth onLoginSuccess={handleLoginSuccess} />
        </div>
    );
  }

  return (
    <div className="bg-transparent text-brand-light font-sans min-h-screen">
      <div className="flex">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 lg:ml-64 overflow-y-auto">
          <Header
            user={currentUser}
            onLogout={handleLogout}
            onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            {renderView()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
