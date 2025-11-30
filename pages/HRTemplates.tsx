import React, { useState } from 'react';
import { generateHRTemplate } from '../services/geminiService';
import { IconBriefcase } from '../components/Icons';

export const HRTemplates: React.FC = () => {
  const [type, setType] = useState('Offer Letter');
  const [details, setDetails] = useState('');
  const [doc, setDoc] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDraft = async () => {
    setLoading(true);
    try {
        const res = await generateHRTemplate(type, details);
        setDoc(res);
    } catch(e) {
        // error
    } finally {
        setLoading(false);
    }
  }

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
       <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-cyan-100 text-cyan-600 rounded-lg"><IconBriefcase /></div>
        <h2 className="text-2xl font-semibold text-slate-800">HR Document Factory</h2>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        <div className="w-1/3 flex flex-col gap-4">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-2">Document Type</label>
                <select 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-2 mb-4 border border-slate-300 rounded-lg text-slate-700 bg-white"
                >
                    <option>Offer Letter</option>
                    <option>Termination Notice</option>
                    <option>Non-Disclosure Agreement (NDA)</option>
                    <option>Performance Review</option>
                    <option>Company Policy Update</option>
                </select>

                <label className="block text-sm font-medium text-slate-700 mb-2">Key Details</label>
                <textarea 
                    className="w-full h-64 p-3 border border-slate-300 rounded-lg resize-none text-sm outline-none focus:border-cyan-500"
                    placeholder="Candidate: John Doe. Role: Senior React Dev. Salary: $140k. Start Date: Oct 1st."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                />

                <button 
                    onClick={handleDraft}
                    disabled={loading}
                    className="mt-4 w-full py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                >
                    {loading ? 'Drafting...' : 'Draft Document'}
                </button>
            </div>
        </div>

        <div className="w-2/3 bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden flex flex-col">
            <div className="bg-slate-50 border-b border-slate-100 p-3 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preview</span>
                {doc && <button className="text-xs text-cyan-600 font-medium hover:underline">Download PDF</button>}
            </div>
            <div className="flex-1 p-8 overflow-y-auto font-serif text-slate-800 leading-loose whitespace-pre-wrap">
                {doc || <span className="text-slate-300 font-sans">Document preview...</span>}
            </div>
        </div>
      </div>
    </div>
  );
};
