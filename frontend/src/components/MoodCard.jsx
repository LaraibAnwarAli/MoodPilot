import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Trash2, Tag, Briefcase, Sparkles } from 'lucide-react';

const vibeColors = {
  Minimalist: 'from-gray-600/20 to-gray-700/20 border-gray-500/20 text-gray-300',
  Bold: 'from-yellow-600/20 to-orange-600/20 border-yellow-500/20 text-yellow-300',
  Organic: 'from-green-600/20 to-emerald-600/20 border-green-500/20 text-green-300',
  Luxury: 'from-yellow-700/20 to-amber-600/20 border-yellow-600/20 text-amber-300',
  Energetic: 'from-orange-600/20 to-red-600/20 border-orange-500/20 text-orange-300',
  Vintage: 'from-amber-800/20 to-yellow-700/20 border-amber-700/20 text-amber-400',
  Futuristic: 'from-cyan-600/20 to-blue-600/20 border-cyan-500/20 text-cyan-300',
};

const MoodCard = ({ moodboard, onDelete }) => {
  const { id, brand_name, brand_vibe, business_type, generated_palette } = moodboard;

  const vibeStyle = vibeColors[brand_vibe] || 'from-brand-600/20 to-indigo-600/20 border-brand-500/20 text-brand-300';
  const paletteColors = Array.isArray(generated_palette) ? generated_palette : [];

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm(`Delete the moodboard for "${brand_name}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div className="glass-card glass-card-hover rounded-3xl border-white/5 flex flex-col overflow-hidden group relative animate-fade-in-up">
      {/* Palette stripe header */}
      <div className="relative h-16 w-full flex overflow-hidden">
        {paletteColors.length > 0 ? (
          paletteColors.map((color, index) => (
            <div
              key={index}
              className="color-swatch flex-1 h-full"
              style={{ backgroundColor: color.hex }}
              title={`${color.name}: ${color.hex}`}
            />
          ))
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-brand-900/50 via-brand-700/30 to-indigo-900/50" />
        )}

        {/* Overlay gradient at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-darkCard/80 via-transparent to-transparent" />

        {/* Delete button */}
        <button
          onClick={handleDelete}
          title="Delete moodboard"
          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/40 backdrop-blur-sm text-white/60 hover:text-red-400 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 transition-all duration-200 opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={13} />
        </button>

        {/* Brand vibe badge */}
        <div className={`absolute bottom-2 left-3 flex items-center space-x-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider font-display bg-gradient-to-r border ${vibeStyle} backdrop-blur-sm`}>
          <Sparkles size={8} />
          <span>{brand_vibe}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1 space-y-4">
        {/* Brand name */}
        <div>
          <h4 className="font-display font-bold text-lg text-white group-hover:text-brand-200 transition-colors tracking-tight leading-tight truncate">
            {brand_name}
          </h4>
          <div className="flex items-center space-x-1 mt-1">
            <Briefcase size={10} className="text-gray-500" />
            <span className="text-[10px] text-gray-500 uppercase tracking-wide font-display">{business_type}</span>
          </div>
        </div>

        {/* Color hex swatches */}
        {paletteColors.length > 0 && (
          <div className="flex items-center space-x-2">
            {paletteColors.slice(0, 5).map((color, i) => (
              <div
                key={i}
                className="group/swatch relative"
                title={`${color.name}: ${color.hex}`}
              >
                <div
                  className="w-7 h-7 rounded-lg border-2 border-white/10 hover:border-white/30 transition-all cursor-pointer hover:scale-110 shadow-md"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-black/90 text-[8px] text-white rounded font-mono opacity-0 group-hover/swatch:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                  {color.hex}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* CTA Link */}
        <Link
          to={`/moodboards/${id}`}
          className="mt-auto inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-brand-600/20 border border-white/8 hover:border-brand-500/30 text-xs font-semibold text-gray-300 hover:text-brand-200 font-display transition-all duration-300 group/btn"
        >
          <span>Explore Brand Kit</span>
          <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/0 via-transparent to-brand-400/0 group-hover:from-brand-600/3 group-hover:to-brand-400/3 transition-all duration-500 pointer-events-none rounded-3xl" />
    </div>
  );
};

export default MoodCard;
