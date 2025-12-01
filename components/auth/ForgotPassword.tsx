
import React, { useState } from 'react';
import { forgotPassword, resetPassword } from '../../services/authService';

interface ForgotPasswordProps {
  onSwitchView: (view: 'login') => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onSwitchView }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const inputClasses = "mt-1 block w-full px-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200";


  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await forgotPassword(email);
      setSuccessMessage('A password reset code has been sent to your email.');
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await resetPassword(email, code, newPassword);
      setSuccessMessage('Password has been reset successfully! You can now log in.');
      setStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="bg-glass backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl animate-slide-in">
      <h2 className="text-3xl font-bold text-center font-heading tracking-wider text-animated-gradient mb-2">Reset Password</h2>
      
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm p-3 rounded-lg my-4 animate-shake">
          {error}
        </div>
      )}
      {successMessage && !error && (
         <div className="bg-green-500/20 border border-green-500/30 text-green-300 text-sm p-3 rounded-lg my-4">
          {successMessage}
        </div>
      )}

      {step === 1 && (
        <>
            <p className="text-center text-brand-light/70 mb-8">Enter your email to receive a reset code.</p>
            <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-light/80">Email Address</label>
                    <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClasses} />
                </div>
                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-bold rounded-lg transition-all transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:cursor-not-allowed">
                    {isLoading ? 'Sending...' : 'Send Reset Code'}
                </button>
            </form>
        </>
      )}

      {step === 2 && (
        <>
            <p className="text-center text-brand-light/70 mb-8">Enter the code and your new password.</p>
            <form onSubmit={handleResetSubmit} className="space-y-4">
                <div>
                    <label htmlFor="code" className="block text-sm font-medium text-brand-light/80">Reset Code</label>
                    <input id="code" type="text" value={code} onChange={(e) => setCode(e.target.value)} required className={inputClasses} placeholder="Enter 6-digit code" />
                </div>
                 <div>
                    <label htmlFor="new-password" className="block text-sm font-medium text-brand-light/80">New Password</label>
                    <input id="new-password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required className={inputClasses} />
                </div>
                 <div>
                    <label htmlFor="confirm-new-password" className="block text-sm font-medium text-brand-light/80">Confirm New Password</label>
                    <input id="confirm-new-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className={inputClasses} />
                </div>
                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 mt-2 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-bold rounded-lg transition-all transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:cursor-not-allowed">
                     {isLoading ? 'Resetting...' : 'Reset Password'}
                </button>
            </form>
        </>
      )}

      {step === 3 && (
        <div className="text-center">
            <button onClick={() => onSwitchView('login')} className="w-full justify-center py-3 px-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-bold rounded-lg transition-all transform hover:scale-105 hover:shadow-glow-cyan">
                Back to Login
            </button>
        </div>
      )}
      
      {step !== 3 && (
        <p className="mt-8 text-center text-sm text-brand-light/60">
            Remember your password?{' '}
            <button onClick={() => onSwitchView('login')} className="font-medium text-brand-cyan hover:underline">
            Login
            </button>
        </p>
      )}
    </div>
  );
};

export default ForgotPassword;
