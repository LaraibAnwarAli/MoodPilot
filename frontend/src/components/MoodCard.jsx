import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trash2, Tag, Briefcase } from 'lucide-react';

const MoodCard = ({ moodboard, onDelete }) => {
  const { id, brand_name, brand_vibe, business_type, generated_palette } = moodboard;

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete the moodboard for "${brand_name}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div class="glass-card glass-card-hover p-6 rounded-2xl border-white/5 flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Glow highlight */}
      <div class="absolute inset-0 bg-gradient-to-tr from-brand-600/0 via-brand-600/0 to-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      <div>
        {/* Title & Delete Action */}
        <div class="flex items-start justify-between mb-4">
          <h4 class="font-display font-bold text-lg text-white group-hover:text-brand-200 transition-colors tracking-tight truncate pr-2">
            {brand_name}
          </h4>
          <button 
            onClick={handleDelete}
            title="Delete this moodboard"
            class="p-1.5 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Metatags */}
        <div class="flex flex-wrap gap-2 mb-6">
          <span class="flex items-center text-[10px] text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-display">
            <Tag size={10} class="mr-1 text-brand-500" />
            {brand_vibe}
          </span>
          <span class="flex items-center text-[10px] text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-display">
            <Briefcase size={10} class="mr-1 text-brand-500" />
            {business_type}
          </span>
        </div>

        {/* Color Palette Stripes */}
        <div class="flex h-8 w-full rounded-lg overflow-hidden border border-white/10 mb-6">
          {Array.isArray(generated_palette) && generated_palette.map((color, index) => (
            <div 
              key={index} 
              class="h-full flex-1 relative group/color cursor-pointer"
              style={{ backgroundColor: color.hex }}
              title={`${color.name}: ${color.hex}`}
            >
              {/* Color hex tooltip */}
              <span class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-1.5 py-0.5 bg-black/85 text-[8px] text-white rounded opacity-0 group-hover/color:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-mono">
                {color.hex}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <Link 
        to={`/moodboards/${id}`} 
        class="mt-auto inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-brand-600 hover:text-white border border-white/10 hover:border-brand-500 text-xs font-semibold text-gray-300 font-display transition-all duration-300"
      >
        <span>Explore Brand Kit</span>
        <ArrowRight size={14} class="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default MoodCard;
