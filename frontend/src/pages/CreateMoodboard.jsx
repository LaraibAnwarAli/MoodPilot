import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Sparkles, Palette, ChevronRight, AlertCircle, Layout, Crown,
  Leaf, Zap, Clock, Cpu, Check, Wand2
} from 'lucide-react';

const CreateMoodboard = () => {
  const [brandName, setBrandName] = useState('');
  const [businessType, setBusinessType] = useState('Tech & SaaS');
  const [targetAudience, setTargetAudience] = useState('');
  const [brandVibe, setBrandVibe] = useState('Minimalist');
  const [preferredColors, setPreferredColors] = useState('Vibrant');
  const [websiteGoal, setWebsiteGoal] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!brandName.trim()) {
      setError('Please enter a brand name to configure your identity.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post('/moodboards', {
        brand_name: brandName.trim(),
        business_type: businessType,
        target_audience: targetAudience.trim() || 'General Public',
        brand_vibe: brandVibe,
        preferred_colors: preferredColors,
        website_goal: websiteGoal.trim() || 'Create an online presence'
      });

      if (response.data && response.data.moodboard) {
        navigate(`/moodboards/${response.data.moodboard.id}`);
      }
    } catch (err) {
      console.error('[Create Moodboard] Error generating brand kit:', err);
      setError(err.response?.data?.error || 'Failed to generate brand kit. Please verify your database connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const vibesList = [
    { name: 'Minimalist', desc: 'Negative space, geometric layouts, thin borders.', icon: Layout, color: 'text-gray-400', accent: 'from-gray-600/15 to-gray-700/15 border-gray-500/25' },
    { name: 'Bold', desc: 'Oversized text, heavy outlines, striking contrasts.', icon: Sparkles, color: 'text-yellow-400', accent: 'from-yellow-600/15 to-orange-600/15 border-yellow-500/25' },
    { name: 'Organic', desc: 'Sustainable palettes, rounded elements, soft shadows.', icon: Leaf, color: 'text-green-400', accent: 'from-green-600/15 to-emerald-600/15 border-green-500/25' },
    { name: 'Luxury', desc: 'Sophisticated typography, gold details, dark elegance.', icon: Crown, color: 'text-amber-400', accent: 'from-amber-600/15 to-yellow-600/15 border-amber-500/25' },
    { name: 'Energetic', desc: 'Glow borders, fast diagonals, neon accents.', icon: Zap, color: 'text-orange-400', accent: 'from-orange-600/15 to-red-600/15 border-orange-500/25' },
    { name: 'Vintage', desc: 'Heritage serifs, paper textures, classic look.', icon: Clock, color: 'text-amber-600', accent: 'from-amber-800/15 to-yellow-700/15 border-amber-600/25' },
    { name: 'Futuristic', desc: 'Cosmic grid lines, tech styling, cyber vibes.', icon: Cpu, color: 'text-cyan-400', accent: 'from-cyan-600/15 to-blue-600/15 border-cyan-500/25' },
  ];

  const colorsList = [
    { name: 'Warm', preview: 'from-red-500 to-amber-400', desc: 'Red, terracotta, sand tones' },
    { name: 'Cool', preview: 'from-indigo-500 to-cyan-400', desc: 'Indigo, slate, ice blue' },
    { name: 'Pastel', preview: 'from-pink-300 via-purple-300 to-blue-300', desc: 'Lavender, cream, blush' },
    { name: 'Vibrant', preview: 'from-pink-500 via-brand-500 to-cyan-400', desc: 'Bright neons, rich accents' },
    { name: 'Dark', preview: 'from-gray-800 to-gray-950', desc: 'Deep obsidian, dark metal' },
    { name: 'Earth-Tones', preview: 'from-amber-700 to-green-700', desc: 'Sage, olive, forest brown' },
    { name: 'Monochrome', preview: 'from-gray-900 via-gray-500 to-gray-100', desc: 'Pure greys, black & white' },
  ];

  const industries = ['Tech & SaaS', 'Creative Agency', 'E-commerce & Retail', 'Wellness & Health', 'Food & Beverage', 'Portfolio & Blog', 'Other'];

  return (
    <div className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-5xl mx-auto w-full">

      {/* Page Header */}
      <div className="animate-fade-in-up pb-6 border-b border-white/5">
        <div className="flex items-center space-x-2.5 mb-2">
          <div className="p-1.5 rounded-lg bg-brand-500/15 border border-brand-500/20">
            <Wand2 size={14} className="text-brand-400" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-400/70 font-mono">Brand Configuration</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
          Identity{' '}
          <span className="gradient-text-vibrant">Configurator</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1.5">
          Configure visual themes and brand parameters. Values are parsed in real-time by the AI generator.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="animate-fade-in-up flex items-start space-x-3 p-4 rounded-2xl bg-red-500/8 border border-red-500/20 text-red-300">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold font-display mb-0.5">Generation Error</p>
            <p className="text-xs text-red-400/80">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Step 1: General Profile */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6 animate-fade-in-up delay-100">
          <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
            <div className="w-7 h-7 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center">
              <span className="text-xs font-black text-brand-400 font-display">01</span>
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest font-display">General Profile</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
                Brand Name <span className="text-brand-500">*</span>
              </label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. LunarPay"
                className="w-full px-4 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
                Business Type
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-brand-darkCard border border-white/8 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans cursor-pointer"
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind} className="bg-brand-darkCard">{ind}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
                Target Audience
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Young professionals"
                className="w-full px-4 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.15em] font-display block">
              Website Goal
            </label>
            <input
              type="text"
              value={websiteGoal}
              onChange={(e) => setWebsiteGoal(e.target.value)}
              placeholder="e.g. Convert high-quality inquiries, Showcase visual design assets..."
              className="w-full px-4 py-3.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 focus:border-brand-500 focus:bg-brand-500/5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-sans placeholder:text-gray-700"
            />
          </div>
        </div>

        {/* Step 2: Vibe Selection */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6 animate-fade-in-up delay-200">
          <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
            <div className="w-7 h-7 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center">
              <span className="text-xs font-black text-brand-400 font-display">02</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest font-display">Brand Aesthetic Vibe</h3>
            </div>
            <span className="ml-auto text-[10px] text-gray-600 font-display">Selected: <strong className="text-brand-300">{brandVibe}</strong></span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {vibesList.map((vb) => {
              const VibeIcon = vb.icon;
              const isSelected = brandVibe === vb.name;

              return (
                <button
                  key={vb.name}
                  type="button"
                  onClick={() => setBrandVibe(vb.name)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative flex flex-col justify-between h-32 select-none group bg-gradient-to-br
                    ${isSelected
                      ? `${vb.accent} ring-1 ring-brand-500/30 shadow-brand-sm`
                      : 'from-white/3 to-white/3 border-white/6 hover:border-white/12 hover:from-white/6 hover:to-white/4'
                    }
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center shadow-brand-sm">
                      <Check size={10} strokeWidth={3} className="text-white" />
                    </div>
                  )}

                  <div className={`p-2 rounded-lg bg-white/5 border border-white/8 w-fit ${vb.color} ${isSelected ? 'bg-white/10' : 'group-hover:bg-white/8'} transition-colors`}>
                    <VibeIcon size={14} strokeWidth={2} />
                  </div>

                  <div>
                    <span className="font-display font-bold text-sm text-white block leading-tight">{vb.name}</span>
                    <p className="text-[9px] text-gray-500 leading-tight mt-0.5 font-sans">{vb.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Color Tones */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6 animate-fade-in-up delay-300">
          <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
            <div className="w-7 h-7 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center">
              <span className="text-xs font-black text-brand-400 font-display">03</span>
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest font-display">Preferred Color Mood</h3>
            <span className="ml-auto text-[10px] text-gray-600 font-display">Selected: <strong className="text-brand-300">{preferredColors}</strong></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {colorsList.map((c) => {
              const isSelected = preferredColors === c.name;

              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setPreferredColors(c.name)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 text-left relative flex items-center space-x-3 select-none group
                    ${isSelected
                      ? 'bg-brand-600/10 border-brand-500/30 ring-1 ring-brand-500/20'
                      : 'bg-white/3 border-white/6 hover:border-white/12 hover:bg-white/6'
                    }
                  `}
                >
                  {/* Gradient swatch */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.preview} border border-white/10 flex-shrink-0 shadow-md`} />

                  <div className="flex-1 min-w-0">
                    <span className="font-display font-semibold text-xs text-white block">{c.name}</span>
                    <span className="text-[9px] text-gray-600 block mt-0.5 leading-tight">{c.desc}</span>
                  </div>

                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
                      <Check size={8} strokeWidth={3} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Footer */}
        <div className="glass-card p-5 rounded-2xl border-white/5 flex items-center justify-between animate-fade-in-up delay-400">
          <div className="space-y-0.5">
            <span className="text-[10px] text-gray-600 font-display block">
              Vibe: <strong className="text-brand-300">{brandVibe}</strong>
              {' '}· Palette: <strong className="text-brand-300">{preferredColors}</strong>
            </span>
            <span className="text-[9px] text-gray-600">AI will generate your brand kit using these parameters</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 active:scale-95 text-sm font-bold font-display text-white tracking-wide shadow-brand-md hover:shadow-brand-lg transition-all duration-300 btn-glow border border-brand-500/20 disabled:opacity-50 disabled:pointer-events-none"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles size={15} />
                <span>Generate Brand Kit</span>
                <ChevronRight size={14} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateMoodboard;
