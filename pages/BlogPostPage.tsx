import React from 'react';
import { AppRoute } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BLOG_POSTS } from './blog';
import { NotFoundPage } from './NotFoundPage';

interface BlogPostPageProps {
  onNavigate: (route: AppRoute, params?: any) => void;
  currentRoute: AppRoute;
  slug: string;
}

// --- Main Page ---

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ onNavigate, currentRoute, slug }) => {
    const post = BLOG_POSTS.find(p => p.slug === slug);

    if (!post) {
        return <NotFoundPage onNavigate={onNavigate} currentRoute={AppRoute.NOT_FOUND} />;
    }

    return (
        <div className="bg-white text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="py-20 px-6">
                <article className="max-w-3xl mx-auto">
                    <header className="mb-12 text-center">
                        <div className="mb-4">
                            {post.tags.map(tag => (
                                <span key={tag} className="inline-block mr-2 mb-2 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-medium">{tag}</span>
                            ))}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                            {post.title}
                        </h1>
                        <div className="flex items-center justify-center gap-4">
                            <img src={post.author.imageUrl} alt={post.author.name} className="w-12 h-12 rounded-full" />
                            <div>
                                <p className="font-semibold text-slate-800">{post.author.name}</p>
                                <p className="text-sm text-slate-500">{post.date}</p>
                            </div>
                        </div>
                    </header>

                    <div className="aspect-video mb-12">
                        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover rounded-2xl shadow-lg" />
                    </div>

                    <div 
                        className="prose prose-lg max-w-none prose-slate prose-h3:font-bold prose-h3:text-slate-800"
                        dangerouslySetInnerHTML={{ __html: post.content }} 
                    />

                </article>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default BlogPostPage;