import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Palette, FileText, X, Sparkles, TrendingUp } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const links = [
    { 
      name: 'Dashboard', 
      path: '/', 
      icon: LayoutDashboard,
      desc: 'Overview & stats'
    },
    { 
      name: 'Create Moodboard', 
      path: '/create-moodboard', 
      icon: Palette,
      desc: 'New brand kit'
    },
    { 
      name: 'Brief Generator', 
      path: '/brief-generator', 
      icon: FileText,
      desc: 'Client proposals'
    },
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-md lg:hidden transition-opacity duration-300"
        />
      )}

      {/* Main Navigation Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[65px] z-40 h-full lg:h-[calc(100vh-65px)] w-[260px] flex-shrink-0 transition-transform duration-300 ease-smooth
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          fixed left-0 flex flex-col
          border-r border-white/5
          bg-brand-darkCard/60 lg:bg-brand-darkBg/30 backdrop-blur-2xl
        `}
      >
        {/* Right edge glow line */}
        <div className="absolute right-0 top-8 bottom-8 w-[1px] bg-gradient-to-b from-transparent via-brand-500/20 to-transparent lg:block hidden" />

        {/* Mobile Close Button */}
        <div className="flex items-center justify-between px-5 py-4 lg:hidden border-b border-white/5">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display">Navigation</span>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
            <X size={18} />
          </button>
        </div>

        {/* Links List */}
        <nav className="flex-1 px-3 py-5 space-y-1">
          <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 font-mono px-3 mb-3">Main Menu</p>

          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={onClose}
                className={({ isActive }) => `
                  group flex items-center space-x-3 px-3 py-3 rounded-xl font-display text-sm font-medium tracking-wide transition-all duration-200 relative
                  ${isActive
                    ? 'bg-brand-600/15 text-brand-200 nav-active-glow border border-brand-500/25'
                    : 'text-gray-500 hover:bg-white/5 hover:text-gray-200 border border-transparent'
                  }
                `}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {({ isActive }) => (
                  <>
                    {/* Active left indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-gradient-to-b from-brand-400 to-brand-600 rounded-full" />
                    )}

                    {/* Icon container */}
                    <div className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
                      isActive 
                        ? 'bg-brand-500/20 text-brand-300' 
                        : 'bg-white/5 text-gray-500 group-hover:bg-brand-500/10 group-hover:text-brand-400'
                    }`}>
                      <Icon size={16} strokeWidth={2} />
                    </div>

                    <div className="flex flex-col leading-none">
                      <span className="text-sm">{link.name}</span>
                      <span className={`text-[10px] mt-0.5 transition-colors ${isActive ? 'text-brand-400/70' : 'text-gray-600 group-hover:text-gray-500'}`}>
                        {link.desc}
                      </span>
                    </div>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Analytics Teaser */}
        <div className="px-3 py-2">
          <div className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl bg-white/3 border border-white/5 text-gray-600 hover:text-gray-400 transition-colors cursor-not-allowed">
            <TrendingUp size={15} />
            <div>
              <span className="text-xs font-display text-gray-500 block">Analytics</span>
              <span className="text-[9px] text-gray-600">Coming soon</span>
            </div>
          </div>
        </div>

        {/* PRO Card */}
        <div className="p-3 m-3 mt-2">
          <div className="relative p-4 rounded-2xl overflow-hidden border border-brand-500/20 bg-gradient-to-br from-brand-950/80 to-brand-darkCard">
            {/* Animated glow bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-600/5 to-indigo-600/5 animated-gradient-bg" />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-2">
                <div className="p-1.5 rounded-lg bg-brand-500/20">
                  <Sparkles size={12} className="text-brand-300" />
                </div>
                <h4 className="text-xs font-bold text-brand-200 uppercase tracking-widest font-display">Pro Plan</h4>
              </div>

              <p className="text-[10px] text-gray-400 leading-relaxed mb-3">
                Unlock Figma variables, API export schemas & unlimited brand kits.
              </p>

              {/* Usage bar */}
              <div className="mb-2">
                <div className="flex justify-between text-[9px] text-gray-500 mb-1">
                  <span>Brand Kits Used</span>
                  <span className="text-brand-400">2 / 3</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-400 rounded-full shimmer" />
                </div>
              </div>

              <button className="w-full py-1.5 text-[10px] font-bold font-display text-brand-200 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 rounded-lg transition-all uppercase tracking-widest">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
