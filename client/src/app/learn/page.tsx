"use client";

import { motion } from 'framer-motion';
import {
    BookOpen,
    ShieldCheck,
    Lock,
    Search,
    Zap,
    ArrowUpRight,
    Play,
    Clock,
    Layout,
    Globe
} from 'lucide-react';

const categories = [
    { name: 'Core Basics', icon: ShieldCheck, count: 12 },
    { name: 'Phishing Defense', icon: Zap, count: 8 },
    { name: 'Advanced Encryption', icon: Lock, count: 5 },
    { name: 'Domain Safety', icon: Globe, count: 10 }
];

const articles = [
    {
        title: 'Heuristic Pulse: How AI Detects Scams Before Humans Do',
        description: 'Exploring the technical layers of pattern recognition and behavioral analysis used in modern cybersecurity engines.',
        category: 'Core Basics',
        author: 'Security Lab 01',
        time: '8 min read',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'The Evolution of Typosquatting in 2024',
        description: 'Beyond look-alike domains—analyzingpunycode attacks and homograph deception techniques.',
        category: 'Phishing Defense',
        author: 'Neural Node 4',
        time: '12 min read',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Multi-Vector URL Spoofing: A Technical Deep Dive',
        description: 'How malicious actors leverage legitimate infrastructure to mask phishing payloads.',
        category: 'Advanced Encryption',
        author: 'Core Dev',
        time: '15 min read',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800'
    }
];

export default function LearnHub() {
    return (
        <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <div className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-600/5 to-transparent" />
                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-purple-500/20 text-[10px] font-black uppercase tracking-widest text-purple-400"
                    >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Intelligence Education Hub</span>
                    </motion.div>
                    <h1 className="text-5xl sm:text-7xl font-black text-text-primary tracking-tighter leading-none">Decode the<br /><span className="text-purple-500 italic">Threat Landscape</span></h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto font-medium">
                        Master the technical concepts of digital trust and cybersecurity. Our research-driven guides help you stay ahead of sophisticated social engineering.
                    </p>
                    <div className="flex items-center justify-center space-x-4 pt-4">
                        <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-3 group cursor-pointer hover:bg-white/10 transition-all">
                            <Search className="w-4 h-4 text-text-secondary group-hover:text-purple-400 transition-colors" />
                            <span className="text-[11px] font-black text-text-secondary uppercase tracking-widest">Search Knowledge Base</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                {categories.map((cat, i) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-8 rounded-[2rem] border border-white/5 hover:border-purple-500/20 transition-all group cursor-pointer relative overflow-hidden"
                    >
                        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <cat.icon className="w-32 h-32 text-purple-500" />
                        </div>
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 w-fit mb-6 text-text-secondary group-hover:text-purple-400 transition-colors">
                            <cat.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-text-primary tracking-tight mb-2">{cat.name}</h3>
                        <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest">{cat.count} Intelligence Packs</p>
                    </motion.div>
                ))}
            </div>

            {/* Featured Articles */}
            <div className="space-y-10">
                <div className="flex items-center justify-between px-6">
                    <h2 className="text-2xl font-black text-text-primary uppercase tracking-tight">Technical Research</h2>
                    <button className="text-[10px] font-black text-text-secondary hover:text-white uppercase tracking-widest transition-colors">View All Archive</button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
                    {articles.map((article, i) => (
                        <motion.div
                            key={article.title}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                            className="flex flex-col glass-card rounded-[2.5rem] border border-white/5 overflow-hidden group hover:border-purple-500/20 transition-all"
                        >
                            <div className="relative aspect-video overflow-hidden">
                                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /> {/* eslint-disable-line @next/next/no-img-element */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[9px] font-black uppercase tracking-widest text-white">
                                    {article.category}
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center shadow-2xl">
                                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                                    </div>
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col space-y-4">
                                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-text-secondary">
                                    <div className="flex items-center space-x-2">
                                        <Clock className="w-3 h-3" />
                                        <span>{article.time}</span>
                                    </div>
                                    <span>By {article.author}</span>
                                </div>
                                <h3 className="text-xl font-black text-text-primary leading-tight tracking-tight group-hover:text-purple-400 transition-colors">{article.title}</h3>
                                <p className="text-sm text-text-secondary font-medium leading-relaxed flex-1">{article.description}</p>
                                <button className="flex items-center space-x-2 text-[10px] font-black text-text-primary uppercase tracking-[0.2em] pt-6 group/btn">
                                    <span>Full Interrogation</span>
                                    <div className="p-2 rounded-lg bg-white/5 group-hover/btn:bg-purple-600/20 group-hover/btn:text-purple-400 transition-all">
                                        <ArrowUpRight className="w-3.5 h-3.5" />
                                    </div>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Newsletter/Alert Section */}
            <div className="px-4">
                <div className="glass-card p-12 rounded-[3.5rem] border border-white/5 bg-gradient-to-r from-purple-600/10 via-purple-600/5 to-transparent relative overflow-hidden group">
                    <div className="absolute -right-20 -top-20 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                        <Zap className="w-96 h-96 text-purple-500" />
                    </div>
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-black text-text-primary tracking-tighter leading-none">Security<br />Intelligence Feed</h2>
                            <p className="text-lg text-text-secondary font-medium leading-relaxed">Join 50,000+ engineers receiving weekly deep-dives into detected threat vectors and zero-day patterns.</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="email"
                                    placeholder="Enter encrypted email address"
                                    className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500/50 transition-all text-sm font-bold placeholder-text-secondary"
                                />
                                <button className="px-10 py-4 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl transition-all shadow-xl uppercase tracking-widest text-xs">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: 'Weekly Reports', value: '52', icon: Layout },
                                    { label: 'Threat Nodes', value: '14k', icon: Globe },
                                    { label: 'Active Alerts', value: '182', icon: ShieldCheck },
                                    { label: 'Zero Days', value: '09', icon: Zap }
                                ].map((item) => (
                                    <div key={item.label} className="p-6 rounded-[2rem] bg-white/[0.03] border border-white/5">
                                        <div className="p-3 rounded-xl bg-purple-600/10 w-fit mb-4">
                                            <item.icon className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <p className="text-2xl font-black text-text-primary tracking-tight">{item.value}</p>
                                        <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
