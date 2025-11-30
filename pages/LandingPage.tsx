import React, { useState, useEffect, useRef } from 'react';
import { AppRoute } from '../types';
import { ProductDetail, PRODUCT_DETAILS } from './products';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ProductCard, ProductShowcase } from './ProductUI';

// --- Components ---

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

const DotGridBackground: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: -9999, y: -9999 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (ref.current) {
                const rect = ref.current.getBoundingClientRect();
                setMousePosition({ x: event.clientX - rect.left, y: event.clientY - rect.top });
            }
        };

        const currentRef = ref.current;
        currentRef?.addEventListener('mousemove', handleMouseMove);

        return () => {
            currentRef?.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const size = 50;
    const dots = Array.from({ length: size * size }, (_, i) => {
        const row = Math.floor(i / size);
        const col = i % size;
        const x = col * 24;
        const y = row * 24;
        const dist = Math.sqrt(Math.pow(x - mousePosition.x, 2) + Math.pow(y - mousePosition.y, 2));
        const opacity = Math.max(0, 1 - dist / 300);
        return (
            <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-teal-400 transition-opacity duration-300"
                style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    opacity: opacity,
                }}
            />
        );
    });

    return (
        <div
            ref={ref}
            onMouseLeave={() => setMousePosition({ x: -9999, y: -9999 })}
            className="absolute inset-0 z-0 overflow-hidden"
        >
            <div className="absolute inset-0 bg-slate-900"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(20,184,166,0.1)_0%,_transparent_30%)]"></div>
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="relative" style={{ width: `${size * 24}px`, height: `${size * 24}px` }}>
                    {dots}
                </div>
            </div>
        </div>
    );
};

// --- Main Page ---

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, currentRoute }) => {
    const [activeProduct, setActiveProduct] = useState<ProductDetail | null>(null);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-white text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} onScrollTo={scrollTo} />

            {/* New Hero Section */}
            <main id="home" className="relative h-[90vh] min-h-[700px] flex items-center justify-center text-center overflow-hidden bg-slate-900">
                <DotGridBackground />
                <div className="relative z-10 px-6">
                    <div className="inline-block px-4 py-1.5 mb-6 bg-teal-500/10 border border-teal-500/20 text-teal-300 font-semibold text-sm rounded-full shadow-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Powered by Gemini 2.5 Flash
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        Intelligent Tools for <br /> Modern Workflows
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        PixelUp Atelier provides a suite of AI-powered utilities designed to automate tedious tasks, accelerate development, and spark creativity. Focus on what matters, we'll handle the rest.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                        <button 
                            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white font-bold text-base shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-1 transition-all"
                        >
                            Explore Products
                        </button>
                        <button 
                             onClick={() => onNavigate(AppRoute.ABOUT)}
                             className="px-8 py-4 rounded-full bg-slate-800/50 text-slate-200 font-bold text-base shadow-md hover:shadow-lg hover:bg-slate-800 hover:-translate-y-1 transition-all border border-slate-700"
                        >
                            About The Team
                        </button>
                    </div>
                </div>
            </main>

            {/* Products Section */}
            <section id="products" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-800 mb-4">What can PixelUp do for you?</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Our tools integrate seamlessly into your daily process, whether you're a developer, designer, or project manager.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Object.values(PRODUCT_DETAILS).map(p => (
                            <ProductCard key={p.id} detail={p} onClick={() => setActiveProduct(p)} />
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section id="contact" className="bg-slate-50">
                <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Ready to boost your productivity?</h2>
                    <p className="text-slate-500 mb-8">
                        Join thousands of professionals building faster and smarter with PixelUp Atelier.
                        Our tools are free to use during our public beta.
                    </p>
                    <button 
                        onClick={() => onNavigate(AppRoute.PRODUCTS)}
                        className="px-8 py-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        Start Building for Free
                    </button>
                </div>
            </section>
            
            <Footer onNavigate={onNavigate} />

            {/* Modals */}
            {activeProduct && <ProductShowcase product={activeProduct} onClose={() => setActiveProduct(null)} />}
        </div>
    );
};

export default LandingPage;