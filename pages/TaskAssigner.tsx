import React, { useState } from 'react';
import { generateTaskAssignment } from '../services/geminiService';
import { IconPenTool } from '../components/Icons';

export const TaskAssigner: React.FC = () => {
  const [brief, setBrief] = useState('');
  const [tasks, setTasks] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!brief) return;
    setLoading(true);
    try {
      const res = await generateTaskAssignment(brief);
      setTasks(res);
    } catch (e) {
        // error handling
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-pink-100 text-pink-600 rounded-full mb-2"><IconPenTool className="w-8 h-8"/></div>
        <h2 className="text-3xl font-light text-slate-800">Designer's Task Assigner</h2>
        <p className="text-slate-500">Turn vague creative briefs into actionable Jira tickets.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Project Brief</label>
        <textarea 
          className="w-full h-32 p-4 border border-slate-200 rounded-lg focus:ring-2 focus:ring-pink-300 outline-none resize-none"
          placeholder="e.g. We need a new landing page for a coffee brand. It needs to be earthy, modern, and have a subscription flow."
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
        />
        <div className="mt-4 flex justify-end">
            <button 
                onClick={handleGenerate}
                disabled={loading || !brief}
                className="px-8 py-2 bg-pink-500 text-white rounded-full font-medium hover:bg-pink-600 transition-all disabled:opacity-50"
            >
                {loading ? 'Breaking down...' : 'Generate Tasks'}
            </button>
        </div>
      </div>

      {tasks && (
        <div className="space-y-4 animate-fade-in">
             <div className="flex items-center gap-4">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-slate-400 text-xs uppercase">Action Items</span>
                <div className="h-px bg-slate-200 flex-1"></div>
             </div>
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 prose prose-pink max-w-none">
                <div className="whitespace-pre-wrap">{tasks}</div>
             </div>
        </div>
      )}
    </div>
  );
};
