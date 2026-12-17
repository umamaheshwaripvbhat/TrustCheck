"use client";

import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldCheck,
    Users,
    Activity,
    AlertTriangle,
    Trash2,
    ArrowUpRight,
    Search,
    RefreshCw,
    Database,
    Zap,
    LayoutDashboard,
    UserMinus,
    BarChart3,
    Crown
} from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [metrics, setMetrics] = useState<any>(null);
    const [reports, setReports] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'metrics' | 'reports' | 'users'>('metrics');
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/auth');
            return;
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        const token = localStorage.getItem('token');
        setRefreshing(true);
        try {
            const [metricsRes, reportsRes] = await Promise.all([
                axios.get('http://localhost:5001/api/admin/metrics', {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get('http://localhost:5001/api/admin/reports', {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);
            setMetrics(metricsRes.data);
            setReports(reportsRes.data);
        } catch (error: any) {
            if (error.response?.status === 403) {
                router.push('/dashboard');
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleDeleteReport = async (id: string) => {
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`http://localhost:5001/api/admin/reports/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setReports(reports.filter(r => r.id !== id));
        } catch {
            alert('Purge protocol failed.');
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-400">Escalating Privileges...</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-12 pb-20">
            {/* Admin Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-rose-500">
                        <Zap className="w-4 h-4 fill-rose-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Central Intelligence Command</span>
                    </div>
                    <h1 className="text-6xl sm:text-8xl font-black text-text-primary tracking-tighter leading-none uppercase">Admin<br /><span className="text-rose-500">Console</span></h1>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={fetchData}
                        disabled={refreshing}
                        className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                    >
                        <RefreshCw className={`w-5 h-5 text-zinc-400 group-hover:text-hover-text ${refreshing ? 'animate-spin' : ''}`} />
                    </button>
                    <div className="bg-rose-500/10 border border-rose-500/20 px-6 py-4 rounded-3xl">
                        <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest leading-none mb-1">Status</p>
                        <p className="text-sm font-bold text-text-primary leading-none uppercase">Level 4 Clearance</p>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-2 p-2 bg-white/[0.02] border border-white/5 rounded-[2rem] w-fit">
                {[
                    { id: 'metrics', label: 'Overview', icon: BarChart3 },
                    { id: 'reports', label: 'Forensic Reports', icon: Activity },
                    { id: 'users', label: 'Neural Nodes', icon: Users }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center space-x-3 px-8 py-4 rounded-2xl transition-all font-black uppercase tracking-widest text-[10px] ${activeTab === tab.id ? 'bg-rose-600 text-white shadow-xl shadow-rose-900/20' : 'text-zinc-500 hover:text-hover-text hover:bg-hover-bg'}`}
                    >
                        <tab.icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <AnimatePresence mode="wait">
                {activeTab === 'metrics' && (
                    <motion.div
                        key="metrics"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-10"
                    >
                        {/* High Level Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Total Sync Nodes', value: metrics?.metrics?.totalUsers, icon: Users, color: 'text-blue-500' },
                                { label: 'Pro/Business Nodes', value: metrics?.metrics?.totalProUsers, icon: Crown, color: 'text-amber-500' },
                                { label: 'Conversion Protocols', value: `${metrics?.metrics?.conversionRate}%`, icon: Zap, color: 'text-green-500' },
                                { label: 'Intelligence Scans', value: metrics?.metrics?.totalScans, icon: Activity, color: 'text-purple-500' },
                                { label: 'Doc. Threat Reports', value: metrics?.metrics?.totalReports, icon: AlertTriangle, color: 'text-rose-500' }
                            ].map((stat, i) => (
                                <div key={i} className="glass-card p-8 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <stat.icon size={80} />
                                    </div>
                                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">{stat.label}</p>
                                    <h3 className={`text-5xl font-black ${stat.color} tracking-tighter`}>{stat.value}</h3>
                                </div>
                            ))}
                        </div>

                        {/* Recent Users List */}
                        <div className="glass-card rounded-[3.5rem] border border-white/5 overflow-hidden">
                            <div className="p-10 border-b border-white/5 flex items-center justify-between">
                                <h3 className="text-2xl font-black text-text-primary tracking-tighter uppercase">Recent Neural Syncs</h3>
                                <button className="text-[10px] font-black text-zinc-500 hover:text-hover-text uppercase tracking-widest flex items-center">View Full Directory <ArrowUpRight className="ml-2 w-3 h-3" /></button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-white/[0.01]">
                                        <tr>
                                            <th className="px-10 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Entity Email</th>
                                            <th className="px-10 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Alignment</th>
                                            <th className="px-10 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Commissioned</th>
                                            <th className="px-10 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {metrics?.recentUsers?.map((user: any) => (
                                            <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                                                <td className="px-10 py-6">
                                                    <span className="text-sm font-bold text-text-primary">{user.email}</span>
                                                </td>
                                                <td className="px-10 py-6">
                                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${user.role === 'ADMIN' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6 text-zinc-500 text-[10px] font-black uppercase">
                                                    {new Date(user.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-10 py-6 text-right">
                                                    <button className="p-3 rounded-xl bg-white/5 hover:bg-rose-600/20 text-zinc-500 hover:text-rose-500 transition-all">
                                                        <UserMinus size={14} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'reports' && (
                    <motion.div
                        key="reports"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center justify-between px-4">
                            <h3 className="text-2xl font-black text-text-primary tracking-tighter uppercase">Forensic Archive</h3>
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                <input
                                    type="text"
                                    placeholder="Interrogate domain..."
                                    className="bg-white/[0.03] border border-white/10 rounded-2xl pl-12 pr-6 py-3 outline-none focus:border-rose-500/50 transition-all text-xs font-bold w-64"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {reports.map((report) => (
                                <div key={report.id} className="glass-card p-8 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <h4 className="text-lg font-black text-text-primary tracking-tight break-all uppercase">{report.domain}</h4>
                                            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[8px] font-black uppercase tracking-widest border border-rose-500/20">Active Threat</span>
                                        </div>
                                        <p className="text-sm text-text-secondary leading-relaxed max-w-2xl italic">{report.description}</p>
                                        <div className="flex items-center space-x-6 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                                            <span className="flex items-center"><Users className="w-3 h-3 mr-2 text-rose-500" /> {report.votes} Endorsements</span>
                                            <span className="flex items-center"><Zap className="w-3 h-3 mr-2 text-blue-400" /> Intelligence By: {report.user?.email}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => handleDeleteReport(report.id)}
                                            className="p-5 rounded-[1.5rem] bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white border border-rose-500/20 transition-all shadow-xl group-hover:scale-110"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {reports.length === 0 && (
                                <div className="text-center py-40 glass-card rounded-[3.5rem] border border-white/5">
                                    <Database className="w-12 h-12 text-zinc-900 mx-auto mb-4" />
                                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">Forensic archive is empty</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

