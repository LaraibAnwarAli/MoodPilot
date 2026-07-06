import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatCard from '../components/StatCard';
import MoodCard from '../components/MoodCard';
import { Palette, FileText, Layout, FolderHeart, Plus, Compass, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [moodboards, setMoodboards] = useState([]);
  const [briefs, setBriefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const [mbRes, briefsRes] = await Promise.all([
        api.get('/moodboards'),
        api.get('/briefs')
      ]);

      setMoodboards(mbRes.data.moodboards || []);
      setBriefs(briefsRes.data.briefs || []);
    } catch (err) {
      console.error('[Dashboard] Error fetching analytics data:', err);
      setError('Could not connect to backend REST APIs. Please check if services are running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleDeleteMoodboard = async (id) => {
    try {
      await api.delete(`/moodboards/${id}`);
      setMoodboards((prev) => prev.filter((item) => item.id !== id));
      const briefsRes = await api.get('/briefs');
      setBriefs(briefsRes.data.briefs || []);
    } catch (err) {
      console.error('[Dashboard] Delete failed:', err);
      alert('Failed to delete the selected moodboard.');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 min-h-[60vh]">
        <div className="flex flex-col items-center space-y-5">
          {/* Animated spinner with glow */}
          <div className="relative">
            <div className="w-14 h-14 rounded-full border-2 border-brand-500/20 border-t-brand-500 animate-spin" />
            <div className="absolute inset-0 rounded-full bg-brand-500/10 blur-xl animate-pulse" />
          </div>
          <div className="text-center space-y-1">
            <p className="font-display font-semibold text-sm text-gray-300">Loading dashboard...</p>
            <p className="text-[11px] text-gray-600">Fetching your brand assets</p>
          </div>
        </div>
      </div>
    );
  }

  const activeVibes = [...new Set(moodboards.map(m => m.brand_vibe))];
  const totalVibesCount = activeVibes.length;

  const statCards = [
    {
      title: 'Total Moodboards',
      value: moodboards.length,
      subtext: 'Creative directions generated',
      icon: Palette,
      colorClass: 'text-brand-400',
      gradientFrom: 'from-brand-600',
      gradientTo: 'to-indigo-600',
    },
    {
      title: 'Total Briefs',
      value: briefs.length,
      subtext: 'Client-ready proposals',
      icon: FileText,
      colorClass: 'text-indigo-400',
      gradientFrom: 'from-indigo-600',
      gradientTo: 'to-blue-600',
    },
    {
      title: 'Unique Vibes',
      value: totalVibesCount,
      subtext: 'Distinct aesthetic styles',
      icon: Layout,
      colorClass: 'text-purple-400',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-pink-600',
    },
    {
      title: 'Active Projects',
      value: moodboards.length > 0 ? 1 : 0,
      subtext: 'Current workspaces open',
      icon: FolderHeart,
      colorClass: 'text-pink-400',
      gradientFrom: 'from-pink-600',
      gradientTo: 'to-rose-600',
    },
  ];

  return (
    <div className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">

      {/* Welcome Banner */}
      <div className="animate-fade-in-up flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center space-x-2.5 mb-2">
            <div className="p-1.5 rounded-lg bg-brand-500/15 border border-brand-500/20">
              <Sparkles size={14} className="text-brand-400" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-400/70 font-mono">Studio Dashboard</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            Project{' '}
            <span className="gradient-text-vibrant">Workspace</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1.5 max-w-md">
            Configure moodboards, generate style variables, and structure briefs instantly.
          </p>
        </div>

        <div className="flex items-center space-x-3 self-start md:self-auto">
          {/* Refresh button */}
          <button
            onClick={fetchDashboardData}
            title="Refresh data"
            className="p-2.5 rounded-xl glass-card border-white/8 text-gray-400 hover:text-white hover:border-white/15 transition-all duration-200"
          >
            <RefreshCw size={16} />
          </button>

          {/* Primary CTA */}
          <Link
            to="/create-moodboard"
            className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 active:scale-95 text-sm font-bold font-display text-white tracking-wide shadow-brand-md hover:shadow-brand-lg transition-all duration-300 btn-glow border border-brand-500/20"
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>New Moodboard</span>
          </Link>
        </div>
      </div>

      {/* API Error Callout */}
      {error && (
        <div className="animate-fade-in-up flex items-start space-x-3 p-4 rounded-2xl bg-red-500/8 border border-red-500/20 text-red-300">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold font-display mb-0.5">Connection Error</p>
            <p className="text-xs text-red-400/80">{error}</p>
          </div>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, i) => (
          <div key={card.title} style={{ animationDelay: `${i * 80}ms` }}>
            <StatCard {...card} />
          </div>
        ))}
      </div>

      {/* Moodboard Grid Section */}
      <div className="space-y-5 animate-fade-in-up delay-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h2 className="font-display font-bold text-xl text-white tracking-tight">Recent Moodboards</h2>
            {moodboards.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500/15 border border-brand-500/25 text-brand-300 text-xs font-bold font-display">
                {moodboards.length}
              </span>
            )}
          </div>
          {moodboards.length > 0 && (
            <Link
              to="/create-moodboard"
              className="text-xs text-gray-500 hover:text-brand-300 transition-colors font-display font-medium flex items-center space-x-1"
            >
              <Plus size={12} />
              <span>Add new</span>
            </Link>
          )}
        </div>

        {moodboards.length === 0 ? (
          /* Empty State */
          <div className="glass-card p-12 md:p-16 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center space-y-6 max-w-lg mx-auto">
            {/* Animated icon */}
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-950 to-brand-darkCard border border-brand-500/20 flex items-center justify-center shadow-brand-md">
                <Compass size={36} className="text-brand-400" strokeWidth={1.5} />
              </div>
              <div className="absolute inset-0 rounded-3xl bg-brand-500/10 blur-xl animate-pulse-slow" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-white">No Moodboards Yet</h3>
              <p className="text-sm text-gray-500 max-w-[260px] mx-auto leading-relaxed">
                Generate your first brand kit moodboard to see your creative direction come to life.
              </p>
            </div>

            <Link
              to="/create-moodboard"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-sm font-bold font-display text-white shadow-brand-md hover:shadow-brand-lg transition-all btn-glow"
            >
              <Sparkles size={15} />
              <span>Create First Moodboard</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {moodboards.map((mb, i) => (
              <div key={mb.id} style={{ animationDelay: `${i * 60}ms` }}>
                <MoodCard moodboard={mb} onDelete={handleDeleteMoodboard} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
