
import React from 'react';
import { AppView } from '../types';
import { ChartBarIcon, DocumentMagnifyingGlassIcon, ShieldExclamationIcon, MegaphoneIcon, XMarkIcon, ChatBubbleLeftRightIcon, DocumentTextIcon, GavelIcon, LibraryIcon, DocumentPlusIcon, ShieldCheckIcon, BookOpenIcon } from './icons/Icons';

interface SidebarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isSidebarOpen, setIsSidebarOpen }) => {
  const navItems = [
    { view: AppView.DASHBOARD, label: 'Dashboard', icon: <ChartBarIcon className="h-6 w-6" /> },
    { view: AppView.LEGAL_GUIDE_CHATBOT, label: 'Legal Guide Chatbot', icon: <ChatBubbleLeftRightIcon className="h-6 w-6" /> },
    { view: AppView.LEGAL_SECTION_FINDER, label: 'Legal Section Finder', icon: <DocumentMagnifyingGlassIcon className="h-6 w-6" /> },
    { view: AppView.CONSTITUTION_EXPLORER, label: 'Constitution Explorer', icon: <LibraryIcon className="h-6 w-6" /> },
    { view: AppView.CASE_LAW_FINDER, label: 'Case Law Finder', icon: <BookOpenIcon className="h-6 w-6" /> },
    { view: AppView.DOCUMENT_ANALYZER, label: 'Document Analyzer', icon: <DocumentPlusIcon className="h-6 w-6" /> },
    { view: AppView.RIGHTS_GUIDES, label: 'Rights Guides', icon: <ShieldCheckIcon className="h-6 w-6" /> },
    { view: AppView.FIR_REPORTS, label: 'FIR Reports', icon: <ShieldExclamationIcon className="h-6 w-6" /> },
    { view: AppView.CIVIC_COMPLAINT_REPORTER, label: 'Report Civic Issue', icon: <MegaphoneIcon className="h-6 w-6" /> },
    { view: AppView.VIEW_REPORTS, label: 'View Reports', icon: <DocumentTextIcon className="h-6 w-6" /> },
  ];

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    if (window.innerWidth < 1024) { // Close sidebar on mobile after navigation
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-70 z-40 lg:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      ></div>
      <aside className={`fixed top-0 left-0 h-full w-64 bg-glass backdrop-blur-xl border-r border-white/10 shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-4 flex justify-between items-center border-b border-white/10">
           <div className="flex items-center">
            <GavelIcon className="h-8 w-8 text-brand-cyan" />
            <h2 className="text-2xl font-bold ml-2 font-heading tracking-wider text-animated-gradient">NyayaAI</h2>
          </div>
           <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-brand-light/70" aria-label="Close sidebar">
             <XMarkIcon className="h-6 w-6" />
           </button>
        </div>
        <nav className="mt-6">
          <ul>
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <li key={item.view} className="px-4 mb-2">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.view);
                    }}
                    className={`flex items-center p-3 rounded-lg transition-all duration-200 relative group ${
                      isActive
                        ? 'text-white font-bold bg-white/5'
                        : 'text-brand-light/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {isActive && <div className="absolute left-0 top-2 bottom-2 w-1 bg-brand-cyan rounded-r-full shadow-glow-cyan"></div>}
                    <div className={`${isActive ? 'text-brand-cyan' : 'text-brand-light/70 group-hover:text-white'}`}>{item.icon}</div>
                    <span className="ml-4">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
