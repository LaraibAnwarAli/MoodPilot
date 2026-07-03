import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Sparkles, Palette, ChevronRight, AlertCircle, Layout, Crown, Leaf, Zap, Clock, ShieldAlert, Cpu, Heart, Check, HelpCircle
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
    { name: 'Minimalist', desc: 'Negative space, geometric layouts, thin borders.', icon: Layout, color: 'text-gray-400' },
    { name: 'Bold', desc: 'Oversized text, heavy outlines, striking contrasts.', icon: Sparkles, color: 'text-yellow-400' },
    { name: 'Organic', desc: 'Sustainable palettes, rounded elements, soft shadows.', icon: Leaf, color: 'text-green-400' },
    { name: 'Luxury', desc: 'Sophisticated typography, gold details, dark elegance.', icon: Crown, color: 'text-yellow-600' },
    { name: 'Energetic', desc: 'Glow borders, fast diagonals, neon accents.', icon: Zap, color: 'text-orange-400' },
    { name: 'Vintage', desc: 'Heritage serifs, paper textures, classic look.', icon: Clock, color: 'text-amber-700' },
    { name: 'Futuristic', desc: 'Cosmic grid lines, tech styling, cyber vibes.', icon: Cpu, color: 'text-cyan-400' }
  ];

  const colorsList = [
    { name: 'Warm', preview: 'bg-gradient-to-r from-red-500 to-amber-500', desc: 'Red, terracotta, sand' },
    { name: 'Cool', preview: 'bg-gradient-to-r from-indigo-500 to-cyan-500', desc: 'Indigo, slate, ice blue' },
    { name: 'Pastel', preview: 'bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300', desc: 'Lavender, cream, blush' },
    { name: 'Vibrant', preview: 'bg-gradient-to-r from-pink-500 via-brand-500 to-cyan-400', desc: 'Bright neons, rich accents' },
    { name: 'Dark', preview: 'bg-gradient-to-r from-gray-900 to-brand-darkBg', desc: 'Deep obsidian, dark metal' },
    { name: 'Earth-Tones', preview: 'bg-gradient-to-r from-amber-800 to-green-800', desc: 'Sage, olive, forest brown' },
    { name: 'Monochrome', preview: 'bg-gradient-to-r from-black via-gray-500 to-white', desc: 'Pure greys, black, white' }
  ];

  const industries = ['Tech & SaaS', 'Creative Agency', 'E-commerce & Retail', 'Wellness & Health', 'Food & Beverage', 'Portfolio & Blog', 'Other'];

  return (
    <div class="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-5xl mx-auto w-full">
      {/* Title Header */}
      <div class="pb-6 border-b border-white/5">
        <h2 class="font-display font-bold text-2xl md:text-3xl text-white tracking-tight flex items-center space-x-2">
          <span>Identity Configurator</span>
        </h2>
        <p class="text-xs text-gray-400">Configure visual themes and brand parameters. Values are parsed in real-time by the generator.</p>
      </div>

      {/* Error Callout */}
      {error && (
        <div class="flex items-center space-x-2.5 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200 text-xs">
          <AlertCircle size={18} class="flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Interactive Form */}
      <form onSubmit={handleSubmit} class="space-y-8">
        
        {/* Step 1: Text Inputs */}
        <div class="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6">
          <h4 class="text-sm font-semibold text-brand-200 uppercase tracking-widest font-display pb-3 border-b border-white/5">
            01. General Profile
          </h4>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Brand Name */}
            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
                Brand Name
              </label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. LunarPay"
                class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              />
            </div>

            {/* Business Industry */}
            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
                Business Type
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                class="w-full px-4 py-3.5 rounded-xl bg-brand-darkCard border border-white/10 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            {/* Target Audience */}
            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
                Target Audience
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Young professionals, Eco-buyers"
                class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              />
            </div>
          </div>

          {/* Website Goal */}
          <div class="space-y-1">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
              Website Goal
            </label>
            <input
              type="text"
              value={websiteGoal}
              onChange={(e) => setWebsiteGoal(e.target.value)}
              placeholder="e.g. Convert high-quality inquiries, Highlight visual design assets"
              class="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
            />
          </div>
        </div>

        {/* Step 2: Vibe Grid Selection */}
        <div class="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6">
          <h4 class="text-sm font-semibold text-brand-200 uppercase tracking-widest font-display pb-3 border-b border-white/5">
            02. Brand Aesthetic Vibe
          </h4>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vibesList.map((vb) => {
              const VibeIcon = vb.icon;
              const isSelected = brandVibe === vb.name;

              return (
                <div
                  key={vb.name}
                  onClick={() => setBrandVibe(vb.name)}
                  class={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative flex flex-col justify-between h-36 select-none group
                    ${isSelected 
                      ? 'bg-brand-600/10 border-brand-500 ring-2 ring-brand-500/20 shadow-lg shadow-brand-500/5' 
                      : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                    }
                  `}
                >
                  {/* Select status check */}
                  {isSelected && (
                    <span class="absolute top-4 right-4 p-1 rounded-full bg-brand-500 text-white shadow-md">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}

                  <div class={`p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit ${vb.color}`}>
                    <VibeIcon size={16} />
                  </div>

                  <div class="space-y-1">
                    <span class="font-display font-bold text-sm text-white block">
                      {vb.name}
                    </span>
                    <p class="text-[10px] text-gray-400 leading-relaxed font-sans block">
                      {vb.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Color Tones Grid Selection */}
        <div class="glass-card p-6 md:p-8 rounded-3xl border-white/5 space-y-6">
          <h4 class="text-sm font-semibold text-brand-200 uppercase tracking-widest font-display pb-3 border-b border-white/5">
            03. Preferred Color Mood
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {colorsList.map((c) => {
              const isSelected = preferredColors === c.name;

              return (
                <div
                  key={c.name}
                  onClick={() => setPreferredColors(c.name)}
                  class={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 text-left relative flex items-center space-x-3 select-none
                    ${isSelected 
                      ? 'bg-brand-600/10 border-brand-500 ring-2 ring-brand-500/20' 
                      : 'bg-white/5 border-white/5 hover:border-white/10'
                    }
                  `}
                >
                  {/* Color preview swatch dot */}
                  <div class={`w-5 h-5 rounded-full ${c.preview} border border-white/15 flex-shrink-0`}></div>
                  
                  <div class="flex-1 min-w-0">
                    <span class="font-display font-semibold text-xs text-white block truncate">
                      {c.name}
                    </span>
                    <span class="text-[9px] text-gray-500 block truncate">
                      {c.desc}
                    </span>
                  </div>

                  {isSelected && (
                    <span class="p-0.5 rounded-full bg-brand-500 text-white shadow flex-shrink-0">
                      <Check size={8} strokeWidth={3} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Generate Button Wrapper */}
        <div class="glass-card p-5 rounded-2xl border-white/5 flex items-center justify-between">
          <span class="text-[10px] text-gray-500">
            Selected Vibe: <strong class="text-brand-200 font-medium">{brandVibe}</strong> & Color Mood: <strong class="text-brand-200 font-medium">{preferredColors}</strong>
          </span>

          <button
            type="submit"
            disabled={submitting}
            class="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-xs font-semibold font-display text-white tracking-wide shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all border border-brand-500/20 disabled:opacity-50"
          >
            {submitting ? (
              <div class="flex items-center space-x-2">
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Compiling metrics...</span>
              </div>
            ) : (
              <>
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
