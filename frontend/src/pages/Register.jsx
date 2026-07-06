import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, AlertCircle, Eye, EyeOff, ArrowRight, Wand2 } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please provide all details to create an account.');
      return;
    }

    if (password.length < 6) {
      setError('Your password must contain at least 6 characters.');
      return;
    }

    setSubmitting(true);
    const result = await register(name, email, password);
    setSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ['', 'bg-red-500', 'bg-yellow-500', 'bg-emerald-500'];
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-brand-darkBg relative overflow-hidden min-h-screen">

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-brand-600/6 rounded-full blur-[100px]" />
        <div className="absolute top-2/3 right-1/3 w-64 h-64 bg-purple-600/5 rounded-full blur-[80px]" />

        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="float-particle w-1 h-1 bg-indigo-500/30"
            style={{
              left: `${10 + i * 16}%`,
              bottom: '-10px',
              animationDuration: `${9 + i * 1.5}s`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Card */}
      <div className="max-w-md w-full space-y-7 glass-card p-8 sm:p-10 rounded-4xl border border-white/6 relative z-10 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.04)] animate-fade-in-scale">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent rounded-full" />

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-600 via-brand-500 to-purple-500 flex items-center justify-center shadow-brand-lg">
                <Wand2 size={28} className="text-white" strokeWidth={2} />
              </div>
              <div className="absolute inset-0 rounded-3xl bg-indigo-500/25 blur-xl -z-10 animate-pulse-slow" />
            </div>
          </div>

          <div>
            <h1 className="font-display font-extrabold text-3xl tracking-tight text-white mb-1.5">
              Create Account
            </h1>
            <p className="text-sm text-gray-500">
              Start building stunning brand identities
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start space-x-3 p-4 rounded-2xl bg-red-500/8 border border-red-500/20 text-red-300 animate-fade-in-up">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-600">
                <User size={15} />
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Carter"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-600">
                <Mail size={15} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="designer@agency.com"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
              Create Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-600">
                <Lock size={15} />
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-600 hover:text-gray-300 transition-colors"
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {/* Password strength */}
            {password.length > 0 && (
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex-1 flex space-x-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= level ? strengthColors[passwordStrength] : 'bg-white/8'}`}
                    />
                  ))}
                </div>
                <span className={`text-[10px] font-bold font-display ${passwordStrength === 1 ? 'text-red-400' : passwordStrength === 2 ? 'text-yellow-400' : 'text-emerald-400'}`}>
                  {strengthLabels[passwordStrength]}
                </span>
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-1 py-3.5 px-4 rounded-xl text-white font-display text-sm font-bold tracking-wide bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-brand-md hover:shadow-brand-lg transition-all duration-300 btn-glow flex items-center justify-center space-x-2"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating workspace...</span>
              </>
            ) : (
              <>
                <span>Create Pilot Account</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center pt-5 border-t border-white/5 text-sm text-gray-500">
          Already registered?{' '}
          <Link
            to="/login"
            className="font-semibold font-display text-brand-300 hover:text-white transition-colors"
          >
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
