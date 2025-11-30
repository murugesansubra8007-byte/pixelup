import React, { useState } from 'react';
import { analyzeBackendCode } from '../services/geminiService';
import { IconServer } from '../components/Icons';

export const BackendAnalyzer: React.FC = () => {
  const [code, setCode] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const result = await analyzeBackendCode(code);
      setAnalysis(result);
    } catch (e) {
      setAnalysis('Analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-violet-100 text-violet-600 rounded-lg"><IconServer /></div>
        <h2 className="text-2xl font-semibold text-slate-800">Backend Code Analyzer</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[500px]">
        <div className="flex flex-col gap-4">
            <textarea
              className="flex-1 w-full p-4 border border-slate-300 rounded-xl resize-none font-mono text-sm bg-slate-900 text-slate-300 focus:ring-2 focus:ring-violet-500 outline-none"
              placeholder="// Paste your Node.js/Python/Go code here..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading || !code}
              className="py-3 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 disabled:opacity-50 shadow-md"
            >
              {loading ? 'Analyzing security & performance...' : 'Analyze Code'}
            </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-100 font-medium text-slate-700">
            Analysis Report
          </div>
          <div className="flex-1 overflow-auto p-6 prose prose-sm prose-slate max-w-none">
            {analysis ? (
              <div className="whitespace-pre-wrap">{analysis}</div>
            ) : (
              <div className="text-slate-400 italic text-center mt-20">
                AI analysis will appear here.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
