import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import { 
  FileText, Copy, Check, Calendar, CheckSquare, Sparkles, AlertCircle, Layers, DollarSign, Clock, RefreshCw, ClipboardList 
} from 'lucide-react';

const BriefGenerator = () => {
  const [searchParams] = useSearchParams();
  const queryMoodboardId = searchParams.get('moodboard_id');

  const [moodboards, setMoodboards] = useState([]);
  const [selectedMoodboardId, setSelectedMoodboardId] = useState('');
  const [brief, setBrief] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingMoodboards, setFetchingMoodboards] = useState(true);
  
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Billing Calculator State
  const [hourlyRate, setHourlyRate] = useState(85);
  const [hoursPerWeek, setHoursPerWeek] = useState(25);
  const totalWeeks = 5; // Default project schedule weeks

  // Fetch all user moodboards for selection dropdown
  useEffect(() => {
    const loadMoodboards = async () => {
      try {
        setFetchingMoodboards(true);
        const response = await api.get('/moodboards');
        const list = response.data.moodboards || [];
        setMoodboards(list);
        
        if (queryMoodboardId) {
          setSelectedMoodboardId(queryMoodboardId);
        } else if (list.length > 0) {
          setSelectedMoodboardId(list[0].id.toString());
        }
      } catch (err) {
        console.error('[Brief Generator] Load moodboards failed:', err);
        setError('Failed to load brand selections. Verify backend availability.');
      } finally {
        setFetchingMoodboards(false);
      }
    };
    loadMoodboards();
  }, [queryMoodboardId]);

  const handleGenerateBrief = async (e) => {
    if (e) e.preventDefault();
    if (!selectedMoodboardId) {
      setError('Please select a brand guide.');
      return;
    }

    setLoading(true);
    setError('');
    setBrief(null);
    
    try {
      const response = await api.post('/briefs/generate', {
        moodboard_id: parseInt(selectedMoodboardId)
      });
      setBrief(response.data.brief);
    } catch (err) {
      console.error('[Brief Generator] Generate brief error:', err);
      setError(err.response?.data?.error || 'Failed to generate proposal brief.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedMoodboardId && queryMoodboardId && moodboards.length > 0) {
      handleGenerateBrief();
    }
  }, [selectedMoodboardId, moodboards]);

  // Compute calculated budget details
  const projectCost = totalWeeks * hoursPerWeek * hourlyRate;
  const formattedCost = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(projectCost);

  // Dynamically inject billing details into proposal text on the fly
  const getDynamicProposalText = () => {
    if (!brief) return '';
    const text = brief.proposal_text;
    const insertion = `Estimated Budget & Valuation:
-------------------------------------------
- Project Schedule: ${totalWeeks} Weeks
- Effort Rate: ${hoursPerWeek} hours/week at $${hourlyRate}/hour
- Total Estimated Project Value: ${formattedCost}

This budget includes design asset creation, React components layout adjustments, and database structure connections.`;

    if (text.includes('Warm regards,')) {
      return text.replace('Warm regards,', `${insertion}\n\nWarm regards,`);
    }
    return `${text}\n\n${insertion}`;
  };

  const copyProposalText = () => {
    const textToCopy = getDynamicProposalText();
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div class="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-6xl mx-auto w-full">
      {/* Title Header */}
      <div class="pb-6 border-b border-white/5">
        <h2 class="font-display font-bold text-2xl md:text-3xl text-white tracking-tight flex items-center space-x-2">
          <span>Brief & Proposal Engine</span>
        </h2>
        <p class="text-xs text-gray-400">Select an active brand visual model to generate client-ready project schedules and cover letters.</p>
      </div>

      {/* Select Brand Guide Controls */}
      <div class="glass-card p-6 rounded-3xl border-white/5 space-y-4">
        <form onSubmit={handleGenerateBrief} class="flex flex-col sm:flex-row items-end gap-4">
          <div class="flex-1 space-y-1.5 w-full">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-widest font-display block">
              Choose Brand Guide
            </label>
            {fetchingMoodboards ? (
              <div class="h-11 w-full bg-white/5 rounded-xl animate-pulse"></div>
            ) : moodboards.length === 0 ? (
              <div class="px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/25 text-yellow-200 text-xs">
                No active brand guides found. Generate a moodboard first.
              </div>
            ) : (
              <select
                value={selectedMoodboardId}
                onChange={(e) => setSelectedMoodboardId(e.target.value)}
                class="w-full px-4 py-3 rounded-xl bg-brand-darkCard border border-white/10 focus:border-brand-500 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all font-sans"
              >
                {moodboards.map((mb) => (
                  <option key={mb.id} value={mb.id}>
                    {mb.brand_name} ({mb.brand_vibe})
                  </option>
                ))}
              </select>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || moodboards.length === 0}
            class="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-xs font-semibold font-display text-white tracking-wide shadow-lg border border-brand-500/20 disabled:opacity-50 w-full sm:w-auto"
          >
            {loading ? (
              <div class="flex items-center justify-center space-x-2">
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Compiling docs...</span>
              </div>
            ) : (
              <span class="flex items-center space-x-1.5">
                <Sparkles size={14} />
                <span>Generate Proposal</span>
              </span>
            )}
          </button>
        </form>
      </div>

      {/* Error Callout */}
      {error && (
        <div class="flex items-center space-x-2.5 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200 text-xs">
          <AlertCircle size={18} class="flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Empty State Instructions */}
      {!brief && !loading && (
        <div class="glass-card p-10 md:p-14 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center space-y-4 max-w-xl mx-auto mt-4">
          <ClipboardList size={36} class="text-brand-500 animate-pulse" />
          <h5 class="font-display font-semibold text-lg text-white">Proposal Canvas Ready</h5>
          <p class="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
            Select a project and click generate. We'll map the structural pages, specs, timelines, and design tokens into a copyable agency draft.
          </p>
        </div>
      )}

      {/* Dynamic proposal results container */}
      {brief && (
        <div class="space-y-8 animate-fadeIn">
          
          {/* Interactive Cost and Billing Estimator Panel */}
          <div class="glass-card p-6 rounded-3xl border-brand-500/10 bg-gradient-to-tr from-brand-900/10 to-transparent grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div class="space-y-1">
              <h4 class="font-display font-bold text-white text-base tracking-tight flex items-center space-x-2">
                <DollarSign size={18} class="text-brand-200" />
                <span>Cost & Billing Calculator</span>
              </h4>
              <p class="text-[10px] text-gray-400">Dynamically update valuation details inside the client brief cover letter.</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono block">Hourly Rate ($)</label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 text-xs">$</span>
                  <input
                    type="number"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Math.max(0, parseInt(e.target.value) || 0))}
                    class="w-full pl-7 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>
              <div class="space-y-1">
                <label class="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono block">Hours / Week</label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Clock size={12} />
                  </span>
                  <input
                    type="number"
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Math.max(0, parseInt(e.target.value) || 0))}
                    class="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div class="text-right border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 space-y-1 self-stretch flex flex-col justify-center">
              <span class="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono">Estimated Valuation ({totalWeeks} Weeks)</span>
              <h3 class="text-2xl font-bold font-display text-brand-200 tracking-tight glow-text">{formattedCost}</h3>
            </div>
          </div>

          {/* Proposal & Cover Letter Layout */}
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Project Overview Details */}
            <div class="glass-card p-6 rounded-2xl border-white/5 space-y-5 lg:col-span-1 flex flex-col justify-between">
              <div class="space-y-4">
                <span class="text-[10px] uppercase tracking-wider text-brand-200 font-semibold">Overview Analysis</span>
                <h4 class="font-display font-bold text-white text-base tracking-tight">Scope & Objectives</h4>
                <p class="text-xs text-gray-300 leading-relaxed pt-2">
                  {brief.project_overview}
                </p>
              </div>

              <div class="space-y-4 pt-4 border-t border-white/5">
                <span class="text-[10px] uppercase tracking-wider text-brand-200 font-semibold">Page Map</span>
                <div class="space-y-2">
                  {Array.isArray(brief.website_pages) && brief.website_pages.map((p, idx) => (
                    <div key={idx} class="flex items-start space-x-2 text-xs">
                      <Layers size={14} class="text-brand-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span class="font-semibold text-white block">{p.title}</span>
                        <span class="text-[10px] text-gray-400">{p.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Letter Proposal Block */}
            <div class="glass-card p-6 rounded-2xl border-white/5 space-y-4 lg:col-span-2 flex flex-col justify-between">
              <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-white/5 pb-4">
                  <div class="flex items-center space-x-2">
                    <FileText size={18} class="text-brand-500" />
                    <span class="font-display font-bold text-white tracking-tight">Cover Letter Draft</span>
                  </div>
                  <button
                    onClick={copyProposalText}
                    class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-semibold font-display text-gray-200 transition-all"
                  >
                    {copied ? <Check size={12} class="text-green-400" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                  </button>
                </div>
                
                <pre class="text-xs text-gray-300 leading-relaxed font-sans whitespace-pre-wrap bg-brand-darkBg/60 p-4 rounded-xl border border-white/5 h-64 overflow-y-auto">
                  {getDynamicProposalText()}
                </pre>
              </div>
              
              <div class="text-[10px] text-gray-500 pt-4 border-t border-white/5">
                Valuations recalculate instantly when billing parameters adjust.
              </div>
            </div>
          </div>

          {/* Section 2: Technical Specifications & Milestones */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Tech Specs */}
            <div class="glass-card p-6 rounded-2xl border-white/5 space-y-4">
              <div class="flex items-center space-x-2 border-b border-white/5 pb-4">
                <CheckSquare size={18} class="text-indigo-400" />
                <span class="font-display font-bold text-white tracking-tight">Technical Implementations</span>
              </div>
              <ul class="space-y-3">
                {Array.isArray(brief.features) && brief.features.map((f, idx) => (
                  <li key={idx} class="flex items-center space-x-3 text-xs text-gray-300">
                    <span class="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0"></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Phases */}
            <div class="glass-card p-6 rounded-2xl border-white/5 space-y-4">
              <div class="flex items-center space-x-2 border-b border-white/5 pb-4">
                <Calendar size={18} class="text-indigo-400" />
                <span class="font-display font-bold text-white tracking-tight">Timeline & Deliverables</span>
              </div>
              <div class="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                {Array.isArray(brief.timeline) && brief.timeline.map((item, idx) => (
                  <div key={idx} class="flex items-start justify-between gap-3 text-xs border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <div class="space-y-1">
                      <span class="font-semibold text-white block">{item.phase}</span>
                      <span class="text-gray-400 leading-relaxed block">{item.tasks}</span>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-brand-200 font-semibold tracking-wider uppercase flex-shrink-0 font-mono">
                      {item.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BriefGenerator;
