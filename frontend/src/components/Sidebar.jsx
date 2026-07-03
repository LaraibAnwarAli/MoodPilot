import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Palette, FileText, X } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Create Moodboard', path: '/create-moodboard', icon: Palette },
    { name: 'Brief Generator', path: '/brief-generator', icon: FileText },
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
        />
      )}

      {/* Main Navigation Sidebar Container */}
      <aside 
        class={`fixed lg:sticky top-0 lg:top-[73px] z-40 h-full lg:h-[calc(100vh-73px)] w-64 border-r border-white/5 bg-brand-darkCard lg:bg-brand-darkCard/40 backdrop-blur-lg flex-shrink-0 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          fixed left-0
        `}
      >
        {/* Mobile Close Button */}
        <div class="flex items-center justify-end p-4 lg:hidden">
          <button onClick={onClose} class="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Links List */}
        <nav class="flex-1 px-4 py-6 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                class={({ isActive }) => `
                  flex items-center space-x-3 px-4 py-3 rounded-xl font-display text-sm font-medium tracking-wide transition-all duration-200
                  ${isActive 
                    ? 'bg-brand-600/20 text-brand-200 border border-brand-500/20 shadow-md shadow-brand-600/5' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-100 border border-transparent'
                  }
                `}
              >
                <Icon size={18} />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Brand Card Promo Box */}
        <div class="absolute bottom-6 left-4 right-4 p-4 rounded-2xl glass-card border-brand-500/10">
          <h4 class="text-xs font-semibold text-brand-200 uppercase tracking-widest font-display mb-1">PRO Membership</h4>
          <p class="text-[11px] text-gray-400 leading-relaxed mb-3">Unlock fully automated Figma variables and custom API export schemas.</p>
          <div class="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
            <div class="w-2/3 h-full bg-gradient-to-r from-brand-600 to-brand-500 rounded-full"></div>
          </div>
          <span class="text-[10px] text-gray-500">2 of 3 brand kits active</span>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
