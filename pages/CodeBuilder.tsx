import React, { useState } from 'react';
import { generateCode } from '../services/geminiService';
import { IconCode } from '../components/Icons';

export const CodeBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('React/TypeScript');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const code = await generateCode(prompt, language);
      setOutput(code);
    } catch (e) {
      setOutput('Error generating code. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><IconCode /></div>
        <h2 className="text-2xl font-semibold text-slate-800">AI Code Builder</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        <div className="flex flex-col gap-4">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex-1 flex flex-col">
            <label className="block text-sm font-medium text-slate-700 mb-2">Target Language</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full mb-4 p-2 border border-slate-300 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option>React/TypeScript</option>
              <option>Node.js</option>
              <option>Python</option>
              <option>SQL</option>
              <option>HTML/CSS</option>
            </select>

            <label className="block text-sm font-medium text-slate-700 mb-2">Prompt</label>
            <textarea
              className="flex-1 w-full p-4 border border-slate-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-700"
              placeholder="E.g., Create a responsive navigation bar with a user dropdown..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`mt-4 w-full py-3 rounded-lg font-medium text-white transition-all ${
                loading || !prompt ? 'bg-slate-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
              }`}
            >
              {loading ? 'Thinking...' : 'Generate Code'}
            </button>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg flex flex-col">
          <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs text-slate-400 font-mono">Generated Output</span>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <pre className="font-mono text-sm text-slate-300 whitespace-pre-wrap">
              {output || '// Your generated code will appear here...'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
