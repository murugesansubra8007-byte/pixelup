import React, { useState } from 'react';
import { generateInvoiceData } from '../services/geminiService';
import { IconFileText } from '../components/Icons';
import { InvoiceData } from '../types';

export const InvoiceGenerator: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      const jsonStr = await generateInvoiceData(inputText);
      setInvoice(JSON.parse(jsonStr));
    } catch (e) {
      alert("Failed to parse invoice data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><IconFileText /></div>
        <h2 className="text-2xl font-semibold text-slate-800">Invoice Generator</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
          <label className="text-sm font-semibold text-slate-700 mb-2">Paste Rough Details</label>
          <p className="text-xs text-slate-400 mb-4">Example: "Bill Acme Corp for Web Design $500 and SEO $200. Invoice #INV-2025-001 dated today."</p>
          <textarea
            className="flex-1 w-full p-4 border border-slate-200 rounded-lg resize-none focus:ring-2 focus:ring-amber-400 outline-none text-slate-700 bg-slate-50 mb-4"
            placeholder="Type your invoice details here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            onClick={handleProcess}
            disabled={loading || !inputText}
            className="w-full py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Generate Invoice'}
          </button>
        </div>

        {/* Preview Section */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg min-h-[400px] flex flex-col justify-between relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-0"></div>

          {invoice ? (
            <div className="relative z-10 animate-fade-in">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">INVOICE</h3>
                  <p className="text-slate-500 text-sm mt-1">#{invoice.invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-700">PixelUp Atelier</p>
                  <p className="text-xs text-slate-400">123 Creative Blvd</p>
                </div>
              </div>

              <div className="mb-8 p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Bill To</p>
                <p className="font-medium text-slate-800 text-lg">{invoice.clientName || 'Client Name'}</p>
                <p className="text-sm text-slate-500 mt-1">{invoice.date}</p>
              </div>

              <div className="mb-8">
                <table className="w-full text-sm">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="text-left py-2 font-medium text-slate-500">Description</th>
                      <th className="text-right py-2 font-medium text-slate-500">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items?.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 last:border-0">
                        <td className="py-3 text-slate-700">{item.description}</td>
                        <td className="py-3 text-right text-slate-700 font-mono">${item.amount?.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end">
                <div className="text-right">
                  <p className="text-sm text-slate-500 mb-1">Total Due</p>
                  <p className="text-3xl font-bold text-amber-500">${invoice.total?.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-300 flex-col">
              <IconFileText className="w-16 h-16 mb-4 opacity-20" />
              <p>Invoice preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};