import React, { useState } from 'react';
import { Copy, Check, Eye } from 'lucide-react';

// Helper function to calculate relative luminance of a hex color
const getLuminance = (hex) => {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

// Helper function to calculate contrast ratio between two colors
const getContrastRatio = (lum1, lum2) => {
  const l1 = Math.max(lum1, lum2);
  const l2 = Math.min(lum1, lum2);
  return (l1 + 0.05) / (l2 + 0.05);
};

// Evaluates WCAG compliance details
const checkAccessibility = (hex) => {
  try {
    const colorLum = getLuminance(hex);
    const whiteLum = 1.0;
    const darkTextLum = getLuminance('#111827'); // Very dark gray

    const contrastWithWhite = getContrastRatio(colorLum, whiteLum);
    const contrastWithDark = getContrastRatio(colorLum, darkTextLum);

    // Determine the best text color overlay
    const bestTextColor = contrastWithWhite > contrastWithDark ? '#FFFFFF' : '#111827';
    const maxContrast = Math.max(contrastWithWhite, contrastWithDark);

    let rating = 'Fail';
    if (maxContrast >= 7.0) rating = 'AAA Pass';
    else if (maxContrast >= 4.5) rating = 'AA Pass';
    else if (maxContrast >= 3.0) rating = 'Large Text AA';

    return {
      bestTextColor,
      contrast: maxContrast.toFixed(1),
      rating,
      contrastWithWhite: contrastWithWhite.toFixed(1),
      contrastWithDark: contrastWithDark.toFixed(1)
    };
  } catch (err) {
    return { bestTextColor: '#FFFFFF', contrast: '0.0', rating: 'N/A' };
  }
};

const ColorPalette = ({ colors }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (hex, index) => {
    navigator.clipboard.writeText(hex);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!colors || !Array.isArray(colors)) {
    return <p class="text-gray-400 text-sm italic">No color scheme generated.</p>;
  }

  return (
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
      {colors.map((color, index) => {
        const isCopied = copiedIndex === index;
        const access = checkAccessibility(color.hex);
        const isLightText = access.bestTextColor === '#FFFFFF';

        return (
          <div 
            key={index} 
            class="glass-card rounded-3xl overflow-hidden border-white/5 flex flex-col h-full group relative shadow-lg"
          >
            {/* Color Swatch Canvas */}
            <div 
              class="h-32 w-full relative transition-all duration-300 group-hover:h-36 flex flex-col justify-between p-4 cursor-pointer"
              style={{ backgroundColor: color.hex }}
              onClick={() => copyToClipboard(color.hex, index)}
            >
              {/* Copy Status Notification */}
              <div 
                class="self-end p-1.5 rounded-lg bg-black/35 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: access.bestTextColor }}
              >
                {isCopied ? <Check size={14} class="text-green-400" /> : <Copy size={14} />}
              </div>

              {/* Swatch Internal Indicator Badge */}
              <div class="flex items-center justify-between w-full mt-auto">
                <span 
                  class="font-mono text-xs font-bold tracking-widest bg-black/20 px-2 py-0.5 rounded-md backdrop-blur-[2px]" 
                  style={{ color: access.bestTextColor }}
                >
                  {color.hex}
                </span>

                {/* WCAG Compliance Badge */}
                <span 
                  class={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                    access.rating.includes('AAA') 
                      ? 'bg-green-500/25 border border-green-400/30 text-green-300' 
                      : access.rating.includes('AA')
                      ? 'bg-blue-500/25 border border-blue-400/30 text-blue-300'
                      : 'bg-yellow-500/20 border border-yellow-400/30 text-yellow-300'
                  }`}
                >
                  {access.rating}
                </span>
              </div>
            </div>

            {/* Typography Labels */}
            <div class="p-4 flex-1 flex flex-col justify-between space-y-1.5">
              <div>
                <span class="text-[9px] uppercase tracking-wider font-semibold text-brand-200 block">
                  {color.name}
                </span>
                <p class="text-[10px] text-gray-400 leading-normal pt-1.5 border-t border-white/5">
                  {color.role}
                </p>
              </div>

              {/* Contrast Diagnostics */}
              <div class="pt-2 border-t border-white/5 flex items-center justify-between text-[8px] text-gray-500 font-mono">
                <span>Contrast Ratio:</span>
                <span class="text-gray-400 font-bold">{access.contrast}:1 ({isLightText ? 'White' : 'Dark'} overlay)</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ColorPalette;
