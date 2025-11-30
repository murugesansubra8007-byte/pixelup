import React, { useState } from 'react';
import { queryRoutyMaps } from '../services/geminiService';
import { MapGroundingResult } from '../types';
import { IconMap } from '../components/Icons';

export const RoutyMaps: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ text: string, maps: MapGroundingResult[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResults(null);
    try {
      const data = await queryRoutyMaps(query);
      setResults(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><IconMap /></div>
        <h2 className="text-2xl font-semibold text-slate-800">Routy Maps</h2>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <form onSubmit={handleSearch} className="flex gap-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for places (e.g., 'Italian restaurants near Central Park')"
            className="flex-1 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Explore'}
          </button>
        </form>
      </div>

      {results && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">AI Insight</h3>
            <div className="prose prose-slate max-w-none text-slate-600 whitespace-pre-wrap">
              {results.text}
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-fit">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Locations Found</h3>
            {results.maps.length === 0 ? (
              <p className="text-sm text-slate-500 italic">No specific map locations returned.</p>
            ) : (
              <ul className="space-y-3">
                {results.maps.map((map, idx) => (
                  <li key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors">
                    <div className="font-medium text-slate-800">{map.title}</div>
                    {map.address && <div className="text-xs text-slate-500 mt-1">{map.address}</div>}
                    <a 
                      href={map.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block mt-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
                    >
                      View on Google Maps &rarr;
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
