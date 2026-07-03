import React from 'react';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass = 'text-brand-500' }) => {
  return (
    <div class="glass-card glass-card-hover p-6 rounded-2xl flex items-center justify-between border-white/5 relative overflow-hidden">
      {/* Background Decorative Blur Circle */}
      <div class="absolute -right-6 -bottom-6 w-24 h-24 bg-brand-600/5 rounded-full blur-2xl pointer-events-none"></div>

      <div class="space-y-2">
        <span class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display">
          {title}
        </span>
        <h3 class="text-3xl font-bold font-display text-white tracking-tight glow-text">
          {value}
        </h3>
        {subtext && (
          <p class="text-[11px] text-gray-400">
            {subtext}
          </p>
        )}
      </div>

      <div class={`p-3.5 rounded-xl bg-white/5 border border-white/10 ${colorClass}`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

export default StatCard;
