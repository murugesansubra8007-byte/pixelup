import React, { useState } from 'react';
import { AppRoute } from '../types';
import { IconMail, IconPhone, IconMapPin } from '../components/Icons';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface ContactPageProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
}

const ContactInfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex-shrink-0 flex items-center justify-center text-indigo-600">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-slate-800">{title}</h3>
            <div className="text-slate-500 text-sm">{children}</div>
        </div>
    </div>
);

// --- Main Page ---

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, currentRoute }) => {
    const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to a server
        console.log('Form submitted:', formState);
        setSubmitted(true);
    };

    return (
        <div className="bg-slate-50 text-slate-700 font-sans leading-normal">
            <Navbar onNavigate={onNavigate} currentRoute={currentRoute} />

            <main className="py-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-4">Get in Touch</h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-500">We'd love to hear from you. Whether you have a question about our products, pricing, or anything else, our team is ready to answer all your questions.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <ContactInfoCard icon={<IconMail className="w-6 h-6" />} title="Email Us">
                            <a href="mailto:info@gopixelup.com" className="hover:text-indigo-600 transition-colors">info@gopixelup.com</a>
                        </ContactInfoCard>
                        <ContactInfoCard icon={<IconPhone className="w-6 h-6" />} title="Call Us">
                            <p>Mon-Fri from 9am to 5pm.</p>
                            <a href="tel:+918610282518" className="hover:text-indigo-600 transition-colors">+91 8610282518</a>
                        </ContactInfoCard>
                        <ContactInfoCard icon={<IconMapPin className="w-6 h-6" />} title="Our Office">
                            <p>8M, TB Link Road, Near Thirupathi Gounder Mahal,</p>
                            <p>Oldpet, Krishnagiri - 635001</p>
                        </ContactInfoCard>
                    </div>

                    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-slate-100">
                        {submitted ? (
                            <div className="text-center py-12">
                                <h2 className="text-2xl font-bold text-slate-800 mb-2">Thank you!</h2>
                                <p className="text-slate-500">Your message has been sent. We'll get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" name="name" placeholder="Your Name" required onChange={handleInputChange} className="p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                                <input type="email" name="email" placeholder="Your Email" required onChange={handleInputChange} className="p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                                <input type="text" name="subject" placeholder="Subject" required onChange={handleInputChange} className="md:col-span-2 p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition" />
                                <textarea name="message" placeholder="Your Message" rows={5} required onChange={handleInputChange} className="md:col-span-2 p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition"></textarea>
                                <div className="md:col-span-2 text-right">
                                    <button type="submit" className="px-8 py-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">Send Message</button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Map Section */}
                    <div className="mt-16 rounded-2xl overflow-hidden shadow-lg border border-slate-100 group">
                        <iframe
                            className="w-full transition-all duration-500 filter grayscale-[0.8] contrast-[1.2] opacity-70 group-hover:filter-none group-hover:opacity-100"
                            src="https://maps.google.com/maps?q=PixelUp%20Creatives%20-%20Meeyazh%20Studio%2C%208M%2C%20TB%20Link%20Road%2C%20Near%20Thirupathi%20Gounder%20Mahal%2C%20Oldpet%2C%20Krishnagiri%20-%20635001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </main>

            <div className="bg-white">
                <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                    <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">Ready to bring your ideas to life?</h2>
                    <p className="text-slate-500 mt-3 mb-6 max-w-md mx-auto">Let's collaborate and create something amazing together. Reach out to us today.</p>
                    <button onClick={() => onNavigate(AppRoute.CONTACT)} className="px-8 py-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">Start Building for free</button>
                </div>
            </div>
            <Footer onNavigate={onNavigate} />
        </div>
    );
};

export default ContactPage;