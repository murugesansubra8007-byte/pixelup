import React, { useEffect } from 'react';
import { ProductDetail } from './products';

export const ProductCard: React.FC<{ detail: ProductDetail; onClick: () => void; }> = ({ detail, onClick }) => (
    <div className="group bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full cursor-pointer relative overflow-hidden" onClick={onClick}>
        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${detail.colorFrom} ${detail.colorTo} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500`}></div>
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${detail.colorFrom} ${detail.colorTo} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
            {React.cloneElement(detail.icon, { className: "w-7 h-7 text-white" })}
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{detail.title}</h3>
        <p className="text-sm text-slate-400 font-medium mb-4 uppercase tracking-wider text-[10px]">PixelUp Product</p>
        <p className="text-slate-500 leading-relaxed mb-8 flex-1 text-sm">{detail.tagline}</p>
        <div className="flex items-center text-sm font-bold text-slate-900 group-hover:gap-2 transition-all">
            <span>Explore Details</span>
            <span className={`text-lg ml-1 bg-clip-text text-transparent bg-gradient-to-r ${detail.colorFrom} ${detail.colorTo}`}>→</span>
        </div>
    </div>
);

export const ProductShowcase: React.FC<{ product: ProductDetail; onClose: () => void; }> = ({ product, onClose }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    const handleTryNow = () => { window.open('https://ai.gopixelup.com', '_blank'); };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black bg-opacity-60 animate-fade-in" onClick={onClose}>
            <div className="bg-white w-full h-full md:max-w-4xl md:h-auto md:max-h-[90vh] rounded-none md:rounded-2xl shadow-2xl flex flex-col relative overflow-hidden animate-slide-in-up" onClick={(e) => e.stopPropagation()}>
                <div className={`absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-br ${product.colorFrom} ${product.colorTo} opacity-10 rounded-full`}></div>
                <div className="flex-shrink-0 px-6 md:px-10 py-6 border-b border-slate-100 flex items-start justify-between relative z-10">
                    <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${product.colorFrom} ${product.colorTo} flex items-center justify-center text-white shadow-lg`}>
                            {React.cloneElement(product.icon, { className: "w-6 h-6" })}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">{product.title}</h2>
                            <p className="text-slate-500 text-sm">{product.tagline}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 md:p-10 text-slate-600 leading-relaxed relative z-10">
                    <p className="mb-6 bg-slate-50 p-4 rounded-lg text-sm border border-slate-200">{product.description}</p>
                    <h4 className="font-bold text-slate-800 text-lg mb-4">Core Features</h4>
                    <ul className="space-y-4 mb-8">
                        {product.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className={`mt-1 w-4 h-4 rounded-full bg-gradient-to-br ${product.colorFrom} ${product.colorTo} flex-shrink-0 opacity-30`}></div>
                                <div><span className="font-semibold text-slate-700">{feature.title}:</span> {feature.desc}</div>
                            </li>
                        ))}
                    </ul>
                    <div className="bg-gradient-to-r from-blue-50 to-emerald-50 p-4 rounded-lg border border-dashed border-blue-200">
                        <h4 className="font-bold text-slate-800 text-base mb-2">What's New?</h4>
                        <p className="text-sm">{product.whatsNew}</p>
                    </div>
                </div>
                <div className="flex-shrink-0 px-6 md:px-10 py-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-4 relative z-10">
                    <button onClick={handleTryNow} className={`px-8 py-3 rounded-lg bg-gradient-to-br ${product.colorFrom} ${product.colorTo} text-white font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all`}>
                        Try It Now
                    </button>
                </div>
            </div>
        </div>
    );
};