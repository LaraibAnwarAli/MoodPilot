import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, User, LogOut, Menu } from 'lucide-react';

const Navbar = ({ onMobileToggle }) => {
  const { user, logout } = useAuth();

  return (
    <header class="sticky top-0 z-40 w-full border-b border-white/5 bg-brand-darkBg/60 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      {/* Brand logo & mobile trigger */}
      <div class="flex items-center space-x-3">
        <button 
          onClick={onMobileToggle} 
          class="lg:hidden text-gray-400 hover:text-white transition-colors mr-2 focus:outline-none"
        >
          <Menu size={24} />
        </button>
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Compass size={18} class="text-white animate-pulse" />
          </div>
          <span class="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white via-brand-200 to-brand-500 bg-clip-text text-transparent glow-text">
            MoodPilot AI
          </span>
        </div>
      </div>

      {/* User profile controls */}
      {user && (
        <div class="flex items-center space-x-4">
          <div class="hidden sm:flex flex-col text-right">
            <span class="text-sm font-medium text-gray-100">{user.name}</span>
            <span class="text-xs text-gray-400">{user.email}</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-9 h-9 rounded-full bg-brand-900/50 border border-brand-500/30 flex items-center justify-center text-brand-200 font-display font-semibold shadow-inner">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <button 
              onClick={logout}
              title="Logout from dashboard"
              class="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
