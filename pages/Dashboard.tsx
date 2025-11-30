import React from 'react';
import { AppRoute } from '../types';
import { IconCode, IconQr, IconMap, IconFileText, IconServer, IconPenTool, IconBriefcase } from '../components/Icons';

interface DashboardProps {
  onNavigate: (route: AppRoute) => void;
}

const ToolCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  onClick: () => void;
  colorClass: string;
}> = ({ title, desc, icon, onClick, colorClass }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-start p-6 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-left w-full h-full"
  >
    <div className={`p-3 rounded-lg ${colorClass} bg-opacity-10 mb-4`}>
      {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: `w-6 h-6 ${colorClass.replace('bg-', 'text-')}` })}
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </button>
);

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <header className="mb-10">
        <h2 className="text-3xl font-light text-slate-800 mb-2">Welcome to <span className="font-semibold text-indigo-600">PixelUp Atelier</span></h2>
        <p className="text-slate-500">Select a tool to supercharge your workflow.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ToolCard 
          title="AI Code Builder" 
          desc="Generate robust React, Node, or Python snippets instantly." 
          icon={<IconCode />} 
          onClick={() => onNavigate(AppRoute.CODE_BUILDER)}
          colorClass="bg-blue-500"
        />
        <ToolCard 
          title="Routy Maps" 
          desc="Find locations and places with AI-grounded accuracy." 
          icon={<IconMap />} 
          onClick={() => onNavigate(AppRoute.ROUTY_MAPS)}
          colorClass="bg-emerald-500"
        />
        <ToolCard 
          title="Backend Analyzer" 
          desc="Audit code for security and performance bottlenecks." 
          icon={<IconServer />} 
          onClick={() => onNavigate(AppRoute.BACKEND_ANALYZER)}
          colorClass="bg-violet-500"
        />
        <ToolCard 
          title="Designer Tasks" 
          desc="Convert project briefs into actionable Jira-style tasks." 
          icon={<IconPenTool />} 
          onClick={() => onNavigate(AppRoute.TASK_ASSIGNER)}
          colorClass="bg-pink-500"
        />
        <ToolCard 
          title="Invoice Generator" 
          desc="Extract data from text to create structured invoices." 
          icon={<IconFileText />} 
          onClick={() => onNavigate(AppRoute.INVOICE_GEN)}
          colorClass="bg-amber-500"
        />
        <ToolCard 
          title="QR Code Generator" 
          desc="Create custom QR codes for your marketing campaigns." 
          icon={<IconQr />} 
          onClick={() => onNavigate(AppRoute.QR_GENERATOR)}
          colorClass="bg-slate-800"
        />
        <ToolCard 
          title="HR Templates" 
          desc="Draft contracts, offer letters, and policies in seconds." 
          icon={<IconBriefcase />} 
          onClick={() => onNavigate(AppRoute.HR_TEMPLATES)}
          colorClass="bg-cyan-600"
        />
      </div>
    </div>
  );
};