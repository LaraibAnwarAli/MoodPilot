import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ColorPalette from '../components/ColorPalette';
import BrandKitCard from '../components/BrandKitCard';
import { 
  ArrowLeft, Trash2, Copy, Check, FileSignature, AlertCircle, LayoutGrid, Eye, Code, Terminal, Layers, ArrowUpRight, CheckCircle2 
} from 'lucide-react';

const MoodboardDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [moodboard, setMoodboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Navigation tabs state control
  const [activeTab, setActiveTab] = useState('guide'); // 'guide' | 'preview' | 'export'
  const [copiedText, setCopiedText] = useState('');

  const fetchMoodboard = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/moodboards/${id}`);
      setMoodboard(response.data.moodboard);
    } catch (err) {
      console.error('[Moodboard Details] Error fetching kit details:', err);
      setError(err.response?.data?.error || 'Failed to retrieve moodboard details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoodboard();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to permanently delete the brand kit for "${moodboard?.brand_name}"?`)) {
      return;
    }

    try {
      await api.delete(`/moodboards/${id}`);
      navigate('/');
    } catch (err) {
      console.error('[Moodboard Details] Delete failed:', err);
      alert('Failed to delete the selected moodboard.');
    }
  };

  const copyTextUtility = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  if (loading) {
    return (
      <div class="flex-1 flex items-center justify-center p-8 bg-brand-darkBg text-gray-200">
        <div class="flex flex-col items-center space-y-4">
          <div class="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p class="font-display text-sm text-gray-400">Loading brand identity metrics...</p>
        </div>
      </div>
    );
  }

  if (error || !moodboard) {
    return (
      <div class="flex-1 p-6 md:p-8 space-y-4 max-w-xl mx-auto flex flex-col justify-center items-center text-center">
        <AlertCircle size={48} class="text-red-400" />
        <h4 class="font-display font-semibold text-lg text-white">Identity Kit Missing</h4>
        <p class="text-xs text-gray-400">{error || 'The requested brand kit does not exist or you do not have permission to view it.'}</p>
        <Link to="/" class="mt-4 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 hover:bg-white/10 transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const { brand_name, brand_vibe, business_type, generated_palette, font_pairing } = moodboard;
  
  // Design system constants mapping
  const primaryHex = generated_palette[0]?.hex || '#8b5cf6';
  const secondaryHex = generated_palette[1]?.hex || '#06b6d4';
  const bgHex = generated_palette[2]?.hex || '#090810';
  const cardHex = generated_palette[3]?.hex || '#13111c';
  const textHex = generated_palette[4]?.hex || '#f3f4f6';

  // Config snippets generators
  const tailwindSnippet = `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '${primaryHex}',
          accent: '${secondaryHex}',
          bg: '${bgHex}',
          card: '${cardHex}',
          text: '${textHex}',
        }
      },
      fontFamily: {
        heading: ['${font_pairing?.heading_font || 'Outfit'}', 'sans-serif'],
        body: ['${font_pairing?.body_font || 'Inter'}', 'sans-serif'],
      }
    }
  }
}`;

  const cssVariablesSnippet = `:root {
  --color-primary: ${primaryHex};
  --color-accent: ${secondaryHex};
  --color-background: ${bgHex};
  --color-card: ${cardHex};
  --color-text: ${textHex};
  --font-heading: '${font_pairing?.heading_font || 'Outfit'}', sans-serif;
  --font-body: '${font_pairing?.body_font || 'Inter'}', sans-serif;
}`;

  const figmaJsonSnippet = JSON.stringify({
    name: brand_name,
    vibe: brand_vibe,
    tokens: {
      color: {
        primary: { value: primaryHex, type: 'color' },
        accent: { value: secondaryHex, type: 'color' },
        background: { value: bgHex, type: 'color' },
        card: { value: cardHex, type: 'color' },
        text: { value: textHex, type: 'color' }
      },
      font: {
        heading: { value: font_pairing?.heading_font || 'Outfit', type: 'fontFamily' },
        body: { value: font_pairing?.body_font || 'Inter', type: 'fontFamily' }
      }
    }
  }, null, 2);

  return (
    <div class="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
      {/* Top Breadcrumb Navigation */}
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
        <div class="space-y-2">
          <Link 
            to="/" 
            class="inline-flex items-center space-x-1.5 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Dashboard</span>
          </Link>
          <h2 class="font-display font-bold text-3xl text-white tracking-tight">
            {brand_name} Brand Guide
          </h2>
          <p class="text-xs text-gray-400">
            Design blueprint configured for a <strong class="text-brand-200">{brand_vibe}</strong> {business_type} aesthetic.
          </p>
        </div>

        {/* Action Buttons */}
        <div class="flex items-center space-x-3 self-start md:self-auto">
          <Link
            to={`/brief-generator?moodboard_id=${id}`}
            class="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-xs font-semibold font-display text-white tracking-wide shadow-lg border border-brand-500/20 transition-all"
          >
            <FileSignature size={14} />
            <span>Structure Proposal</span>
          </Link>
          <button
            onClick={handleDelete}
            class="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/30 transition-all active:scale-95 animate-pulse"
            title="Delete Brand Kit"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Segment 1: Color Swatch Panel */}
      <div class="space-y-4">
        <h3 class="font-display font-bold text-lg text-white tracking-tight">
          Palette Swatches
        </h3>
        <ColorPalette colors={moodboard.generated_palette} />
      </div>

      {/* Navigation Tab Controllers */}
      <div class="flex border-b border-white/5 space-x-6 text-sm font-medium font-display">
        <button
          onClick={() => setActiveTab('guide')}
          class={`pb-3 border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'guide' 
              ? 'border-brand-500 text-brand-200' 
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <LayoutGrid size={16} />
          <span>Style Guide</span>
        </button>

        <button
          onClick={() => setActiveTab('preview')}
          class={`pb-3 border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'preview' 
              ? 'border-brand-500 text-brand-200' 
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Eye size={16} />
          <span>Interactive Preview</span>
        </button>

        <button
          onClick={() => setActiveTab('export')}
          class={`pb-3 border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'export' 
              ? 'border-brand-500 text-brand-200' 
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Code size={16} />
          <span>Developer Exports</span>
        </button>
      </div>

      {/* Tab Content 1: General Styling Guide */}
      {activeTab === 'guide' && (
        <div class="space-y-8 animate-fadeIn">
          {/* Typography Pairings */}
          <div class="space-y-4">
            <h4 class="font-display font-bold text-base text-white tracking-tight">Creative Guidelines & Typography</h4>
            <BrandKitCard 
              fontPairing={moodboard.font_pairing} 
              direction={moodboard.design_direction} 
            />
          </div>

          {/* Suggested Structure */}
          <div class="space-y-4">
            <h4 class="font-display font-bold text-base text-white tracking-tight">Suggested Website Hierarchy</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.isArray(moodboard.website_sections) && moodboard.website_sections.map((section, idx) => (
                <div key={idx} class="glass-card p-5 rounded-2xl border-white/5 space-y-2 relative overflow-hidden group">
                  <span class="absolute top-4 right-4 text-[9px] font-semibold text-gray-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 font-mono">
                    0{idx + 1}
                  </span>
                  <h5 class="font-display font-semibold text-white text-sm tracking-tight pr-14 group-hover:text-brand-200 transition-colors">
                    {section.name}
                  </h5>
                  <p class="text-xs text-gray-400 leading-relaxed pt-1">
                    {section.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Live Website Mockup Preview Canvas */}
      {activeTab === 'preview' && (
        <div class="space-y-6 animate-fadeIn">
          <div class="flex items-center justify-between pb-2">
            <div>
              <h4 class="font-display font-bold text-base text-white">Live Mockup Preview</h4>
              <p class="text-xs text-gray-400">Real-time simulation mapping generated parameters to an interactive wireframe layout.</p>
            </div>
          </div>

          {/* Interactive Website Preview Shell */}
          <div 
            class="w-full rounded-3xl border border-white/10 overflow-hidden shadow-2xl transition-all duration-300"
            style={{ backgroundColor: bgHex }}
          >
            {/* Mock browser top header */}
            <div class="px-5 py-3.5 bg-black/40 border-b border-white/5 flex items-center space-x-2">
              <div class="flex space-x-1.5">
                <span class="w-3 h-3 rounded-full bg-red-500/40"></span>
                <span class="w-3 h-3 rounded-full bg-yellow-500/40"></span>
                <span class="w-3 h-3 rounded-full bg-green-500/40"></span>
              </div>
              <div class="bg-black/30 rounded-lg px-4 py-1 text-[10px] text-gray-500 font-mono max-w-sm w-full select-none truncate">
                https://{brand_name.toLowerCase().replace(/\s+/g, '')}.com
              </div>
            </div>

            {/* Simulated Live Web Content */}
            <div class="p-6 md:p-10 space-y-12">
              
              {/* Mock Navigation Header */}
              <div class="flex items-center justify-between py-2.5 border-b border-white/10">
                <span class="font-display font-extrabold text-sm tracking-tight" style={{ fontFamily: font_pairing?.heading_font, color: textHex }}>
                  🧭 {brand_name}
                </span>

                <div class="flex items-center space-x-4 text-xs font-medium" style={{ color: textHex, opacity: 0.8 }}>
                  <span class="cursor-pointer hover:opacity-100">Features</span>
                  <span class="cursor-pointer hover:opacity-100">Pricing</span>
                  <span class="cursor-pointer hover:opacity-100">About</span>
                  <button 
                    class="px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-transform active:scale-95"
                    style={{ backgroundColor: primaryHex, color: isLight(primaryHex) ? '#111827' : '#FFFFFF' }}
                  >
                    Launch
                  </button>
                </div>
              </div>

              {/* Mock Hero Area */}
              <div class="py-8 flex flex-col items-center text-center space-y-5 max-w-2xl mx-auto">
                <span 
                  class="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                  style={{ color: secondaryHex, borderColor: `${secondaryHex}35`, backgroundColor: `${secondaryHex}10` }}
                >
                  🚀 Now Launching
                </span>

                <h1 
                  class="text-4xl md:text-5xl font-extrabold tracking-tight" 
                  style={{ fontFamily: font_pairing?.heading_font, color: textHex }}
                >
                  Innovating the Future of {business_type}
                </h1>
                
                <p 
                  class="text-xs md:text-sm leading-relaxed max-w-lg" 
                  style={{ fontFamily: font_pairing?.body_font, color: textHex, opacity: 0.7 }}
                >
                  A premium workspace tailored to deliver modern solutions. Engineered to scale operations and optimize performance with aesthetic execution.
                </p>

                <div class="flex items-center space-x-3.5 pt-2">
                  <button 
                    class="px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all active:scale-95 shadow-md shadow-black/20"
                    style={{ backgroundColor: primaryHex, color: isLight(primaryHex) ? '#111827' : '#FFFFFF' }}
                  >
                    Get Started
                  </button>
                  <button 
                    class="px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all active:scale-95 bg-white/5 hover:bg-white/10 border border-white/10"
                    style={{ color: textHex }}
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Mock Core Features Grid */}
              <div class="space-y-4 pt-4">
                <div class="text-center space-y-1">
                  <h4 class="font-display font-bold text-lg" style={{ color: textHex, fontFamily: font_pairing?.heading_font }}>Core Offerings</h4>
                  <p class="text-[10px]" style={{ color: textHex, opacity: 0.6 }}>Engineered with premium structural visual guidelines</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[1, 2, 3].map((val) => (
                    <div 
                      key={val} 
                      class="p-5 rounded-2xl border"
                      style={{ backgroundColor: cardHex, borderColor: `${textHex}10` }}
                    >
                      <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono mb-3 bg-white/5" style={{ color: secondaryHex }}>
                        0{val}
                      </span>
                      <h5 class="text-xs font-bold font-display mb-1.5" style={{ color: textHex, fontFamily: font_pairing?.heading_font }}>
                        Variable Optimization {val}
                      </h5>
                      <p class="text-[10px]" style={{ color: textHex, opacity: 0.6, fontFamily: font_pairing?.body_font }}>
                        Streamline creative assets, dynamic colors, and text scales directly from your dashboard models.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: Design Tokens Exporters */}
      {activeTab === 'export' && (
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          
          {/* Exporter Block 1: Tailwind CSS */}
          <div class="glass-card p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[340px]">
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-white/5 pb-3">
                <span class="font-display font-bold text-sm text-white">Tailwind Extension</span>
                <button
                  onClick={() => copyTextUtility(tailwindSnippet, 'tailwind')}
                  class="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  title="Copy Tailwind Config snippet"
                >
                  {copiedText === 'tailwind' ? <CheckCircle2 size={16} class="text-green-400" /> : <Copy size={16} />}
                </button>
              </div>
              <pre class="p-3.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] text-gray-300 h-48 overflow-y-auto leading-relaxed select-all">
                {tailwindSnippet}
              </pre>
            </div>
            <p class="text-[9px] text-gray-500">Paste inside tailwind.config.js extension block.</p>
          </div>

          {/* Exporter Block 2: CSS Variables */}
          <div class="glass-card p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[340px]">
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-white/5 pb-3">
                <span class="font-display font-bold text-sm text-white">CSS Variables (:root)</span>
                <button
                  onClick={() => copyTextUtility(cssVariablesSnippet, 'css')}
                  class="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  title="Copy CSS variables snippet"
                >
                  {copiedText === 'css' ? <CheckCircle2 size={16} class="text-green-400" /> : <Copy size={16} />}
                </button>
              </div>
              <pre class="p-3.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] text-gray-300 h-48 overflow-y-auto leading-relaxed select-all">
                {cssVariablesSnippet}
              </pre>
            </div>
            <p class="text-[9px] text-gray-500">Place at top of index.css global variables block.</p>
          </div>

          {/* Exporter Block 3: Figma Tokens JSON */}
          <div class="glass-card p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[340px]">
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-white/5 pb-3">
                <span class="font-display font-bold text-sm text-white">Figma Tokens JSON</span>
                <button
                  onClick={() => copyTextUtility(figmaJsonSnippet, 'figma')}
                  class="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  title="Copy Figma JSON snippet"
                >
                  {copiedText === 'figma' ? <CheckCircle2 size={16} class="text-green-400" /> : <Copy size={16} />}
                </button>
              </div>
              <pre class="p-3.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] text-gray-300 h-48 overflow-y-auto leading-relaxed select-all">
                {figmaJsonSnippet}
              </pre>
            </div>
            <p class="text-[9px] text-gray-500">Import directly into Figma Tokens / Tokens Studio plugin.</p>
          </div>

        </div>
      )}

      {/* Layout Promo Bottom Panel */}
      <div class="glass-card p-6 md:p-8 rounded-3xl border-brand-500/10 bg-gradient-to-r from-brand-900/10 via-indigo-900/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-brand-500">
        <div class="space-y-2 text-center md:text-left">
          <h4 class="font-display font-bold text-lg text-white tracking-tight">Need a Client Proposal?</h4>
          <p class="text-xs text-gray-400 max-w-xl leading-relaxed">
            Convert your styling variables, typography metrics, and layout guidelines into an estimated pricing proposal brief.
          </p>
        </div>

        <Link
          to={`/brief-generator?moodboard_id=${id}`}
          class="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-xs font-semibold font-display text-white tracking-wide shadow-lg shadow-brand-500/10 border border-brand-500/20 whitespace-nowrap"
        >
          <FileSignature size={14} />
          <span>Structure Proposal Brief</span>
        </Link>
      </div>

    </div>
  );
};

// Accessibility helper function to calculate text light/dark overlay status
const isLight = (hex) => {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.5; // True means light color, use dark text
};

export default MoodboardDetails;
