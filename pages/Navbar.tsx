import React, { useState } from 'react';
import { AppRoute } from '../types';

interface NavbarProps {
    onNavigate: (route: AppRoute, params?: any) => void;
    currentRoute: AppRoute;
    // Special prop for landing page's scroll-to links
    onScrollTo?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentRoute, onScrollTo }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleNav = (route: AppRoute) => {
        setIsMobileMenuOpen(false);
        onNavigate(route);
    };

    const handleScroll = (id: string) => {
        setIsMobileMenuOpen(false);
        if (onScrollTo) {
            onScrollTo(id);
        } else {
            // If not on landing page, navigate to landing and then scroll
            onNavigate(AppRoute.LANDING);
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    };

    const navLinks = [
        { name: 'Home', route: AppRoute.LANDING, action: () => onScrollTo ? handleScroll('home') : handleNav(AppRoute.LANDING) },
        { name: 'Products', route: AppRoute.PRODUCTS, action: () => handleNav(AppRoute.PRODUCTS) },
        { name: 'About Us', route: AppRoute.ABOUT, action: () => handleNav(AppRoute.ABOUT) },
        { name: 'Blog', route: AppRoute.BLOG, action: () => handleNav(AppRoute.BLOG) },
        { name: 'Careers', route: AppRoute.CAREERS, action: () => handleNav(AppRoute.CAREERS) },
    ];

    return (
        <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onScrollTo ? handleScroll('home') : handleNav(AppRoute.LANDING)}>
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-110 transition-transform">P</div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">PixelUp Atelier</span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <button key={link.name} onClick={link.action} className={`text-sm font-medium transition-colors ${currentRoute === link.route ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}>{link.name}</button>
                    ))}
                    <button onClick={() => handleNav(AppRoute.CONTACT)} className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 transition-all shadow-lg hover:shadow-indigo-500/30">Contact Us</button>
                </div>

                <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl py-4 px-6 flex flex-col gap-4 animate-fade-in">
                    {navLinks.map(link => <button key={link.name} onClick={link.action} className="text-left py-2 font-medium text-slate-600 border-b border-slate-50">{link.name}</button>)}
                    <button onClick={() => handleNav(AppRoute.CONTACT)} className="text-left py-2 font-medium text-indigo-600">Contact Us</button>
                </div>
            )}
        </nav>
    );
};