import React, { useState } from 'react';
import { User } from '../../types';
import { login } from '../../services/authService';
import { EyeIcon, EyeSlashIcon } from '../icons/Icons';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onSwitchView: (view: 'signup' | 'forgot_password') => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onSwitchView }) => {
  const [email, setEmail] = useState('officer@nyaya.ai');
  const [password, setPassword] = useState('Password123!');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const user = await login(email, password, rememberMe);
      onLoginSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-glass backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl animate-slide-in">
      <h2 className="text-3xl font-bold text-center font-heading tracking-wider text-animated-gradient mb-2">Welcome Back</h2>
      <p className="text-center text-brand-light/70 mb-8">Sign in to continue to NyayaAI.</p>
      
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm p-3 rounded-lg mb-6 animate-shake">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-light/80">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full px-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-brand-light/80">Password</label>
          <div className="relative mt-1">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="block w-full px-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
              placeholder="••••••••"
            />
            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-light/60 hover:text-brand-light"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
                {showPassword ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-white/30 bg-brand-blue/50 text-brand-cyan focus:ring-brand-cyan"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-brand-light/70">Remember me</label>
          </div>
          <div className="text-sm">
            <button
              type="button"
              onClick={() => onSwitchView('forgot_password')}
              className="font-medium text-brand-cyan hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-bold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Login'}
        </button>
      </form>
      
      <p className="mt-8 text-center text-sm text-brand-light/60">
        Don't have an account?{' '}
        <button onClick={() => onSwitchView('signup')} className="font-medium text-brand-cyan hover:underline">
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default Login;
