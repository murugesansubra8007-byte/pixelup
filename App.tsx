import React, { useState, useCallback, useEffect } from 'react';
import { AppRoute } from './types';
import LandingPage from './pages/LandingPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import ProductsPage from './pages/ProductsPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';

// --- Routing Logic ---

// Map AppRoute enum to URL path slugs
const routeToPath: { [key in AppRoute]?: string } = {
    [AppRoute.LANDING]: '/',
    [AppRoute.ABOUT]: '/about',
    [AppRoute.CONTACT]: '/contact',
    [AppRoute.CAREERS]: '/careers',
    [AppRoute.PRODUCTS]: '/products',
    [AppRoute.BLOG]: '/blog',
    [AppRoute.BLOG_POST]: '/blog/:slug',
};

// Map URL path slugs back to AppRoute enum
const pathToRoute = (path: string): { route: AppRoute; params: Record<string, string> } => {
    // Check for dynamic blog post route
    if (path.startsWith('/blog/')) {
        const slug = path.substring('/blog/'.length);
        if (slug) {
            return { route: AppRoute.BLOG_POST, params: { slug } };
        }
    }

    const entry = Object.entries(routeToPath).find(([, p]) => p === path);
    return { route: entry ? (entry[0] as AppRoute) : AppRoute.NOT_FOUND, params: {} };
};

const App: React.FC = () => {
    const [routeState, setRouteState] = useState(pathToRoute(window.location.pathname));
    const { route: currentRoute, params } = routeState;

    const handleNavigate = useCallback((route: AppRoute, navParams: Record<string, string> = {}) => {
        let path = routeToPath[route] || '/';
        // Replace params in path for dynamic routes
        Object.entries(navParams).forEach(([key, value]) => {
            path = path.replace(`:${key}`, value);
        });

        if (path !== undefined && window.location.pathname !== path) {
            window.history.pushState({}, '', path);
        }
        setRouteState({ route, params: navParams });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // Listen for browser back/forward navigation
    useEffect(() => {
        const onPopState = () => setRouteState(pathToRoute(window.location.pathname));
        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    const renderPage = () => {
        switch (currentRoute) {
            case AppRoute.CONTACT:
                return <ContactPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.ABOUT:
                return <AboutPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.NOT_FOUND:
                return <NotFoundPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.CAREERS:
                return <CareersPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.PRODUCTS:
                return <ProductsPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.BLOG:
                return <BlogPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
            case AppRoute.BLOG_POST:
                return <BlogPostPage onNavigate={handleNavigate} currentRoute={currentRoute} slug={params.slug} />;
            default:
                return <LandingPage onNavigate={handleNavigate} currentRoute={currentRoute} />;
        }
    };

    return <>{renderPage()}</>;
};

export default App;