import React from 'react';
import { IconCode, IconQr, IconMap, IconFileText, IconServer, IconPenTool, IconBriefcase } from '../components/Icons';

export interface ProductDetail {
    id: string;
    title: string;
    tagline: string;
    description: string;
    features: { title: string; desc: string }[];
    whatsNew: string;
    icon: React.ReactElement;
    colorFrom: string;
    colorTo: string;
    textColor: string;
}

export const PRODUCT_DETAILS: Record<string, ProductDetail> = {
    'code-builder': {
        id: 'code-builder',
        title: "AI Code Builder",
        tagline: "Ship production-ready code in seconds.",
        description: "Stop writing boilerplate. Our AI Code Builder understands your architectural context and generates robust, type-safe code for React, Node.js, Python, and more. It helps you focus on logic, not syntax.",
        features: [
            { title: "Multi-Language Support", desc: "Expert generation for TypeScript, Python, Go, and SQL." },
            { title: "Context Aware", desc: "Understands your project structure and style guidelines." },
            { title: "Instant Preview", desc: "Visual feedback loop for UI components." }
        ],
        whatsNew: "Now powered by Gemini 2.5 Flash for 2x faster generation.",
        icon: React.createElement(IconCode),
        colorFrom: "from-blue-500",
        colorTo: "to-cyan-400",
        textColor: "text-blue-600"
    },
    'routy-maps': {
        id: 'routy-maps',
        title: "Routy Maps",
        tagline: "Location intelligence grounded in reality.",
        description: "Leverage Google Maps Grounding to find precise locations, business details, and address data. Perfect for logistics planning, travel apps, and real-time location services.",
        features: [
            { title: "Maps Grounding", desc: "Real-world data directly from Google Maps Platform." },
            { title: "Place Details", desc: "Get ratings, addresses, and coordinates instantly." },
            { title: "Smart Search", desc: "Natural language queries converted to geo-data." }
        ],
        whatsNew: "Enhanced grounding accuracy for rural locations.",
        icon: React.createElement(IconMap),
        colorFrom: "from-emerald-500",
        colorTo: "to-teal-400",
        textColor: "text-emerald-600"
    },
    'backend-analyzer': {
        id: 'backend-analyzer',
        title: "Backend Analyzer",
        tagline: "Fortify your server-side logic.",
        description: "Don't let security vulnerabilities slip into production. Our Backend Analyzer scans your code for SQL injections, race conditions, and performance bottlenecks, providing actionable refactoring tips.",
        features: [
            { title: "Security Audit", desc: "Detects OWASP Top 10 vulnerabilities automatically." },
            { title: "Performance Profiling", desc: "Identifies O(n^2) loops and memory leaks." },
            { title: "Code Quality", desc: "Enforces clean architecture patterns." }
        ],
        whatsNew: "Deep dependency scanning added.",
        icon: React.createElement(IconServer),
        colorFrom: "from-violet-500",
        colorTo: "to-purple-400",
        textColor: "text-violet-600"
    },
    'hr-templates': {
        id: 'hr-templates',
        title: "HR Templates",
        tagline: "Professional documents, zero legal jargon.",
        description: "Drafting contracts and policy updates shouldn't take all day. Generate compliant, professional HR documents tailored to your company's tone and local regulations.",
        features: [
            { title: "Custom Contracts", desc: "Offer letters, NDAs, and contractor agreements." },
            { title: "Policy Generator", desc: "Create employee handbooks and IT policies." },
            { title: "Tone Adjustment", desc: "Switch between formal, casual, or strict tones." }
        ],
        whatsNew: "Added support for international remote work contracts.",
        icon: React.createElement(IconBriefcase),
        colorFrom: "from-cyan-500",
        colorTo: "to-blue-400",
        textColor: "text-cyan-600"
    },
    'invoice-gen': {
        id: 'invoice-gen',
        title: "Invoice Gen",
        tagline: "Chaos to structure in one click.",
        description: "Freelancers and agencies often deal with messy email threads. Paste any unstructured billing text, and we'll convert it into a clean, calculated, and professional invoice ready for PDF export.",
        features: [
            { title: "Text-to-JSON", desc: "Extracts line items, dates, and totals accurately." },
            { title: "Auto-Calculation", desc: "Verifies sums and taxes automatically." },
            { title: "Professional Layout", desc: "Instant clean design for your brand." }
        ],
        whatsNew: "Multi-currency support is live.",
        icon: React.createElement(IconFileText),
        colorFrom: "from-amber-500",
        colorTo: "to-orange-400",
        textColor: "text-amber-600"
    },
    'task-assigner': {
        id: 'task-assigner',
        title: "Task Assigner",
        tagline: "From creative brief to Jira ticket.",
        description: "Project Managers love this. Paste a vague client request or a meeting transcript, and get a broken-down list of actionable tasks assigned to specific roles like UI Design, UX Research, and Frontend Dev.",
        features: [
            { title: "Role Extraction", desc: "Identifies who needs to do what." },
            { title: "Action Items", desc: "Converts prose into checklists." },
            { title: "Agile Ready", desc: "Formats output for Jira/Asana/Trello." }
        ],
        whatsNew: "Integration with Story Points estimation.",
        icon: React.createElement(IconPenTool),
        colorFrom: "from-pink-500",
        colorTo: "to-rose-400",
        textColor: "text-pink-600"
    },
    'qr-generator': {
        id: 'qr-generator',
        title: "QR Generator",
        tagline: "Bridge the physical and digital worlds.",
        description: "Create high-resolution QR codes for marketing campaigns, product packaging, or digital business cards. Customizable sizing ensures your codes remain scannable anywhere.",
        features: [
            { title: "High Res Export", desc: "Download PNGs ready for print." },
            { title: "Custom Content", desc: "Encode URLs, text, or contact info." },
            { title: "Instant Render", desc: "See your code update in real-time." }
        ],
        whatsNew: "Added support for WiFi access codes.",
        icon: React.createElement(IconQr),
        colorFrom: "from-slate-700",
        colorTo: "to-slate-900",
        textColor: "text-slate-700"
    }
};