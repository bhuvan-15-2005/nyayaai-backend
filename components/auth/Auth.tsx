import React, { useState } from 'react';
import { User } from '../../types';
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';
import { GavelIcon, SparklesIcon } from '../icons/Icons';

interface AuthProps {
  onLoginSuccess: (user: User) => void;
}

type AuthView = 'login' | 'signup' | 'forgot_password';

const Auth: React.FC<AuthProps> = ({ onLoginSuccess }) => {
  const [currentView, setCurrentView] = useState<AuthView>('login');

  const renderForm = () => {
    switch (currentView) {
      case 'login':
        return <Login onLoginSuccess={onLoginSuccess} onSwitchView={setCurrentView} />;
      case 'signup':
        return <Signup onLoginSuccess={onLoginSuccess} onSwitchView={setCurrentView} />;
      case 'forgot_password':
        return <ForgotPassword onSwitchView={setCurrentView} />;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left side: Illustration */}
        <div className="hidden lg:flex flex-col items-center justify-center text-center p-8">
            <div className="relative flex items-center justify-center w-80 h-80">
                <GavelIcon className="absolute w-64 h-64 text-brand-cyan opacity-20 animate-pulse-glow" style={{ animationDuration: '4s' }}/>
                <SparklesIcon className="absolute w-16 h-16 text-brand-gold top-8 right-8 opacity-70 animate-ping"/>
                 <SparklesIcon className="absolute w-12 h-12 text-brand-gold bottom-16 left-12 opacity-50 animate-pulse-glow"/>
                <div className="absolute inset-0 border-2 border-brand-cyan/20 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                 <div className="absolute inset-4 border border-brand-purple/30 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
            </div>
            <h1 className="mt-8 text-4xl font-bold font-heading tracking-wider text-animated-gradient">Welcome to NyayaAI</h1>
            <p className="mt-4 text-lg text-brand-light/70 max-w-md">
                Your AI-powered multilingual legal assistant for understanding laws, rights, and procedures in India.
            </p>
        </div>

        {/* Right side: Form */}
        <div className="w-full max-w-md mx-auto">
            {renderForm()}
        </div>
      </div>
    </div>
  );
};

export default Auth;
