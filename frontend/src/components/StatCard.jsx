import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass = 'text-brand-500', gradientFrom = 'from-brand-600', gradientTo = 'to-brand-500' }) => {
  const numRef = useRef(null);

  // Animate number counting up on mount
  useEffect(() => {
    const el = numRef.current;
    if (!el || typeof value !== 'number') return;

    let start = 0;
    const end = value;
    if (end === 0) { el.textContent = '0'; return; }

    const duration = 800;
    const steps = 30;
    const increment = end / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        el.textContent = end;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="glass-card glass-card-hover p-6 rounded-2xl flex items-start justify-between border-white/5 relative overflow-hidden group animate-fade-in-up">
      {/* Gradient mesh background */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradientFrom}/5 ${gradientTo}/5 pointer-events-none`} />
      
      {/* Corner glow orb */}
      <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-br ${gradientFrom} ${gradientTo} pointer-events-none`} />

      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent ${gradientFrom.replace('from-', 'via-')}/40 to-transparent transition-opacity duration-500`} />

      {/* Content */}
      <div className="space-y-2 relative z-10">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display">
          {title}
        </span>
        <div className="flex items-baseline space-x-1">
          <h3 className={`text-4xl font-extrabold font-display text-white tracking-tight stat-number ${value > 0 ? 'glow-text-sm' : ''}`} ref={numRef}>
            {value}
          </h3>
          {value > 0 && (
            <ArrowUpRight size={14} className={`${colorClass} mb-1 opacity-60`} />
          )}
        </div>
        {subtext && (
          <p className="text-[11px] text-gray-500 leading-snug max-w-[120px]">
            {subtext}
          </p>
        )}
      </div>

      {/* Icon */}
      <div className={`relative p-3 rounded-xl bg-white/5 border border-white/8 ${colorClass} group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
        <Icon size={22} strokeWidth={1.75} />
        {/* Icon glow */}
        <div className={`absolute inset-0 rounded-xl blur-md opacity-0 group-hover:opacity-60 transition-opacity bg-current -z-10`} />
      </div>
    </div>
  );
};

export default StatCard;
