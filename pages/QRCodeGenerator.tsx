import React, { useState } from 'react';
import { IconQr } from '../components/Icons';

export const QRCodeGenerator: React.FC = () => {
  const [text, setText] = useState('https://pixelup.atelier');
  const [size, setSize] = useState(300);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-slate-200 text-slate-800 rounded-lg"><IconQr /></div>
        <h2 className="text-2xl font-semibold text-slate-800">QR Code Generator</h2>
      </div>

      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 w-full space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Content (URL or Text)</label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 outline-none"
                placeholder="Enter URL..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Size (px)</label>
              <input
                type="range"
                min="100"
                max="500"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full accent-slate-800"
              />
              <div className="text-right text-xs text-slate-500">{size}px</div>
            </div>
          </div>

          <div className="flex-shrink-0 p-4 bg-white border border-slate-200 rounded-xl shadow-inner">
             <img src={qrUrl} alt="QR Code" className="rounded-lg" style={{ width: 200, height: 200 }} />
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button 
            onClick={() => {
                const link = document.createElement('a');
                link.href = qrUrl;
                link.download = 'qrcode.png';
                link.target = "_blank";
                link.click();
            }}
            className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors"
          >
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
};
