"use client";

import { motion } from 'framer-motion';
import {
    Chrome,
    ShieldCheck,
    Zap,
    Bell,
    Eye,
    Monitor,
    MousePointer,
    Download,
    Sparkles,
    CheckCircle2,
    ArrowRight
} from 'lucide-react';
import { useState } from 'react';

export default function ExtensionPage() {
    const [subscribed, setSubscribed] = useState(false);

    const features = [
        { title: 'Real-time Shield', desc: 'Active scanning as you browse. Detects threats before you even click.', icon: ShieldCheck, color: 'text-green-500' },
        { title: 'One-Click Interrogation', desc: 'Right-click any link to run a deep heuristic scan instantly.', icon: MousePointer, color: 'text-blue-500' },
        { title: 'Scam Database Link', desc: 'Synchronized with our global security index for zero-day protection.', icon: Zap, color: 'text-amber-500' },
        { title: 'Contextual Alerts', desc: 'Subtle browser notifications for high-risk domains and data leaks.', icon: Bell, color: 'text-rose-500' }
    ];

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <div className="relative pt-20 pb-12 overflow-hidden border-b border-white/5">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="flex items-center space-x-3">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">
                                <Chrome className="w-3.5 h-3.5" />
                                <span>Chrome Extension</span>
                            </div>
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-[10px] font-black uppercase tracking-[0.3em] text-rose-500">
                                <span>Coming Soon</span>
                            </div>
                        </div>
                        <h1 className="text-6xl sm:text-8xl font-black text-text-primary tracking-tighter leading-[0.8] uppercase">The Browsers<br /><span className="text-blue-500 italic">Bodyguard</span></h1>
                        <p className="text-xl text-text-secondary max-w-xl font-medium leading-relaxed italic">
                            Experience the power of TrustCheck integrated into your workflow. Real-time protection, forensic interrogation, and silent monitoring.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-3xl transition-all shadow-2xl flex items-center justify-center space-x-3 group uppercase tracking-widest text-xs border border-white/10">
                                <Download size={18} />
                                <span>Pre-Register Now</span>
                            </button>
                            <div className="px-8 py-5 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center space-x-3 text-white/40 grayscale">
                                <Chrome size={18} />
                                <span className="font-bold uppercase tracking-widest text-[10px]">Add to Chrome</span>
                            </div>
                        </div>
                    </div>

                    {/* Mockup Placeholder */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
                        <div className="relative glass-card rounded-[3rem] border border-white/10 overflow-hidden shadow-3xl bg-zinc-900/50">
                            <div className="bg-zinc-800/80 px-6 py-4 flex items-center space-x-2 border-b border-white/5">
                                <div className="flex space-x-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                                </div>
                                <div className="flex-1 bg-black/20 rounded-lg px-4 py-1.5 text-[10px] text-zinc-600 font-mono">
                                    https://secure-banking-verify.net
                                </div>
                            </div>
                            <div className="p-12 relative h-[400px] flex items-center justify-center">
                                {/* Simulated Extension Modal */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="w-full max-w-[320px] glass-card rounded-[2rem] border border-white/20 p-8 shadow-2xl bg-zinc-900/90 relative z-10"
                                >
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                                            <ShieldCheck className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest">High Risk</p>
                                            <p className="text-lg font-black text-rose-500 tracking-tighter">84% Phishing</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4 mb-8">
                                        <p className="text-xs font-black text-text-primary uppercase tracking-tight">Security Block Active</p>
                                        <p className="text-[10px] text-text-secondary leading-normal italic">This domain exhibits behavioral patterns linked to financial credential theft.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="w-full py-3 rounded-xl bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest text-center">Get Me Out of Here</div>
                                        <div className="w-full py-3 rounded-xl bg-white/5 text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">Show Details Anyway</div>
                                    </div>
                                </motion.div>

                                {/* Background Graphics */}
                                <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                                    <Monitor className="w-64 h-64 text-blue-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                {features.map((feature, i) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-8 rounded-[2.5rem] border border-white/5 hover:border-blue-500/20 transition-all group"
                    >
                        <div className={`p-4 rounded-2xl bg-white/[0.03] border border-white/5 w-fit mb-6 ${feature.color} group-hover:bg-blue-600 group-hover:text-white transition-all`}>
                            <feature.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-text-primary tracking-tight mb-2 uppercase">{feature.title}</h3>
                        <p className="text-[11px] text-text-secondary font-medium leading-relaxed italic">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Email Signup */}
            <div className="px-4">
                <div className="glass-card p-16 rounded-[4rem] border border-white/5 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/5 relative overflow-hidden">
                    <div className="absolute -right-20 -bottom-20 opacity-10">
                        <Sparkles className="w-96 h-96 text-blue-500" />
                    </div>
                    <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-4xl sm:text-6xl font-black text-text-primary tracking-tighter leading-[0.9] uppercase">Join the Alpha<br /><span className="text-blue-500">Intelligence Fleet</span></h2>
                            <p className="text-lg text-text-secondary font-medium italic">Get exclusive early access to the TrustCheck Chrome Extension and shape the future of browser security.</p>
                        </div>

                        {!subscribed ? (
                            <form
                                onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
                                className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
                            >
                                <input
                                    type="email"
                                    required
                                    placeholder="your-encrypted@email.com"
                                    className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all text-sm font-bold placeholder-zinc-700"
                                />
                                <button className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-zinc-200 transition-all uppercase tracking-widest text-[10px] flex items-center justify-center space-x-2">
                                    <span>Secure Seat</span>
                                    <ArrowRight size={14} />
                                </button>
                            </form>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="p-8 rounded-[2.5rem] bg-green-500/10 border border-green-500/20 flex flex-col items-center space-y-4"
                            >
                                <CheckCircle2 className="w-12 h-12 text-green-500" />
                                <div className="space-y-1">
                                    <p className="text-lg font-black text-text-primary uppercase tracking-tight">Deployment Scheduled</p>
                                    <p className="text-[11px] text-green-500/80 font-black uppercase tracking-widest">You're on the priority list for Cluster Alpha-01.</p>
                                </div>
                            </motion.div>
                        )}

                        <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Limited to 5,000 global nodes for initial rollout.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
