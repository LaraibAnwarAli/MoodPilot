import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatCard from '../components/StatCard';
import MoodCard from '../components/MoodCard';
import { Palette, FileText, Layout, FolderHeart, Plus, Compass, Sparkles, AlertCircle } from 'lucide-react';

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
      // Remove deleted item from local state
      setMoodboards((prev) => prev.filter((item) => item.id !== id));
      // Re-fetch briefs because they cascade delete in Postgres
      const briefsRes = await api.get('/briefs');
      setBriefs(briefsRes.data.briefs || []);
    } catch (err) {
      console.error('[Dashboard] Delete failed:', err);
      alert('Failed to delete the selected moodboard.');
    }
  };

  if (loading) {
    return (
      <div class="flex-1 flex items-center justify-center p-8 bg-brand-darkBg text-gray-200">
        <div class="flex flex-col items-center space-y-4">
          <div class="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p class="font-display text-sm text-gray-400">Loading dashboard assets...</p>
        </div>
      </div>
    );
  }

  // Calculate distinct brand vibes generated
  const activeVibes = [...new Set(moodboards.map(m => m.brand_vibe))];
  const totalVibesCount = activeVibes.length;

  return (
    <div class="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
      {/* Welcome Banner */}
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
        <div>
          <h2 class="font-display font-bold text-2xl md:text-3xl text-white tracking-tight flex items-center space-x-2">
            <span>Project Workspace</span>
            <Sparkles size={20} class="text-brand-500 animate-pulse" />
          </h2>
          <p class="text-xs text-gray-400">Configure moodboards, generate style variables, and structure briefs instantly.</p>
        </div>

        <Link
          to="/create-moodboard"
          class="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-sm font-semibold font-display text-white tracking-wide shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all border border-brand-500/20 self-start md:self-auto"
        >
          <Plus size={16} />
          <span>New Moodboard</span>
        </Link>
      </div>

      {/* API Connection Error Callout */}
      {error && (
        <div class="flex items-center space-x-2.5 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200 text-xs">
          <AlertCircle size={18} class="flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          title="Total Moodboards" 
          value={moodboards.length} 
          subtext="Generated creative directions" 
          icon={Palette} 
          colorClass="text-brand-500" 
        />
        <StatCard 
          title="Total Briefs" 
          value={briefs.length} 
          subtext="Client-ready proposals locked" 
          icon={FileText} 
          colorClass="text-indigo-400" 
        />
        <StatCard 
          title="Unique Vibes" 
          value={totalVibesCount} 
          subtext="Distinct aesthetic styles mapped" 
          icon={Layout} 
          colorClass="text-purple-400" 
        />
        <StatCard 
          title="Active Projects" 
          value={moodboards.length > 0 ? 1 : 0} 
          subtext="Current active workspaces" 
          icon={FolderHeart} 
          colorClass="text-pink-400" 
        />
      </div>

      {/* Moodboard List Grid Section */}
      <div class="space-y-4">
        <h4 class="font-display font-bold text-lg text-white tracking-tight">
          Recent Moodboards
        </h4>

        {moodboards.length === 0 ? (
          <div class="glass-card p-10 md:p-14 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center space-y-5 max-w-xl mx-auto mt-4">
            <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400">
              <Compass size={32} class="text-brand-500" />
            </div>
            <div class="space-y-1">
              <h5 class="font-display font-semibold text-lg text-white">No Moodboards Active</h5>
              <p class="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                Generate your first brand kit moodboard using our smart template config engine to see variables display.
              </p>
            </div>
            <Link
              to="/create-moodboard"
              class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-500 text-xs font-semibold font-display text-gray-200 transition-all"
            >
              <span>Get Started</span>
            </Link>
          </div>
        ) : (
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {moodboards.map((mb) => (
              <MoodCard 
                key={mb.id} 
                moodboard={mb} 
                onDelete={handleDeleteMoodboard} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
