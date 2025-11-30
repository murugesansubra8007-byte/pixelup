import React, { useState, useEffect } from 'react';
import { AppRoute } from '../types';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { JobPosition, JOB_POSITIONS } from './careers';

interface CareersPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

// --- Components ---

const ApplicationForm: React.FC<{ job: JobPosition; onClose: () => void }> = ({ job, onClose }) => {
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would handle form data submission here
        console.log(`Submitting application for ${job.title}`);
        setSubmitted(true);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 animate-fade-in" onClick={onClose}>
            <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col animate-slide-in-up" onClick={(e) => e.stopPropagation()}>
                <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Apply for {job.title}</h2>
                        <p className="text-sm text-slate-500">{job.location} • {job.type}</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                {submitted ? (
                    <div className="p-8 text-center">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h3>
                        <p className="text-slate-500">Your application has been received. We will get back to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" name="name" placeholder="Full Name" required className="p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                            <input type="email" name="email" placeholder="Email Address" required className="p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                        </div>
                        <input type="tel" name="phone" placeholder="Phone Number" className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                        <div>
                            <label className="text-sm font-medium text-slate-600 mb-2 block">Resume/CV</label>
                            <input type="file" name="resume" required className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                        </div>
                        <textarea name="coverLetter" placeholder="Cover Letter (Optional)" rows={4} className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition"></textarea>
                        <div className="text-right pt-4">
                            <button type="submit" className="px-8 py-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">Submit Application</button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

const JobDetailModal: React.FC<{ job: JobPosition; onClose: () => void; onApply: () => void; }> = ({ job, onClose, onApply }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 animate-fade-in" onClick={onClose}>
            <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col animate-slide-in-up" onClick={(e) => e.stopPropagation()}>
                <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">{job.title}</h2>
                        <p className="text-sm text-slate-500">{job.location} • {job.type}</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <div className="p-8 overflow-y-auto space-y-8 text-slate-600">
                    <p className="leading-relaxed">{job.summary}</p>
                    <div>
                        <h4 className="font-bold text-slate-800 text-lg mb-3">Responsibilities</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm">{job.responsibilities.map((item, i) => <li key={i}>{item}</li>)}</ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 text-lg mb-3">Requirements</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm">{job.requirements.map((item, i) => <li key={i}>{item}</li>)}</ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 text-lg mb-3">What We Offer</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm">{job.offer.map((item, i) => <li key={i}>{item}</li>)}</ul>
                    </div>
                </div>
                <div className="px-8 py-5 border-t border-slate-100 text-right bg-slate-50 rounded-b-2xl"><button onClick={onApply} className="px-8 py-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">Apply for this position</button></div>
            </div>
        </div>
    );
};

const JobCard: React.FC<{ job: JobPosition; onView: () => void }> = ({ job, onView }) => (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <h3 className="text-xl font-bold text-slate-800">{job.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{job.location} • {job.type}</p>
        </div>
        <button onClick={onView} className="px-6 py-2.5 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-indigo-100 hover:text-indigo-700 transition-all flex-shrink-0">
            View Details
        </button>
    </div>
);

// --- Main Page ---

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, currentRoute }) => {
    const [viewingJob, setViewingJob] = useState<JobPosition | null>(null);
    const [applyingJob, setApplyingJob] = useState<JobPosition | null>(null);

    return (
        <div className="bg-slate-50 text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-4">
                            Join Our Team
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-500">
                            We're looking for passionate individuals to help us build the future of intelligent software. If you're excited about AI and love solving complex problems, we'd love to hear from you.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {JOB_POSITIONS.map(job => (
                            <JobCard key={job.id} job={job} onView={() => setViewingJob(job)} />
                        ))}
                    </div>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />

            {viewingJob && <JobDetailModal job={viewingJob} onClose={() => setViewingJob(null)} onApply={() => {
                setApplyingJob(viewingJob);
                setViewingJob(null);
            }} />}
            {applyingJob && <ApplicationForm job={applyingJob} onClose={() => setApplyingJob(null)} />}
        </div>
    );
};

export default CareersPage;