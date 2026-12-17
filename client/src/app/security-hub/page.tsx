"use client";

import { motion } from 'framer-motion';
import {
    ShieldCheck,
    Zap,
    Lock,
    Search,
    ArrowUpRight,
    Play,
    Clock,
    Layout,
    Globe,
    BookOpen,
    Info,
    HelpCircle,
    Fingerprint,
    Eye
} from 'lucide-react';

const articles = [
    {
        title: 'How to Detect Phishing: A Forensic Guide',
        description: 'Analyzing hidden headers, punycode deception, and urgent psychological triggers used by modern threat actors.',
        category: 'Forensics',
        author: 'Cyber Lab 01',
        time: '12 min read',
        icon: Fingerprint,
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Common Scam Patterns in 2024',
        description: 'From invoice fraud to "official" support impersonation—mapping the global landscape of social engineering.',
        category: 'Patterns',
        author: 'Neural Node 4',
        time: '8 min read',
        icon: Zap,
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Safe Browsing Checklist: 10 Absolute Rules',
        description: 'The definitive protocol for maintaining digital sovereignty in an era of zero-day browser exploits.',
        category: 'Protocols',
        author: 'Security Lead',
        time: '5 min read',
        icon: ShieldCheck,
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'URL Red Flags: Beyond the Lock Icon',
        description: 'Why HTTPS is no longer enough. Deconstructing sub-domains, TLD reputation, and redirection loops.',
        category: 'Infrastructure',
        author: 'Net Analyst',
        time: '15 min read',
        icon: Globe,
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800'
    }
];

export default function SecurityHub() {
    return (
        <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <div className="relative py-20 overflow-hidden border-b border-white/5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
                <div className="relative z-10 max-w-4xl space-y-8">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[9px] font-black uppercase tracking-[0.3em] text-purple-400">
                        <BookOpen className="w-3 h-3" />
                        <span>Intelligence Education Hub</span>
                    </div>
                    <h1 className="text-5xl sm:text-8xl font-black text-text-primary tracking-tighter leading-[0.85] uppercase">Security<br /><span className="text-purple-500 italic">Hub</span></h1>
                    <p className="text-xl text-text-secondary max-w-2xl font-medium leading-relaxed italic">
                        The definitive authority on digital threat intelligence. Master the technical patterns of scams and protect your digital footprint.
                    </p>
                </div>
            </div>

            {/* Articles Grid */}
            <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                            <h2 className="text-2xl font-black text-text-primary uppercase tracking-tight">Technical Intelligence</h2>
                        </div>
                        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-none">Research-driven deep dives into vector analysis</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                            <input
                                type="text"
                                placeholder="Search Archive..."
                                className="bg-white/[0.03] border border-white/10 rounded-xl pl-12 pr-6 py-3 text-xs font-bold outline-none focus:border-purple-500/50 transition-all w-64"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                    {articles.map((article, i) => (
                        <motion.div
                            key={article.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative glass-card rounded-[3.5rem] border border-white/5 overflow-hidden flex flex-col sm:flex-row shadow-2xl hover:border-purple-500/20 transition-all"
                        >
                            <div className="w-full sm:w-1/2 relative overflow-hidden aspect-[4/5] sm:aspect-auto">
                                <img src={article.image} alt={article.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                                <div className="absolute top-8 left-8 p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                                    <article.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <div className="w-full sm:w-1/2 p-10 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
                                        <span>{article.category}</span>
                                        <span>{article.time}</span>
                                    </div>
                                    <h3 className="text-2xl font-black text-text-primary leading-[1.1] tracking-tight group-hover:text-purple-400 transition-colors uppercase">{article.title}</h3>
                                    <p className="text-sm text-text-secondary font-medium leading-relaxed italic line-clamp-3">{article.description}</p>
                                </div>
                                <button className="mt-8 flex items-center space-x-2 text-[10px] font-black text-text-primary uppercase tracking-[0.3em] group/btn">
                                    <span>Initiate Read</span>
                                    <ArrowUpRight size={14} className="text-purple-500 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* How we calculate scores */}
            <div className="px-4">
                <div className="glass-card p-12 rounded-[4rem] border border-blue-500/20 bg-blue-600/[0.03] relative overflow-hidden">
                    <div className="absolute -left-20 -bottom-20 opacity-5">
                        <Activity className="w-96 h-96 text-blue-500" />
                    </div>
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] font-black uppercase tracking-[0.3em] text-blue-400">
                                    <HelpCircle className="w-3 h-3" />
                                    <span>Algorithm Transparency</span>
                                </div>
                                <h2 className="text-4xl font-black text-text-primary tracking-tighter leading-none uppercase">How TrustCheck<br /><span className="text-blue-500">Heuristics Work</span></h2>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { title: 'Multi-Vector Analysis', desc: 'We scan domains across 15+ vectors including TLD reputation, punycode matching, and SSL certificate age.' },
                                    { title: 'Global Threat Clusters', desc: 'Real-time synchronization with international security databases and zero-day alert feeds.' },
                                    { title: 'Behavioral Neural Engine', desc: 'Our AI analyzes the structural psychology of page content to detect social engineering triggers.' }
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start space-x-6 group">
                                        <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-blue-400 font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            0{i + 1}
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-sm font-black text-text-primary uppercase tracking-widest">{step.title}</h4>
                                            <p className="text-[11px] text-text-secondary font-medium leading-normal italic">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-10 space-y-8">
                            <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-start space-x-4">
                                <Info className="w-5 h-5 text-blue-400 shrink-0" />
                                <div>
                                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">Our Scoring Philosophy</span>
                                    <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-tight leading-normal">TrustCheck scores are not just static blacklists. They are living risk indices—the higher the score, the more technical anomalies our engine has detected in the domain's DNA.</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                                    <p className="text-3xl font-black text-text-primary tracking-tighter">0.02s</p>
                                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mt-1">Latency per Scan</p>
                                </div>
                                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                                    <p className="text-3xl font-black text-text-primary tracking-tighter">1.2M+</p>
                                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mt-1">Patterns Indexed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Added missing icon import for calculations section
import { Activity } from 'lucide-react';
