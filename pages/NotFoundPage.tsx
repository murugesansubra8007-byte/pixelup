import React from 'react';
import { AppRoute } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface NotFoundPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

// --- Main Page ---

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate, currentRoute }) => {
    return (
        <div className="bg-slate-50 text-slate-700 font-sans leading-normal flex flex-col min-h-screen">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="flex-grow flex items-center justify-center py-20 px-6 text-center">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-8xl md:text-9xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600 mb-4">
                        404
                    </h1>
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Page Not Found</h2>
                    <p className="max-w-xl mx-auto text-lg text-slate-500 mb-10">
                        Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
                    </p>
                    <button
                        onClick={() => onNavigate(AppRoute.LANDING)}
                        className="px-8 py-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        Go back to Homepage
                    </button>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default NotFoundPage;