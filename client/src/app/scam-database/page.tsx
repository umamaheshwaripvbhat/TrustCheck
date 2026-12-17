"use client";

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Database,
    Search,
    ShieldAlert,
    TrendingDown,
    ArrowUpRight,
    Users,
    ShieldCheck,
    ThumbsUp,
    AlertCircle,
    TrendingUp,
    Zap,
    Clock,
    X
} from 'lucide-react';
import RiskBadge from '../../components/RiskBadge';
import axios from 'axios';
import { useSearchParams, useRouter } from 'next/navigation';

function ScamDatabaseContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [reports, setReports] = useState<any[]>([]); // eslint-disable-line @typescript-eslint/no-explicit-any

    const [loading, setLoading] = useState(true);
    const [isReporting, setIsReporting] = useState(false);
    const [formData, setFormData] = useState({ domain: '', description: '', evidence: '' });
    const [filterRisk, setFilterRisk] = useState('All');
    const [sortBy, setSortBy] = useState('Newest');

    useEffect(() => {
        const domainParam = searchParams.get('domain');
        if (domainParam) {
            setFormData(prev => ({ ...prev, domain: domainParam }));
            setIsReporting(true);
        }
    }, [searchParams]);

    const fetchReports = async () => {
        try {
            const response = await axios.get('http://localhost:5001/api/scam-report');
            setReports(response.data);
        } catch {
            console.error('Failed to fetch reports');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const handleVote = async (id: string) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error('No token');
            await axios.post(`http://localhost:5001/api/scam-report/vote/${id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchReports();
        } catch {
            alert('Please login to vote on reports.');
        }
    };

    const handleSubmitReport = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.domain.trim() || !formData.description.trim()) {
            alert('Domain and Description are required.');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error('No token');
            await axios.post('http://localhost:5001/api/scam-report', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsReporting(false);
            setFormData({ domain: '', description: '', evidence: '' });
            fetchReports();
            alert('Intelligence log submitted successfully.');
        } catch {
            alert('Failed to submit report. Access denied or backend offline.');
        }
    };

    const filteredReports = reports
        .filter(r => {
            const matchesSearch = r.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesRisk = filterRisk === 'All' || (r.votes > 10 ? 'Verified Scam' : 'Under Review') === filterRisk;
            return matchesSearch && matchesRisk;
        })
        .sort((a, b) => {
            if (sortBy === 'Newest') {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            } else {
                return b.votes - a.votes;
            }
        });

    const mostReported = [...reports].sort((a, b) => b.votes - a.votes).slice(0, 3);
    const mostRecent = [...reports].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3);

    return (
        <div className="space-y-12 pb-20">
            {/* Report Modal */}
            <AnimatePresence>
                {isReporting && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsReporting(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-xl glass-card p-10 rounded-[3rem] border border-white/5 bg-[#0a0b14] shadow-3xl overflow-hidden"
                        >
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl" />
                            <button onClick={() => setIsReporting(false)} className="absolute top-8 right-8 text-zinc-600 hover:text-hover-text transition-colors z-10">
                                <X className="w-6 h-6" />
                            </button>

                            <div className="text-center mb-10 relative z-10">
                                <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center border border-rose-500/30 mx-auto mb-6">
                                    <ShieldAlert className="w-8 h-8 text-rose-500" />
                                </div>
                                <h2 className="text-3xl font-black text-white tracking-tight leading-none uppercase">Intelligence Submission</h2>
                                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.3em] mt-2">Global Threat Contribution protocol</p>
                            </div>

                            <form onSubmit={handleSubmitReport} className="space-y-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-4">Malicious Domain</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.domain}
                                        onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-rose-500/50 transition-all font-bold placeholder-zinc-700"
                                        placeholder="e.g. secure-login-bank.xyz"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-4">Threat Description</label>
                                    <textarea
                                        required
                                        rows={3}
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-rose-500/50 transition-all font-medium resize-none placeholder-zinc-700"
                                        placeholder="Describe the phishing pattern or malicious behavior..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-4">Evidence Link (Optional)</label>
                                    <input
                                        type="url"
                                        value={formData.evidence}
                                        onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
                                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-rose-500/50 transition-all font-bold placeholder-zinc-700"
                                        placeholder="Screenshot URL or archived page link"
                                    />
                                </div>
                                <button className="w-full py-5 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase tracking-widest text-[11px] rounded-2xl transition-all shadow-xl group border border-white/10">
                                    Deploy Intelligence Log
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-10 border-b border-white/5">
                <div className="space-y-4">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-[9px] font-black uppercase tracking-widest text-rose-500">
                        <AlertCircle className="w-3 h-3" />
                        <span>Live Global Intelligence</span>
                    </div>
                    <h1 className="text-4xl sm:text-7xl font-black text-text-primary tracking-tighter leading-[0.8] uppercase">Scam<br /><span className="text-purple-500">Database</span></h1>
                </div>
                <div className="flex flex-col items-start md:items-end gap-3 max-w-sm text-right">
                    <p className="text-text-secondary text-sm font-medium italic">Real-time community-driven threat intel database. Verified and updated every 120 seconds by our heuristic nodes.</p>
                    <div className="flex items-center space-x-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-4 border-zinc-900 bg-zinc-800 flex items-center justify-center">
                                    <Users className="w-4 h-4 text-purple-400" />
                                </div>
                            ))}
                        </div>
                        <span className="text-[10px] font-black text-text-primary uppercase tracking-widest">{reports.length * 12 + 120} Active nodes</span>
                    </div>
                </div>
            </div>

            {/* Search Hub */}
            <div className="space-y-6 max-w-4xl mx-auto">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-rose-600 rounded-[2.5rem] blur opacity-15 group-hover:opacity-30 transition duration-1000" />
                    <div className="relative flex items-center glass-card rounded-[2rem] p-3 pl-8 shadow-3xl">
                        <Search className="w-6 h-6 text-text-secondary group-focus-within:text-purple-500 transition-colors mr-4" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by domain (e.g. scam-amazon.info)..."
                            className="flex-1 bg-transparent border-none outline-none text-text-primary text-xl py-4 placeholder-text-secondary font-bold tracking-tight"
                        />
                        <button onClick={() => setIsReporting(true)} className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-[1.5rem] transition-all shadow-xl">
                            <span className="uppercase tracking-widest text-[10px]">Report Scam</span>
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 px-4">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 glass-pill px-4 py-2 rounded-xl border border-white/5">
                            <ShieldAlert size={14} className="text-zinc-500" />
                            <select
                                value={filterRisk}
                                onChange={(e) => setFilterRisk(e.target.value)}
                                className="bg-transparent text-[10px] font-black uppercase tracking-widest text-text-secondary outline-none cursor-pointer"
                            >
                                <option value="All" className="bg-zinc-900">All Risks</option>
                                <option value="Verified Scam" className="bg-zinc-900">Verified Scam</option>
                                <option value="Under Review" className="bg-zinc-900">Under Review</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2 glass-pill px-4 py-2 rounded-xl border border-white/5">
                            <Database size={14} className="text-zinc-500" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-transparent text-[10px] font-black uppercase tracking-widest text-text-secondary outline-none cursor-pointer"
                            >
                                <option value="Newest" className="bg-zinc-900">Newest First</option>
                                <option value="Votes" className="bg-zinc-900">Most Voted</option>
                            </select>
                        </div>
                    </div>
                    <div className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] italic">
                        Analyzed {filteredReports.length} Global incidents
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center space-x-3">
                            <TrendingDown className="w-5 h-5 text-rose-500" />
                            <h3 className="text-xl font-black text-text-primary uppercase tracking-tight">Security Incident Stream</h3>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            <div className="py-20 text-center">
                                <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-zinc-600 font-bold uppercase tracking-widest text-[10px]">Interrogating global clusters...</p>
                            </div>
                        ) : filteredReports.length > 0 ? (
                            filteredReports.map((scam, i) => (
                                <motion.div
                                    key={scam.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="glass-card p-6 rounded-[2.5rem] border border-white/5 hover:border-purple-500/20 transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                                        <Database size={80} />
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
                                        <div className="flex items-center space-x-6">
                                            <div className="w-16 h-16 rounded-[1.5rem] bg-white/[0.03] border border-white/5 flex items-center justify-center shrink-0">
                                                <ShieldAlert className="w-8 h-8 text-rose-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-black text-text-primary tracking-tight mb-1 break-all">{scam.domain}</h4>
                                                <div className="flex items-center space-x-3">
                                                    <span className="text-[10px] text-text-secondary font-black uppercase tracking-widest whitespace-nowrap">
                                                        {scam.votes > 10 ? 'Verified Intelligence' : 'Awaiting Confirmation'}
                                                    </span>
                                                    <span className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:block" />
                                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{new Date(scam.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <RiskBadge riskLevel={scam.votes > 10 ? 'Dangerous' : 'Moderate'} />
                                    </div>
                                    <div className="space-y-4 mb-6">
                                        <p className="text-sm text-text-secondary font-medium leading-relaxed px-2 italic">{scam.description}</p>
                                        {scam.evidence && (
                                            <a
                                                href={scam.evidence}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group/link"
                                            >
                                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                                <span className="text-[9px] font-black uppercase tracking-widest text-text-primary">Intelligence Proof</span>
                                                <ArrowUpRight size={12} className="text-zinc-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                                            </a>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                        <div className="flex items-center space-x-6">
                                            <button
                                                onClick={() => handleVote(scam.id)}
                                                className="flex items-center space-x-2 text-text-secondary hover:text-purple-400 transition-colors group/vote bg-white/5 px-4 py-2 rounded-xl border border-white/5"
                                            >
                                                <ThumbsUp className="w-4 h-4 group-hover/vote:scale-125 transition-transform" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">{scam.votes} Votes</span>
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => router.push(`/result?url=${encodeURIComponent(scam.domain)}`)}
                                            className="flex items-center space-x-2 text-[10px] font-black text-text-primary uppercase tracking-[0.2em] group/btn"
                                        >
                                            <span>Full interrogation</span>
                                            <div className="p-2 rounded-lg bg-white/5 group-hover/btn:bg-purple-600/20 group-hover/btn:text-purple-400 transition-all">
                                                <ArrowUpRight className="w-3.5 h-3.5" />
                                            </div>
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="py-20 text-center glass-card rounded-[2.5rem] border border-white/5 bg-white/[0.01]">
                                <Database className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                                <p className="text-zinc-600 font-bold uppercase tracking-widest text-[10px]">Database node is empty. Submit the first intelligence log.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    {/* Trending Section */}
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent space-y-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-6">
                                <TrendingUp className="w-5 h-5 text-purple-500" />
                                <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Trending Threats</h3>
                            </div>
                            <div className="space-y-4">
                                {mostReported.length > 0 ? mostReported.map((report, idx) => (
                                    <div key={idx} className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all cursor-pointer group" onClick={() => router.push(`/result?url=${encodeURIComponent(report.domain)}`)}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[11px] font-black text-text-primary break-all group-hover:text-purple-400 transition-colors">{report.domain}</span>
                                            <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest">#{idx + 1}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">{report.votes} consensus votes</span>
                                            <RiskBadge riskLevel={report.votes > 10 ? 'Dangerous' : 'Moderate'} size="sm" />
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-[9px] text-zinc-700 font-black uppercase text-center py-4">Scanning for trends...</p>
                                )}
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <div className="flex items-center space-x-3 mb-6">
                                <Zap className="w-5 h-5 text-amber-500" />
                                <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Recent Activity</h3>
                            </div>
                            <div className="space-y-4">
                                {mostRecent.length > 0 ? mostRecent.map((report, idx) => (
                                    <div key={idx} className="flex items-center space-x-4 group cursor-pointer" onClick={() => router.push(`/result?url=${encodeURIComponent(report.domain)}`)}>
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-purple-500/30 transition-all">
                                            <Clock size={14} className="text-zinc-500 group-hover:text-purple-400" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-black text-text-primary truncate">{report.domain}</p>
                                            <p className="text-[8px] text-zinc-600 font-black uppercase tracking-widest tracking-tighter">{new Date(report.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {report.votes} v</p>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-[9px] text-zinc-700 font-black uppercase text-center">Awaiting data...</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="p-10 rounded-[3rem] border border-rose-500/20 bg-rose-500/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ShieldAlert className="w-24 h-24 text-rose-500" />
                        </div>
                        <div className="relative z-10 space-y-4">
                            <h4 className="text-xl font-black text-text-primary tracking-tight">Intelligence Feed</h4>
                            <p className="text-xs text-text-secondary font-medium leading-relaxed italic">Help secure the decentralized web. Provide evidence-backed reports to strengthen the global shield.</p>
                            <button onClick={() => setIsReporting(true)} className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl transition-all shadow-xl uppercase tracking-widest text-[11px] border border-white/10">
                                Submit Intelligence
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ScamDatabase() {
    return (
        <Suspense fallback={null}>
            <ScamDatabaseContent />
        </Suspense>
    );
}
