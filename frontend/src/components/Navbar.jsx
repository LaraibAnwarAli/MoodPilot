import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, LogOut, Menu, Bell, ChevronDown } from 'lucide-react';

const Navbar = ({ onMobileToggle }) => {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const userInitial = user?.name?.charAt(0).toUpperCase() || '?';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ease-smooth
        ${scrolled 
          ? 'bg-brand-darkBg/80 backdrop-blur-2xl border-b border-white/8 shadow-[0_1px_0_rgba(255,255,255,0.04)]' 
          : 'bg-brand-darkBg/40 backdrop-blur-lg border-b border-white/4'
        }
      `}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      <div className="px-5 py-3.5 flex items-center justify-between max-w-[1600px] mx-auto">
        {/* Brand logo & mobile trigger */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onMobileToggle}
            className="lg:hidden text-gray-400 hover:text-white transition-colors mr-1 focus:outline-none p-1.5 rounded-lg hover:bg-white/5"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center space-x-2.5 group cursor-pointer">
            {/* Animated logo icon */}
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 via-brand-500 to-indigo-500 flex items-center justify-center shadow-brand-md group-hover:shadow-brand-lg transition-shadow duration-300">
                <Compass size={18} className="text-white" strokeWidth={2.5} />
              </div>
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-xl bg-brand-500/20 blur-sm group-hover:bg-brand-500/40 transition-all duration-300 -z-10" />
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-brand-200 to-brand-400 bg-clip-text text-transparent">
                MoodPilot
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-500/70 font-mono font-medium">
                AI Studio
              </span>
            </div>
          </div>
        </div>

        {/* User profile controls */}
        {user && (
          <div className="flex items-center space-x-2">
            {/* Notification bell */}
            <button
              className="relative p-2 text-gray-500 hover:text-gray-200 hover:bg-white/5 rounded-xl transition-all duration-200"
              title="Notifications"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-500 rounded-full ring-2 ring-brand-darkBg" />
            </button>

            {/* User profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2.5 px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/8 transition-all duration-200 group"
              >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-indigo-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-brand-sm flex-shrink-0">
                  {userInitial}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-sm font-semibold text-gray-100 font-display leading-tight">{user.name}</span>
                  <span className="text-[10px] text-gray-500 leading-tight">{user.email}</span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-gray-500 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown */}
              {showDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setShowDropdown(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 z-40 w-52 glass-card rounded-2xl border border-white/8 shadow-card-hover animate-fade-in-scale overflow-hidden">
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-xs font-semibold text-white font-display">{user.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                    </div>
                    <div className="p-1.5">
                      <button
                        onClick={() => { setShowDropdown(false); logout(); }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/8 transition-all duration-200 text-sm font-display font-medium"
                      >
                        <LogOut size={15} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
