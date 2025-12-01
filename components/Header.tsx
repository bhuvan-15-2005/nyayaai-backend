import React from 'react';
import { User, AppView } from '../types';
import { ArrowLeftOnRectangleIcon, Bars3Icon, UserCircleIcon } from './icons/Icons';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onMenuClick }) => {
  return (
    <header className="bg-glass/30 backdrop-blur-lg border-b border-white/10 sticky top-0 z-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <button
              onClick={onMenuClick}
              className="lg:hidden text-brand-light/70 hover:text-white mr-4"
              aria-label="Open sidebar"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <h1 className="text-xl sm:text-2xl font-bold font-heading tracking-wider text-animated-gradient">NyayaAI</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
                <UserCircleIcon className="h-7 w-7 text-brand-light/70"/>
                <span className="hidden sm:inline font-medium text-brand-light">Welcome, {user.fullName.split(' ')[0]}</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 bg-brand-blue/50 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-brand-blue border border-white/10"
              title="Logout"
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;