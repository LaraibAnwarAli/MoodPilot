import React, { useEffect } from 'react';
import { Type, Info, CheckSquare } from 'lucide-react';

const BrandKitCard = ({ fontPairing, direction }) => {
  const headingFont = fontPairing?.heading_font || 'Outfit';
  const bodyFont = fontPairing?.body_font || 'Inter';
  const fontDescription = fontPairing?.description || 'Geometric sans-serif styling.';

  // Dynamically inject Google Fonts links into the document header
  useEffect(() => {
    if (headingFont || bodyFont) {
      const linkId = 'dynamic-brand-fonts';
      let linkElement = document.getElementById(linkId);
      
      if (!linkElement) {
        linkElement = document.createElement('link');
        linkElement.id = linkId;
        linkElement.rel = 'stylesheet';
        document.head.appendChild(linkElement);
      }
      
      const queryFonts = [];
      if (headingFont) queryFonts.push(`${headingFont.replace(/\s+/g, '+')}:wght@400;600;700;800`);
      if (bodyFont) queryFonts.push(`${bodyFont.replace(/\s+/g, '+')}:wght@400;500;600`);
      
      linkElement.href = `https://fonts.googleapis.com/css2?family=${queryFonts.map(f => `family=${f}`).join('&')}&display=swap`;
    }
  }, [headingFont, bodyFont]);

  return (
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Font Pairing Showcase */}
      <div class="glass-card p-6 rounded-2xl border-white/5 space-y-6">
        <div class="flex items-center space-x-3 pb-4 border-b border-white/5">
          <div class="p-2 rounded-lg bg-brand-600/20 text-brand-200">
            <Type size={20} />
          </div>
          <div>
            <h4 class="font-display font-bold text-white text-base tracking-tight">Typography Pairing</h4>
            <p class="text-[10px] text-gray-400">Google Fonts loaded dynamically</p>
          </div>
        </div>

        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span class="text-[9px] uppercase tracking-wider text-brand-200 font-semibold">Heading Style — {headingFont}</span>
            <p class="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: headingFont }}>
              Sphinx of black quartz, judge my vow.
            </p>
          </div>

          <div class="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
            <span class="text-[9px] uppercase tracking-wider text-brand-200 font-semibold">Body Style — {bodyFont}</span>
            <p class="text-sm text-gray-300 leading-relaxed" style={{ fontFamily: bodyFont }}>
              The quick brown fox jumps over the lazy dog. Designers use this text to check letter alignments, weights, and reading comfort.
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-2.5 text-xs text-gray-400 bg-white/5 p-3.5 rounded-xl border border-white/5">
          <Info size={16} class="text-brand-500 flex-shrink-0 mt-0.5" />
          <p class="leading-relaxed">{fontDescription}</p>
        </div>
      </div>

      {/* Visual Direction Details */}
      <div class="glass-card p-6 rounded-2xl border-white/5 space-y-6 flex flex-col justify-between">
        <div class="space-y-4">
          <div class="flex items-center space-x-3 pb-4 border-b border-white/5">
            <div class="p-2 rounded-lg bg-brand-600/20 text-brand-200">
              <CheckSquare size={20} />
            </div>
            <div>
              <h4 class="font-display font-bold text-white text-base tracking-tight">Creative Guidelines</h4>
              <p class="text-[10px] text-gray-400">Design systems and visual rules</p>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <span class="text-[10px] uppercase tracking-wider text-brand-200 font-semibold">Design Architecture</span>
              <p class="text-xs text-gray-300 leading-relaxed">{direction || 'No custom visual instructions generated yet.'}</p>
            </div>

            <div class="space-y-1">
              <span class="text-[10px] uppercase tracking-wider text-brand-200 font-semibold">Asset Guidelines</span>
              <ul class="list-disc pl-4 text-xs text-gray-400 space-y-1">
                <li>High-resolution JPGs for background imagery with subtle blur values.</li>
                <li>Clean outline SVG vector graphics for functional icon sets.</li>
                <li>CSS backdrop filters for cards and dropdown items to enhance depth.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="text-[10px] text-gray-500 pt-4 border-t border-white/5">
          Generated via MoodPilot Brand Identity Engine v1.0.0
        </div>
      </div>
    </div>
  );
};

export default BrandKitCard;
