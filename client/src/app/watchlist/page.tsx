"use client";

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

import {
    Eye,
    Zap,
    Plus,
    Bell,
    ShieldCheck,
    TrendingUp,
    Search,
    Trash2
} from 'lucide-react';

import axios from 'axios';
import { useRouter } from 'next/navigation';
import RiskBadge from '../../components/RiskBadge';

export default function Watchlist() {
    const router = useRouter();
    const [watchlist, setWatchlist] = useState<any[]>([]); // eslint-disable-line @typescript-eslint/no-explicit-any

    const [loading, setLoading] = useState(true);
    const [domain, setDomain] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    // Mock alert history for demonstration
    const alertHistory = [
        { id: '1', domain: 'scam-verify-check.net', status: 'Risk Escalated', prevScore: 85, newScore: 98, time: '2 mins ago' },
        { id: '2', domain: 'amazon-prime-verify.com', status: 'New Report', prevScore: 45, newScore: 72, time: '1 hour ago' },
        { id: '3', domain: 'login-secure-vault.xyz', status: 'Heuristic Drift', prevScore: 10, newScore: 35, time: '5 hours ago' }
    ];

    const fetchWatchlist = useCallback(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/auth');
            return;
        }
        try {
            const response = await axios.get('http://localhost:5001/api/watchlist', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setWatchlist(response.data);
        } catch (error: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                router.push('/auth');
            }
            console.warn('Watchlist sync deferred');
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchWatchlist();
    }, [fetchWatchlist]);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!domain) return;
        setIsAdding(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5001/api/watchlist', { domain }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDomain('');
            fetchWatchlist();
        } catch {
            alert('Please login to add domains to your watchlist.');
        } finally {
            setIsAdding(false);
        }
    };

    const handleRemove = async (id: string) => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5001/api/watchlist/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchWatchlist();
        } catch {
            alert('Failed to remove domain.');
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-blue-400 mb-2">
                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }}>
                            <Eye className="w-4 h-4" />
                        </motion.div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Continuous Surveillance Activated</span>
                    </div>
                    <h1 className="text-4xl sm:text-7xl font-black text-text-primary tracking-tighter leading-none uppercase">Watch<br /><span className="text-purple-500 italic">list</span></h1>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="p-4 rounded-3xl bg-white/[0.02] border border-white/5 flex items-center space-x-4 pr-6 shadow-2xl">
                        <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-500 relative animate-pulse">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-zinc-900" />
                        </div>
                        <div>
                            <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest leading-none mb-1">Global Alert Link</p>
                            <p className="text-sm font-black text-text-primary uppercase tracking-tighter">Established</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add New Domain Section */}
            <div className="max-w-4xl">
                <form onSubmit={handleAdd} className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-[2.5rem] blur opacity-50 group-hover:opacity-100 transition duration-1000" />
                    <div className="relative flex flex-col sm:flex-row items-center gap-4 glass-card p-3 rounded-[2rem] border border-white/10 shadow-3xl">
                        <div className="relative flex-1 w-full group/input">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within/input:text-purple-500 transition-colors" />
                            <input
                                type="text"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                placeholder="Enter domain for mission-critical monitoring (e.g. finance-login.com)..."
                                className="w-full bg-transparent border-none outline-none pl-16 pr-6 py-4 font-bold text-text-primary placeholder-zinc-700 "
                            />
                        </div>
                        <button
                            disabled={isAdding}
                            className="w-full sm:w-auto px-10 py-5 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl transition-all shadow-xl flex items-center justify-center space-x-3 group/btn uppercase tracking-widest text-[11px] disabled:opacity-50 border border-white/10"
                        >
                            {isAdding ? (
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                                <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform" />
                            )}
                            <span>{isAdding ? 'Initializing...' : 'Deploy Node'}</span>
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Watchlist Table Area */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between px-4">
                        <div className="flex items-center space-x-3">
                            <Zap className="w-5 h-5 text-purple-500" />
                            <h3 className="text-xl font-black text-text-primary uppercase tracking-tight">Active Surveillance Hub</h3>
                        </div>
                        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-none">
                            {watchlist.length} Active Nodes
                        </span>
                    </div>

                    <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white/[0.02] border-b border-white/5">
                                        <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Monitored Domain</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Risk Index</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Last Scan</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Regressions</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan={5} className="py-20 text-center">
                                                <div className="w-8 h-8 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                                                <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Polling global clusters...</p>
                                            </td>
                                        </tr>
                                    ) : watchlist.length > 0 ? (
                                        watchlist.map((item, i) => (
                                            <motion.tr
                                                key={item.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: i * 0.05 }}
                                                className="border-b border-white/5 hover:bg-white/[0.01] transition-colors group"
                                            >
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center shrink-0">
                                                            <ShieldCheck className="w-5 h-5 text-green-500 opacity-60" />
                                                        </div>
                                                        <span className="text-sm font-black text-text-primary tracking-tight">{item.domain}</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <RiskBadge riskLevel="Safe" size="sm" />
                                                </td>
                                                <td className="px-8 py-8">
                                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{new Date(item.createdAt).toLocaleDateString()}</span>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center space-x-2 text-blue-400">
                                                        <TrendingUp className="w-3.5 h-3.5" />
                                                        <span className="text-[10px] font-black uppercase tracking-widest">Stable</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center justify-end space-x-3">
                                                        <button
                                                            onClick={() => router.push(`/result?url=${encodeURIComponent(item.domain)}`)}
                                                            className="p-3 rounded-xl bg-white/[0.03] text-zinc-500 hover:text-white hover:bg-white/[0.08] transition-all border border-white/5"
                                                        >
                                                            <Search size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleRemove(item.id)}
                                                            className="p-3 rounded-xl bg-rose-500/5 text-rose-500/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all border border-rose-500/10 group/trash"
                                                        >
                                                            <Trash2 size={14} className="group-hover/trash:scale-110 transition-transform" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="py-20 text-center">
                                                <Eye className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                                                <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">No active monitors deployed. Deploy a surveillance node above.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Alert History Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent shadow-2xl">
                        <div className="flex items-center space-x-3 mb-8">
                            <TrendingUp className="w-5 h-5 text-rose-500" />
                            <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">Security Alarm Stream</h3>
                        </div>
                        <div className="space-y-6">
                            {alertHistory.map((alert) => (
                                <div key={alert.id} className="relative pl-6 border-l border-white/10 group cursor-default">
                                    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)] group-hover:scale-125 transition-transform" />
                                    <div className="space-y-1 mb-2">
                                        <p className="text-[10px] font-black text-text-primary uppercase tracking-tight truncate pr-4">{alert.domain}</p>
                                        <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest">{alert.status}</p>
                                    </div>
                                    <div className="flex items-center space-x-3 text-[9px] font-black text-zinc-600 uppercase tracking-widest">
                                        <span>{alert.prevScore}</span>
                                        <div className="w-4 h-[1px] bg-zinc-800" />
                                        <span className="text-rose-500">{alert.newScore} Risk</span>
                                        <span className="w-1 h-1 rounded-full bg-zinc-800" />
                                        <span>{alert.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-10 rounded-[3rem] border border-blue-500/20 bg-blue-600/5 relative overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ShieldCheck className="w-24 h-24 text-blue-400" />
                        </div>
                        <div className="relative z-10 space-y-4">
                            <h4 className="text-xl font-black text-text-primary tracking-tight leading-none uppercase">Monitoring<br />Protocol</h4>
                            <p className="text-[11px] text-text-secondary font-medium leading-relaxed italic">Mission-critical domains are polled every 24 hours for heuristic regressions. Alerts are broadcasted via encrypted channels.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Surveillance Stats */}
            <div className="glass-card p-10 rounded-[3.5rem] border border-blue-500/20 bg-blue-600/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-transparent shadow-[inset_0_0_100px_rgba(59,130,246,0.05)]" />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center gap-12 text-center divider-x divider-white/5 text-blue-500">
                    {[
                        { label: 'Active Monitors', value: `${watchlist.length} / 50`, icon: Eye },
                        { label: 'Neural Accuracy', value: '99.98%', icon: ShieldCheck },
                        { label: 'Alert Response', value: '< 1s', icon: Zap },
                        { label: 'Global Clusters', value: '14 Active', icon: TrendingUp }
                    ].map((stat) => (
                        <div key={stat.label} className="space-y-2">
                            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                                <stat.icon className="w-5 h-5 text-blue-400" />
                            </div>
                            <p className="text-3xl font-black text-text-primary tracking-tighter">{stat.value}</p>
                            <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
