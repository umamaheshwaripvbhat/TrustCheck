"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MailSearch,
    TextQuote,
    Zap,
    ShieldQuestion,
    AlertTriangle,
    Sparkles,
    Activity,
    ExternalLink,
    CheckCircle,
    ShieldOff,
    Info,
    ArrowUpRight
} from 'lucide-react';
import axios from 'axios';

export default function EmailChecker() {
    const [emailText, setEmailText] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any

    const handleAnalyze = async () => {
        if (!emailText) return;
        setLoading(true);
        setResult(null);
        try {
            const response = await axios.post('http://localhost:5001/api/email/analyze', { emailText });
            setResult(response.data);
        } catch {
            alert('The AI intelligence link was severed. Please retry the terminal connection.');
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'High': return 'text-rose-500';
            case 'Medium': return 'text-amber-500';
            case 'Low': return 'text-green-500';
            default: return 'text-zinc-500';
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Lab Branding */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-10 border-b border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="relative z-10 space-y-4">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] font-black uppercase tracking-widest text-blue-400">
                        <Sparkles className="w-3 h-3 animate-pulse" />
                        <span>Intelligence Cluster Alpha-9</span>
                    </div>
                    <h1 className="text-4xl sm:text-7xl font-black text-text-primary tracking-tighter leading-[0.8] uppercase">Phishing<br /><span className="text-blue-500">Lab</span></h1>
                    <p className="text-text-secondary text-sm font-medium max-w-lg italic leading-relaxed">AI-powered multi-vector interrogation system. Deconstructing suspicious payload communication for behavioral anomalies.</p>
                </div>
                <div className="relative z-10 flex items-center space-x-6">
                    <div className="text-right">
                        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Node Status</p>
                        <p className="text-sm font-black text-green-500 uppercase tracking-tighter">Operational</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-blue-500 animate-pulse" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Interrogation Stage */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="glass-card rounded-[2.5rem] border border-white/5 relative overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
                        <div className="p-8 pb-0">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Input Payload Buffer</span>
                                </div>
                                <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">{emailText.length} Bytes Detected</span>
                            </div>
                        </div>
                        <textarea
                            value={emailText}
                            onChange={(e) => setEmailText(e.target.value)}
                            placeholder="Paste suspicious communication content here... system will scan for behavioral patterns, social engineering triggers, and malicious link structures."
                            className="w-full bg-transparent border-none outline-none text-text-primary text-lg min-h-[450px] p-8 pt-4 placeholder-zinc-800 font-medium leading-[1.6] resize-none relative z-10 tracking-tight"
                        />
                        <div className="p-8 border-t border-white/5 bg-white/[0.01] flex items-center justify-between relative z-10">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 cursor-pointer hover:bg-white/[0.08] transition-colors" title="Clear Buffer" onClick={() => setEmailText('')}>
                                    <ShieldOff className="w-4 h-4 text-zinc-500" />
                                </div>
                            </div>
                            <button
                                onClick={handleAnalyze}
                                disabled={loading || !emailText}
                                className="px-12 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-[1.5rem] transition-all shadow-xl uppercase tracking-[0.2em] text-[10px] flex items-center space-x-3 group/btn disabled:opacity-30 border border-white/10"
                            >
                                {loading ? (
                                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <Zap className="w-4 h-4 text-blue-200 fill-blue-200" />
                                )}
                                <span>{loading ? 'Interrogating Cluster...' : 'Initialize Interrogation'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Phrase Analysis */}
                    {result && result.suspiciousPhrases.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <TextQuote className="w-5 h-5 text-amber-500" />
                                    <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Suspicious Phrase Extraction</h3>
                                </div>
                                <span className="text-[10px] font-black text-amber-500/60 uppercase tracking-widest">{result.suspiciousPhrases.length} Vectors Found</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {result.suspiciousPhrases.map((phrase: string, i: number) => (
                                    <span key={i} className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-widest hover:bg-amber-500/20 transition-colors">
                                        {phrase}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Lab Diagnostics Area */}
                <div className="lg:col-span-5 space-y-8">
                    <AnimatePresence mode="wait">
                        {!result ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full flex flex-col items-center justify-center space-y-8 glass-card rounded-[3rem] border border-white/5 border-dashed p-16 text-center bg-white/[0.01]"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
                                    <div className="relative w-24 h-24 bg-white/[0.03] rounded-[2rem] border border-white/5 flex items-center justify-center">
                                        <MailSearch className="w-12 h-12 text-zinc-800" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-sm font-black text-zinc-500 uppercase tracking-widest">Diagnostic Standby</h3>
                                    <p className="text-xs text-zinc-700 font-bold uppercase tracking-[0.2em] leading-relaxed max-w-[200px] mx-auto">Feeding the AI cluster will initialize the diagnostic readouts.</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-8"
                            >
                                {/* Results Overview */}
                                <div className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group shadow-2xl">
                                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                                    <div className="relative z-10 text-center space-y-10">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Protocol Check</span>
                                            <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Lab-Verified</span>
                                        </div>

                                        <div className="relative flex items-center justify-center py-4">
                                            <div className="w-52 h-52 border-[16px] border-white/5 rounded-full" />
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <motion.span
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className={`text-6xl font-black tracking-tighter ${getRiskColor(result.riskLevel)}`}
                                                >
                                                    {result.phishingScore}%
                                                </motion.span>
                                                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] mt-2">Phishing Index</span>
                                            </div>
                                            <motion.svg className="absolute w-52 h-52 rotate-[-90deg]">
                                                <motion.circle
                                                    cx="104" cy="104" r="94"
                                                    fill="transparent"
                                                    stroke="currentColor"
                                                    strokeWidth="16"
                                                    strokeLinecap="round"
                                                    strokeDasharray="590"
                                                    initial={{ strokeDashoffset: 590 }}
                                                    animate={{ strokeDashoffset: 590 - (590 * result.phishingScore) / 100 }}
                                                    transition={{ duration: 2, ease: "circOut" }}
                                                    className={getRiskColor(result.riskLevel)}
                                                />
                                            </motion.svg>
                                        </div>

                                        <div className="space-y-2">
                                            <div className={`inline-flex items-center space-x-3 px-8 py-3 rounded-2xl glass-pill border border-white/10 ${getRiskColor(result.riskLevel)}`}>
                                                <AlertTriangle size={20} />
                                                <span className="text-2xl font-black uppercase tracking-tighter">{result.riskLevel} Risk Payload</span>
                                            </div>
                                            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">Heuristic Consensus Reached</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Link Diagnostics */}
                                {result.suspiciousLinks.length > 0 && (
                                    <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                                        <div className="flex items-center space-x-3">
                                            <ExternalLink className="w-5 h-5 text-blue-500" />
                                            <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">URL Interrogation</h3>
                                        </div>
                                        <div className="space-y-4">
                                            {result.suspiciousLinks.map((link: string, i: number) => (
                                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.04] transition-all cursor-pointer">
                                                    <span className="text-[10px] font-black text-zinc-400 truncate max-w-[200px]">{link}</span>
                                                    <ArrowUpRight size={14} className="text-zinc-600 group-hover:text-blue-500 transition-colors" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Behavioral pattern analysis */}
                                <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                                    <div className="flex items-center space-x-3">
                                        <Activity className="w-5 h-5 text-purple-500" />
                                        <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Behavioral Patterns</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {result.behavioralAnalysis.map((behavior: string, i: number) => (
                                            <div key={i} className="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                                <div className="p-2 rounded-lg bg-purple-500/10 shrink-0">
                                                    <Zap className="w-3.5 h-3.5 text-purple-500" />
                                                </div>
                                                <p className="text-[11px] text-zinc-400 font-bold tracking-tight uppercase leading-relaxed">{behavior}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Recommendations */}
                                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-b from-blue-500/[0.03] to-transparent space-y-8">
                                    <div className="flex items-center space-x-3">
                                        <ShieldQuestion className="w-5 h-5 text-blue-500" />
                                        <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Lab Recommendations</h3>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-4 text-sm font-medium leading-relaxed italic">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <CheckCircle size={14} className="text-green-500" />
                                                <span className="text-[10px] font-black text-green-500 uppercase tracking-[0.2em]">Safe Protocols</span>
                                            </div>
                                            {result.recommendations.safeActions.map((action: string, i: number) => (
                                                <p key={i} className="text-text-secondary pl-6 border-l border-green-500/20">{action}</p>
                                            ))}
                                        </div>

                                        <div className="space-y-4 text-sm font-medium leading-relaxed italic">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <AlertTriangle size={14} className="text-rose-500" />
                                                <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em]">Danger Warnings</span>
                                            </div>
                                            {result.recommendations.warnings.map((warning: string, i: number) => (
                                                <p key={i} className="text-text-secondary pl-6 border-l border-rose-500/20">{warning}</p>
                                            ))}
                                        </div>

                                        <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-start space-x-4">
                                            <Info className="w-5 h-5 text-blue-400 shrink-0" />
                                            <div>
                                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">Pro Intel Tip</span>
                                                <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-tight leading-normal">{result.recommendations.tip}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
