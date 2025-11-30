import React, { useState, useRef, useEffect } from 'react';
import { AppRoute } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer'; // Assuming a dark-themed footer might be needed separately
import { IconCode, IconUsers, IconLayoutGrid, IconPenTool, IconServer, IconBriefcase } from '../components/Icons';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 backdrop-blur-sm">
        <div className="w-12 h-12 rounded-lg bg-slate-700 flex-shrink-0 flex items-center justify-center text-teal-400 mb-4">
            {icon}
        </div>
        <h3 className="font-bold text-slate-100 mb-2">{title}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
    </div>
);

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="group relative bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center transition-all duration-300 hover:border-teal-500/50 hover:-translate-y-2">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
        <div className="relative">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-slate-700 flex items-center justify-center text-teal-400 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
        </div>
    </div>
);

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center gap-1 text-amber-400">
        {[...Array(5)].map((_, i) => (
            <svg key={i} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={i < rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
        ))}
    </div>
);

const ReviewCard: React.FC<{ quote: string; author: string; rating: number; imageUrl: string; }> = ({ quote, author, rating, imageUrl }) => (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <img src={imageUrl} alt={author} className="w-11 h-11 rounded-full object-cover" />
                <div>
                    <h4 className="font-bold text-white">{author}</h4>
                    <p className="text-xs text-slate-400">Google Review</p>
                </div>
            </div>
            <StarRating rating={rating} />
        </div>
        <p className="text-slate-300 leading-relaxed text-sm flex-grow">"{quote}"</p>
    </div>
);

const IconChevronDown: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>
);

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-slate-700 py-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left gap-4"
            >
                <h4 className="font-semibold text-lg text-white hover:text-teal-400 transition-colors">{question}</h4>
                <IconChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden"><p className="pt-4 text-slate-400">{answer}</p></div>
            </div>
        </div>
    );
};

// --- New Icons for Roadmap ---
const IconDollarSign: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);

const IconRocket: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.11S5.21 15.24 4.5 16.5z"></path><path d="m12 15-3-3a2.25 2.25 0 0 1 0-3l3-3a2.25 2.25 0 0 1 3 0l3 3a2.25 2.25 0 0 1 0 3l-3 3a2.25 2.25 0 0 1-3 0z"></path><path d="m22 2-3 3"></path></svg>
);

const IconFeather: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
);


const RoadmapItem: React.FC<{ year: string; icon: React.ReactNode; children: React.ReactNode; align: 'left' | 'right' }> = ({ year, icon, children, align }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target); // Animate only once
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.5 // Trigger when 50% of the item is visible
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    const isLeft = align === 'left';

    const content = (
        <div className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg w-full transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="font-bold text-teal-400 mb-2">{year}</h4>
            <p className="text-slate-300 text-sm">{children}</p>
        </div>
    );

    const centerLine = (
        <div className="relative w-20 flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-slate-700"></div>
            <div className={`absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-800 border-4 border-slate-700 z-10 flex items-center justify-center text-teal-400 transition-transform duration-300 ${isVisible ? 'scale-100' : 'scale-0'}`}>
                {icon}
            </div>
        </div>
    );

    return (
        <div className="flex items-center w-full">
            {isLeft ? <div ref={ref}>{content}</div> : <div className="w-full"></div>}
            {centerLine}
            {!isLeft ? <div ref={ref}>{content}</div> : <div className="w-full"></div>}
        </div>
    );
};

// --- Main Page ---

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, currentRoute }) => {
    const roadmap = [
        { year: '2018', description: 'PixelUp Atelier begins its journey as a one-person freelance service specializing in graphic design and video editing.', icon: <IconPenTool className="w-5 h-5" /> },
        { year: '2019', description: 'Expanded to a small team of three, adding web development and branding to our list of client services.', icon: <IconUsers className="w-5 h-5" /> },
        { year: '2020', description: 'Amidst growing client work, we shifted focus to build internal tools to automate our own creative and development workflows.', icon: <IconServer className="w-5 h-5" /> },
        { year: '2021', description: 'The first prototype of the AI Code Builder was developed, showing massive potential to reduce boilerplate code.', icon: <IconCode className="w-5 h-5" /> },
        { year: '2022', description: 'Secured seed funding to formally establish PixelUp Atelier as a product company and expand the engineering team.', icon: <IconDollarSign className="w-5 h-5" /> },
        { year: '2024', description: 'Launched the private beta of our AI utility suite, gathering invaluable feedback from early adopters.', icon: <IconBriefcase className="w-5 h-5" /> },
        { year: '2025', description: 'Public launch of PixelUp Atelier, with a mission to provide intelligent tools for modern workflows to everyone.', icon: <IconRocket className="w-5 h-5" /> },
    ];

    const values = [
        { icon: <IconRocket className="w-6 h-6" />, title: 'Drive Innovation', description: 'We are pioneers at heart, constantly exploring new technologies and ideas to push the boundaries of what\'s possible.' },
        { icon: <IconUsers className="w-6 h-6" />, title: 'Be Customer-Obsessed', description: 'Our users are at the center of everything we do. We listen intently and build solutions that solve their real-world problems.' },
        { icon: <IconFeather className="w-6 h-6" />, title: 'Embrace Simplicity', description: 'We believe powerful tools can also be elegant and easy to use. We strive for clarity and simplicity in our design and engineering.' },
        { icon: <IconPenTool className="w-6 h-6" />, title: 'Uphold Craftsmanship', description: 'We take pride in our work, paying attention to the details that transform a good product into a great one.' },
    ];

    const testimonials = [
        { author: 'Priya K.', rating: 5, quote: 'PixelUp Creatives brought our brand to life with their incredible design work. The team at Meeyazh Studio is professional, responsive, and exceptionally talented. Highly recommended!', imageUrl: 'https://i.pravatar.cc/150?img=25' },
        { author: 'Arjun S.', rating: 5, quote: 'The video editing service was top-notch. They understood our vision perfectly and delivered a final product that exceeded our expectations. Will definitely be working with them again.', imageUrl: 'https://i.pravatar.cc/150?img=32' },
        { author: 'Anika V.', rating: 4, quote: 'A great experience overall. The graphic design work was creative and aligned well with our marketing goals. There were a few minor revisions, but they were handled promptly.', imageUrl: 'https://i.pravatar.cc/150?img=45' },
    ];

    const faqs = [
        { question: 'How is my data used for AI generation?', answer: 'Your input data is processed solely to generate a response and is never stored on our servers or used to train our public models. We are committed to data privacy and security.' },
        { question: 'Is there a free trial available?', answer: 'Yes! All of our tools are free to use during our public beta period. We believe in letting you experience the value of our products firsthand before any commitment.' },
        { question: 'What technologies do you support?', answer: 'Our AI Code Builder supports a wide range of languages including TypeScript/JavaScript (React, Node.js), Python, Go, and SQL. We are constantly expanding our support based on user feedback.' },
        { question: 'Can I integrate PixelUp with my existing tools?', answer: 'Absolutely. Our tools are designed to be flexible. While we offer a user-friendly web interface, many of our utilities will also be available via API for seamless integration into your custom workflows.' },
    ];

    return (
        <div className="bg-slate-900 text-slate-300 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main>
                {/* Hero Section */}
                <section className="relative py-32 md:py-48 px-6 text-center overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900 z-0">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(20,184,166,0.15)_0%,_transparent_40%)] animate-pulse-slow"></div>
                    </div>
                    <div className="relative z-10">
                        <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-300 mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            We're on a mission to make work flow.
                        </h1>
                        <p className="max-w-3xl mx-auto text-lg text-slate-400 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                            At PixelUp Atelier, we believe that the best work happens when talented people are free from tedious, repetitive tasks. Our suite of AI-powered tools is designed to automate the mundane, allowing developers, designers, and managers to focus on high-impact, creative problem-solving. We're a small, passionate team dedicated to building beautiful, intelligent software that just works.
                        </p>
                    </div>
                </section>
                
                <div className="py-20 px-6">
                  <div className="max-w-5xl mx-auto">
                    {/* Features Section */}
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">Our Core Principles</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <FeatureCard icon={<IconCode className="w-6 h-6" />} title="AI-Powered Automation" description="We leverage the latest in artificial intelligence to automate repetitive tasks, freeing you to focus on creative and strategic work." />
                            <FeatureCard icon={<IconUsers className="w-6 h-6" />} title="Developer-First Experience" description="Our tools are built by developers, for developers. We prioritize clean APIs, great documentation, and a seamless user experience." />
                            <FeatureCard icon={<IconLayoutGrid className="w-6 h-6" />} title="Seamless Integration" description="PixelUp utilities are designed to fit into your existing workflow, not disrupt it. They work with the tools you already know and love." />
                        </div>
                    </div>

                    {/* Values Section */}
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">Our Company Values</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {values.map((value) => (
                                <ValueCard key={value.title} icon={value.icon} title={value.title} description={value.description} />
                            ))}
                        </div>
                    </div>

                    {/* Roadmap Section */}
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">Our Journey</h2>
                        </div>
                        <div className="relative flex flex-col gap-12">
                            {roadmap.map((item, index) => (
                                <RoadmapItem key={item.year} year={item.year} icon={item.icon} align={index % 2 === 0 ? 'left' : 'right'}>
                                    {item.description}
                                </RoadmapItem>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
                        </div>
                        <div className="max-w-3xl mx-auto">
                            {faqs.map((faq) => (
                                <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
                            ))}
                        </div>
                    </div>

                    {/* Testimonials Section */}
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">What Our Users Say</h2>
                        </div>
                        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                            {testimonials.map((testimonial) => (
                                <ReviewCard key={testimonial.author} {...testimonial} />
                            ))}
                        </div>
                    </div>
                  </div>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default AboutPage;