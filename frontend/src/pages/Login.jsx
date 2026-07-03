import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all form details.');
      return;
    }

    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div class="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-brand-darkBg relative overflow-hidden min-h-screen">
      {/* Visual background lights */}
      <div class="absolute top-1/4 left-1/3 w-80 h-80 bg-brand-600/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl"></div>

      <div class="max-w-md w-full space-y-8 glass-card p-8 sm:p-10 rounded-3xl border-white/5 relative z-10 shadow-2xl">
        {/* Header Branding */}
        <div class="text-center space-y-3">
          <div class="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Compass size={24} class="text-white animate-pulse" />
          </div>
          <h2 class="font-display font-extrabold text-3xl tracking-tight text-white">
            Welcome Back
          </h2>
          <p class="text-xs text-gray-400">
            Log in to manage your visual moodboards and brand kit proposals
          </p>
        </div>

        {/* Error Callout */}
        {error && (
          <div class="flex items-center space-x-2.5 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200 text-xs">
            <AlertCircle size={16} class="flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} class="space-y-5">
          <div class="space-y-1">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
              Email Address
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                <Mail size={16} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="designer@agency.com"
                class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              />
            </div>
          </div>

          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
                Password
              </label>
            </div>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                <Lock size={16} />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            class="w-full mt-2 py-3 px-4 rounded-xl text-white font-display text-sm font-semibold tracking-wide bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-brand-600/20 hover:shadow-brand-600/30 transition-all"
          >
            {submitting ? (
              <div class="flex items-center justify-center space-x-2">
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Securing space...</span>
              </div>
            ) : (
              'Enter Dashboard'
            )}
          </button>
        </form>

        {/* Action Footer */}
        <div class="text-center pt-4 border-t border-white/5 text-xs text-gray-400">
          <span>New to MoodPilot? </span>
          <Link 
            to="/register" 
            class="font-semibold text-brand-200 hover:text-white transition-colors"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
