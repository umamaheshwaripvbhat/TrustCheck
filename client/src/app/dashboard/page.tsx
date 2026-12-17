"use client";

import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldAlert,
    ShieldCheck,
    TrendingUp,
    Clock,
    ArrowUpRight,
    Search,
    ExternalLink,
    Zap,
    Eye,
    AlertCircle,
    Globe,
    ArrowDownRight,
    ThumbsUp,
    MoreVertical,
    RefreshCw
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie,
    LineChart,
    Line,
    CartesianGrid
} from 'recharts';
import TrustMeter from '../../components/TrustMeter';
import RiskBadge from '../../components/RiskBadge';
import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// --- Components ---

const AnimatedCounter = ({ value }: { value: number }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        if (start === end) return;

        let totalDuration = 1000;
        let increment = end / (totalDuration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setDisplayValue(end);
                clearInterval(timer);
            } else {
                setDisplayValue(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [value]);

    return <span>{displayValue.toLocaleString()}</span>;
};

const StatCard = ({ label, value, icon: Icon, color, trend, trendValue, index }: any) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="glass-card p-6 rounded-[2rem] border border-white/5 hover:border-purple-500/20 transition-all group relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Icon size={80} />
        </div>
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl bg-white/[0.03] ${color} border border-white/5`}>
                <Icon className="w-6 h-6" />
            </div>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-[10px] font-black ${trend === 'up' ? 'text-green-500 bg-green-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
                {trend === 'up' ? <TrendingUp size={12} /> : <ArrowDownRight size={12} />}
                <span>{trendValue}</span>
            </div>
        </div>
        <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest mb-1">{label}</p>
        <h3 className="text-3xl font-black text-text-primary tracking-tighter">
            <AnimatedCounter value={parseInt(String(value))} />
        </h3>
    </motion.div>
);

export default function Dashboard() {
    const router = useRouter();
    const [statsData, setStatsData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [showNodeInfo, setShowNodeInfo] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const fetchStats = useCallback(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/auth');
            return;
        }

        try {
            const response = await axios.get('http://localhost:5001/api/user/stats', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStatsData(response.data);
        } catch (error: any) {
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem('token');
                router.push('/auth');
            }
            console.warn('Intelligence sync deferred: Unauthorized or Backend Offline');
            // Mock data for display if backend fails or is empty
            setStatsData({
                totalScans: 1248,
                dangerousScans: 42,
                moderateScans: 128,
                watchlistCount: 15,
                lastScans: [
                    { url: 'secure-login-bank.com', score: 12, riskLevel: 'Dangerous', createdAt: new Date() },
                    { url: 'google.com', score: 98, riskLevel: 'Safe', createdAt: new Date() },
                    { url: 'metamask.update-sync.io', score: 5, riskLevel: 'Dangerous', createdAt: new Date() },
                    { url: 'shopee-rewards.top', score: 45, riskLevel: 'Moderate', createdAt: new Date() },
                ],
                scansByDay: [
                    { date: 'Mon', count: 45 },
                    { date: 'Tue', count: 52 },
                    { date: 'Wed', count: 38 },
                    { date: 'Thu', count: 65 },
                    { date: 'Fri', count: 48 },
                    { date: 'Sat', count: 24 },
                    { date: 'Sun', count: 31 },
                ],
                recentScamReports: [
                    { domain: 'trust-wallet-repair.co', votes: 156, createdAt: new Date() },
                    { domain: 'coinbase-support-chat.net', votes: 89, createdAt: new Date() },
                    { domain: 'amazon-gift-order.info', votes: 243, createdAt: new Date() },
                    { domain: 'netflix-account-verify.me', votes: 67, createdAt: new Date() },
                ]
            });
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    const handleGenerateReport = () => {
        if (!statsData) return;
        setIsGenerating(true);
        setTimeout(() => {
            try {
                const doc = new jsPDF();
                const date = new Date().toLocaleDateString();
                doc.setFontSize(20);
                doc.setTextColor(108, 93, 211);
                doc.text("TrustCheck Intelligence Report", 14, 22);
                doc.save(`TrustCheck_Report_${date.replace(/\//g, '-')}.pdf`);
            } catch (error) {
                console.error("PDF Generation failed:", error);
            } finally {
                setIsGenerating(false);
            }
        }, 2000);
    };

    const dashboardStats = [
        { label: 'Total Scans', value: statsData?.totalScans || 0, icon: Search, color: 'text-purple-500', trend: 'up', trendValue: '+12%' },
        { label: 'Dangerous Sites', value: statsData?.dangerousScans || 0, icon: ShieldAlert, color: 'text-rose-500', trend: 'down', trendValue: '-4%' },
        { label: 'Moderate Risk', value: statsData?.moderateScans || 0, icon: AlertCircle, color: 'text-amber-500', trend: 'up', trendValue: '+8%' },
        { label: 'Under Watch', value: statsData?.watchlistCount || 0, icon: Eye, color: 'text-blue-500', trend: 'up', trendValue: '+2' },
    ];

    const pieData = [
        { name: 'Safe', value: (statsData?.totalScans || 100) - (statsData?.dangerousScans || 0) - (statsData?.moderateScans || 0), color: '#22c55e' },
        { name: 'Dangerous', value: statsData?.dangerousScans || 0, color: '#ef4444' },
        { name: 'Moderate', value: statsData?.moderateScans || 0, color: '#f59e0b' },
    ];

    return (
        <div className="space-y-10 pb-20 relative">
            <AnimatePresence>
                {isGenerating && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center"
                    >
                        <div className="text-center space-y-6">
                            <div className="w-24 h-24 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto" />
                            <h2 className="text-2xl font-black uppercase tracking-widest text-white">Synthesizing Security Data...</h2>
                            <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.3em]">Neural reporting engine active</p>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 3 }}
                                className="h-1 bg-purple-500 rounded-full w-64 mx-auto mt-4"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <div className="flex items-center space-x-2 text-purple-400 mb-2">
                        <Zap className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Interface v2.0</span>
                    </div>
                    <h1 className="text-4xl font-black text-text-primary tracking-tight">Analytics Console</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <button onClick={fetchStats} className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-text-secondary">
                        <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
                    </button>
                    <div className="text-right hidden sm:block relative cursor-help"
                        onMouseEnter={() => setShowNodeInfo(true)}
                        onMouseLeave={() => setShowNodeInfo(false)}>
                        <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest">Active nodes</p>
                        <p className="text-sm font-bold text-text-primary">Global Cluster-01</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    </div>
                </div>
            </div>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, i) => (
                    <StatCard key={stat.label} {...stat} index={i} />
                ))}
            </div>

            {/* Risk Overview Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 1. Bar Chart: Risk Distribution */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6 rounded-[2.5rem] border border-white/5 lg:col-span-1"
                >
                    <h3 className="text-sm font-black text-text-primary uppercase tracking-widest mb-6">Risk Distribution</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={pieData}>
                                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px', fontSize: '10px' }}
                                />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* 2. Line Graph: Scans over 7 Days */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-6 rounded-[2.5rem] border border-white/5 lg:col-span-1"
                >
                    <h3 className="text-sm font-black text-text-primary uppercase tracking-widest mb-6">Scanning Velocity</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={statsData?.scansByDay || []}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                                <XAxis dataKey="date" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px', fontSize: '10px' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#a855f7"
                                    strokeWidth={4}
                                    dot={{ fill: '#a855f7', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* 3. Pie Chart: Safe vs Risky % */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="glass-card p-6 rounded-[2.5rem] border border-white/5 lg:col-span-1 flex flex-col items-center justify-center relative"
                >
                    <h3 className="text-sm font-black text-text-primary uppercase tracking-widest mb-2 w-full">Threat Composition</h3>
                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center mt-6 pointer-events-none">
                        <span className="text-2xl font-black text-text-primary">
                            {statsData ? Math.round(((statsData.totalScans - statsData.dangerousScans) / statsData.totalScans) * 100) : 100}%
                        </span>
                        <span className="text-[8px] text-text-secondary font-black uppercase tracking-widest">Safe Ratio</span>
                    </div>
                    <div className="flex gap-4 mt-4 w-full justify-center">
                        {pieData.map((item) => (
                            <div key={item.name} className="flex items-center space-x-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-[10px] text-text-secondary font-bold uppercase">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Recent Activity Panel */}
                <motion.div
                    id="history"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="lg:col-span-8 space-y-6"
                >
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center space-x-3">
                            <Clock className="w-5 h-5 text-purple-500" />
                            <h3 className="text-xl font-black text-text-primary uppercase tracking-tight">Recent Intelligence Activity</h3>
                        </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] border border-white/5 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/[0.02] border-b border-white/5">
                                    <tr>
                                        <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Domain</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest text-center">Score</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Risk Level</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Date</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {statsData?.lastScans?.length > 0 ? (
                                        statsData.lastScans.map((scan: any, i: number) => (
                                            <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center">
                                                            <Globe className="w-4 h-4 text-zinc-500 group-hover:text-purple-400" />
                                                        </div>
                                                        <span className="text-sm font-bold text-text-primary">{scan.url}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className={`text-sm font-black ${scan.score > 80 ? 'text-green-500' : scan.score > 40 ? 'text-amber-500' : 'text-rose-500'}`}>
                                                        {scan.score}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <RiskBadge riskLevel={scan.riskLevel} />
                                                </td>
                                                <td className="px-6 py-4 text-[10px] text-text-secondary font-bold uppercase">
                                                    {new Date(scan.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <button
                                                            onClick={() => router.push(`/result?url=${encodeURIComponent(scan.url)}`)}
                                                            className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/20 text-zinc-400 hover:text-purple-400 transition-all"
                                                            title="Re-scan"
                                                        >
                                                            <RefreshCw size={14} />
                                                        </button>
                                                        <button className="p-2 rounded-lg bg-white/5 hover:bg-blue-600/20 text-zinc-400 hover:text-blue-400 transition-all" title="Watch">
                                                            <Eye size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-20 text-center">
                                                <Search className="w-8 h-8 text-zinc-800 mx-auto mb-2" />
                                                <p className="text-zinc-600 font-bold uppercase tracking-widest text-[10px]">No scan activity found</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                {/* Threat Intelligence Feed */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="lg:col-span-4 space-y-6"
                >
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center space-x-3">
                            <ShieldAlert className="w-5 h-5 text-rose-500" />
                            <h3 className="text-xl font-black text-text-primary uppercase tracking-tight">Threat Feed</h3>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-[2.5rem] border border-white/5 h-[500px] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest">Global Community Reports</p>
                            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[8px] font-black uppercase tracking-widest">Live</span>
                        </div>

                        <div
                            ref={scrollContainerRef}
                            className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2"
                        >
                            {statsData?.recentScamReports?.map((report: any, i: number) => (
                                <div key={i} className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-all space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-1">
                                            <h4 className="text-xs font-black text-text-primary break-all">{report.domain}</h4>
                                            <p className="text-[8px] text-text-secondary font-bold uppercase tracking-widest">Reported {new Date(report.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <RiskBadge riskLevel="Dangerous" size="sm" />
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                        <div className="flex items-center space-x-3">
                                            <button className="flex items-center space-x-1 text-text-secondary hover:text-purple-400 transition-colors group">
                                                <ThumbsUp size={12} className="group-hover:scale-125 transition-transform" />
                                                <span className="text-[10px] font-bold">{report.votes}</span>
                                            </button>
                                        </div>
                                        <button className="text-[10px] font-black text-purple-400 hover:text-purple-300 uppercase tracking-widest flex items-center">
                                            Details <ArrowUpRight size={12} className="ml-1" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={handleGenerateReport}
                            className="mt-6 w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl transition-all duration-300 shadow-xl flex items-center justify-center space-x-2 group"
                        >
                            <span className="uppercase tracking-widest text-[11px]">Download Full Intelligence</span>
                            <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
