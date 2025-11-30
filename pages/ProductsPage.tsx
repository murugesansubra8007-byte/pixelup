import React, { useState, useEffect } from 'react';
import { AppRoute } from '../types';
import { ProductDetail, PRODUCT_DETAILS } from './products';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ProductCard, ProductShowcase } from './ProductUI';

interface ProductsPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

// --- Main Page ---

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate, currentRoute }) => {
    const [activeProduct, setActiveProduct] = useState<ProductDetail | null>(null);

    return (
        <div className="bg-slate-50 text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-4">Our Product Suite</h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-500">
                            Our tools integrate seamlessly into your daily process, whether you're a developer, designer, or project manager. Explore the utilities designed to make your work flow.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Object.values(PRODUCT_DETAILS).map(p => (
                            <ProductCard key={p.id} detail={p} onClick={() => setActiveProduct(p)} />
                        ))}
                    </div>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />

            {activeProduct && <ProductShowcase product={activeProduct} onClose={() => setActiveProduct(null)} />}
        </div>
    );
};

export default ProductsPage;