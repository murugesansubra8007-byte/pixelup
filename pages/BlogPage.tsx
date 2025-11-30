import React from 'react';
import { AppRoute } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BLOG_POSTS, BlogPost } from './blog';

interface BlogPageProps {
  onNavigate: (route: AppRoute, params?: any) => void;
  currentRoute: AppRoute;
}

const BlogPostCard: React.FC<{ post: BlogPost; onClick: () => void }> = ({ post, onClick }) => (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer overflow-hidden" onClick={onClick}>
        <div className="aspect-video overflow-hidden">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="p-6 flex flex-col flex-1">
            <div className="mb-4">
                {post.tags.map(tag => (
                    <span key={tag} className="inline-block mr-2 mb-2 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-medium">{tag}</span>
                ))}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm flex-1 mb-6">{post.excerpt}</p>
            <div className="flex items-center gap-3">
                <img src={post.author.imageUrl} alt={post.author.name} className="w-9 h-9 rounded-full" />
                <div>
                    <p className="font-semibold text-sm text-slate-700">{post.author.name}</p>
                    <p className="text-xs text-slate-400">{post.date}</p>
                </div>
            </div>
        </div>
    </div>
);

// --- Main Page ---

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate, currentRoute }) => {
    return (
        <div className="bg-slate-50 text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-4">
                            From the Blog
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-500">
                            Insights on AI, design, development, and productivity from the PixelUp team.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {BLOG_POSTS.map(post => (
                            <BlogPostCard 
                                key={post.slug} 
                                post={post} 
                                onClick={() => onNavigate(AppRoute.BLOG_POST, { slug: post.slug })} 
                            />
                        ))}
                    </div>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default BlogPage;