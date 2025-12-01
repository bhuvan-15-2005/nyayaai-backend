
import React, { useState, useEffect } from 'react';
import { User } from '../../types';
// FIX: Import the 'login' function to resolve the "Cannot find name 'login'" error.
import { signup, login } from '../../services/authService';
import { EyeIcon, EyeSlashIcon, CheckCircleIcon } from '../icons/Icons';

interface SignupProps {
  onLoginSuccess: (user: User) => void;
  onSwitchView: (view: 'login') => void;
}

const PasswordStrengthIndicator: React.FC<{ password?: string }> = ({ password = '' }) => {
    const checkStrength = () => {
        let score = 0;
        if (password.length > 8) score++;
        if (password.match(/[a-z]/)) score++;
        if (password.match(/[A-Z]/)) score++;
        if (password.match(/\d+/)) score++;
        if (password.match(/[^a-zA-Z\d]/)) score++;
        return score;
    };
    const strength = checkStrength();
    const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-green-500', 'bg-green-500'];
    
    return (
        <div className="w-full bg-brand-blue/50 rounded-full h-2.5 mt-2">
            <div
                className={`h-2.5 rounded-full transition-all duration-300 ${strength > 0 ? strengthColors[strength - 1] : ''}`}
                style={{ width: `${(strength / 5) * 100}%` }}
            ></div>
            <p className={`text-xs mt-1 ${strength > 2 ? 'text-green-400' : 'text-amber-400'}`}>
                {password.length > 0 && `Strength: ${strengthLabels[strength -1]}`}
            </p>
        </div>
    );
};

const Signup: React.FC<SignupProps> = ({ onLoginSuccess, onSwitchView }) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const inputClasses = "mt-1 block w-full px-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200";

    useEffect(() => {
        if (password && confirmPassword && password !== confirmPassword) {
            setError('Passwords do not match.');
        } else {
            setError(null);
        }
    }, [password, confirmPassword]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setError(null);
        setIsLoading(true);

        try {
            await signup({ fullName, email, password, role: 'User' });
            setSuccess(true);
            setTimeout(async () => {
                // Automatically log in the user after successful registration
                const user = await login(email, password, false);
                onLoginSuccess(user);
            }, 2000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setIsLoading(false);
        }
    };
    
    if (success) {
        return (
            <div className="bg-glass backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl animate-slide-in text-center">
                <CheckCircleIcon className="h-16 w-16 text-brand-cyan mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white">Registration Successful!</h2>
                <p className="text-brand-light/80 mt-2">Redirecting you to the dashboard...</p>
            </div>
        )
    }

    return (
        <div className="bg-glass backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl animate-slide-in">
            <h2 className="text-3xl font-bold text-center font-heading tracking-wider text-animated-gradient mb-2">Create Account</h2>
            <p className="text-center text-brand-light/70 mb-8">Join NyayaAI to get started.</p>
            
            {error && (
                <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm p-3 rounded-lg mb-6 animate-shake">
                    {error}
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-brand-light/80">Full Name</label>
                    <input id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required className={inputClasses} />
                </div>
                <div>
                    <label htmlFor="email-signup" className="block text-sm font-medium text-brand-light/80">Email Address</label>
                    <input id="email-signup" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClasses} />
                </div>
                <div>
                    <label htmlFor="password-signup" className="block text-sm font-medium text-brand-light/80">Password</label>
                     <div className="relative mt-1">
                        <input id="password-signup" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required className={inputClasses} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-light/60 hover:text-brand-light">
                            {showPassword ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
                        </button>
                    </div>
                    <PasswordStrengthIndicator password={password} />
                </div>
                <div>
                    <label htmlFor="confirm-password" className="block text-sm font-medium text-brand-light/80">Confirm Password</label>
                    <input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className={inputClasses} />
                </div>
                
                <button type="submit" disabled={isLoading || !!error} className="w-full flex justify-center py-3 px-4 mt-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-bold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed">
                    {isLoading ? 'Creating Account...' : 'Sign Up'}
                </button>
            </form>
            
            <p className="mt-8 text-center text-sm text-brand-light/60">
                Already have an account?{' '}
                <button onClick={() => onSwitchView('login')} className="font-medium text-brand-cyan hover:underline">
                    Login
                </button>
            </p>
        </div>
    );
};

export default Signup;
