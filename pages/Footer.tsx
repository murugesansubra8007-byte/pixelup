import React, { useState } from 'react';
import { AppRoute } from '../types';
import { LegalModal } from './LegalModal';
import { PRIVACY_POLICY, TERMS_OF_SERVICE, COOKIES_POLICY } from './legal';

interface FooterProps {
    onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    const [legalContent, setLegalContent] = useState<{ title: string; content: string } | null>(null);

    const openLegalModal = (type: 'terms' | 'privacy' | 'cookies') => {
        if (type === 'terms') setLegalContent({ title: 'Terms of Service', content: TERMS_OF_SERVICE });
        if (type === 'privacy') setLegalContent({ title: 'Privacy Policy', content: PRIVACY_POLICY });
        if (type === 'cookies') setLegalContent({ title: 'Cookies Policy', content: COOKIES_POLICY });
    };

    return (
        <>
            <footer className="bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate(AppRoute.LANDING)}>
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">P</div>
                            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">PixelUp Atelier</span>
                        </div>
                        <div className="flex gap-6 md:gap-8">
                            <button onClick={() => openLegalModal('privacy')} className="text-sm text-slate-500 hover:text-indigo-600">Privacy Policy</button>
                            <button onClick={() => openLegalModal('terms')} className="text-sm text-slate-500 hover:text-indigo-600">Terms of Service</button>
                            <button onClick={() => openLegalModal('cookies')} className="text-sm text-slate-500 hover:text-indigo-600">Cookies Policy</button>
                            <button onClick={() => onNavigate(AppRoute.CAREERS)} className="text-sm text-slate-500 hover:text-indigo-600">Careers</button>
                        </div>
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-8 pt-8 border-t border-slate-100">
                        © 2025 PixelUp Atelier. All rights reserved. Built with passion in India.
                    </p>
                </div>
            </footer>
            {legalContent && <LegalModal title={legalContent.title} content={legalContent.content} onClose={() => setLegalContent(null)} />}
        </>
    );
};