"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';
import {
    ShieldCheck,
    ShieldX,
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    XCircle,
    Clock,
    Lock,
    Filter,
    ExternalLink,
    Info,
    Sparkles,
    Star
} from 'lucide-react';
import { motion } from 'framer-motion';
import TrustMeter from '../../components/TrustMeter';

interface AnalysisResult {
    url: string;
    score: number;
    riskLevel: string;
    checks: {
        domainAgeDays: number;
        hasSSL: boolean;
        blacklisted: boolean;
        suspiciousPattern: boolean;
        ipBasedUrl: boolean;
        reportCount?: number;
        totalVotes?: number;
        productRating?: number;
    };
    reasons: string[];
}

function ResultContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const url = searchParams.get('url');

    const [loading, setLoading] = useState(true);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!url) {
            router.push('/');
            return;
        }

        const fetchAnalysis = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const response = await axios.post('http://localhost:5001/api/analyze',
                    { url },
                    { headers: token ? { Authorization: `Bearer ${token}` } : {} }
                );
                setResult(response.data);
            } catch (err: any) { // eslint-disable-line @typescript-eslint/no-explicit-any


                setError(err.response?.data?.error || 'Failed to analyze source file. Node timeout recorded.');
            } finally {
                setLoading(false);
            }
        };

        fetchAnalysis();
    }, [url, router]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[65vh] space-y-10">
                <div className="relative">
                    <div className="w-32 h-32 border-[1.5px] border-purple-500/10 border-t-purple-500 rounded-full animate-spin shadow-[0_0_30px_rgba(168,85,247,0.2)]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-purple-500 animate-pulse" />
                    </div>
                </div>
                <div className="text-center space-y-3">
                    <h2 className="text-3xl font-black text-text-primary tracking-tighter uppercase">Initializing Scan...</h2>
                    <p className="text-text-secondary font-bold uppercase tracking-[0.3em] text-[10px]">Analyzing certificates & global status</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[65vh] text-center space-y-10">
                <div className="w-24 h-24 bg-rose-500/10 rounded-3xl flex items-center justify-center border border-rose-500/20 shadow-[0_0_40px_rgba(244,63,94,0.1)]">
                    <ShieldX className="w-12 h-12 text-rose-500" />
                </div>
                <div className="max-w-md space-y-4">
                    <h2 className="text-3xl font-black text-text-primary tracking-tight uppercase">Analysis Critical Error</h2>
                    <p className="text-text-secondary font-medium leading-relaxed">{error}</p>
                </div>
                <button
                    onClick={() => router.push('/')}
                    className="flex items-center space-x-3 text-zinc-600 hover:text-hover-text transition-all group glass-pill px-6 py-3 rounded-2xl cursor-pointer"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-black uppercase tracking-widest text-xs">Return to Core</span>
                </button>
            </div>
        );
    }

    if (!result) return null;

    const getRiskStatus = (level: string) => {
        switch (level) {
            case 'Safe': return { color: 'text-green-500', glow: 'shadow-[0_0_20px_rgba(34,197,94,0.2)]', icon: <CheckCircle2 className="w-6 h-6 text-green-500" /> };
            case 'Low Risk': return { color: 'text-amber-500', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]', icon: <AlertTriangle className="w-6 h-6 text-amber-500" /> };
            case 'Dangerous': return { color: 'text-rose-500', glow: 'shadow-[0_0_20px_rgba(244,63,94,0.2)]', icon: <XCircle className="w-6 h-6 text-rose-500" /> };
            default: return { color: 'text-zinc-500', glow: '', icon: <AlertTriangle className="w-6 h-6 text-zinc-500" /> };
        }
    };

    const status = getRiskStatus(result.riskLevel);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 pb-20"
        >
            {/* Header Info */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                    onClick={() => router.push('/')}
                    className="flex items-center space-x-3 text-zinc-600 hover:text-purple-400 transition-colors group px-2 cursor-pointer"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-black uppercase tracking-widest text-[10px]">Back to Scanner</span>
                </button>
                <div className="glass-pill px-6 py-2 rounded-full border border-purple-500/10">
                    <p className="text-zinc-500 text-[11px] font-black lowercase tracking-wider break-all">{result.url}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Score Card */}
                <div className="lg:col-span-5 glass-card rounded-[3rem] p-12 flex flex-col items-center justify-center space-y-10 relative group">
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <TrustMeter score={result.score} />
                    <div className="text-center relative z-10">
                        <div className={`inline-flex items-center space-x-2 px-6 py-2 rounded-full glass-pill border border-white/10 mb-6 group/info relative ${status.glow}`}>
                            {status.icon}
                            <span className={`text-xl font-black uppercase tracking-tighter ${status.color}`}>{result.riskLevel}</span>
                            <Info className="w-3.5 h-3.5 text-zinc-700 cursor-pointer" />
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Analysis Integrity</p>
                                <p className="text-xs text-text-secondary leading-normal">This score is calculated weight-based from DNS records, SSL strength, and global threat intelligence feeds.</p>
                            </div>
                        </div>
                        <p className="text-zinc-600 font-bold uppercase tracking-[0.2em] text-[10px] max-w-[200px] mx-auto italic">
                            Verification score based on heuristic intelligence
                        </p>
                    </div>
                </div>

                {/* Breakdown Panel */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Main Verdict */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-l-4 border-l-purple-600/50">
                        <div className="flex items-center space-x-3 mb-4 group/info relative">
                            <h3 className="text-2xl font-black text-text-primary tracking-tight uppercase">Analysis Verdict</h3>
                            <Info className="w-4 h-4 text-zinc-700 cursor-pointer" />
                            <div className="absolute top-full left-0 mt-3 w-72 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Verdict Logic</p>
                                <p className="text-xs text-text-secondary leading-normal">Our final high-level assessment based on weighted security heuristics and technical interrogation results.</p>
                            </div>
                        </div>
                        <p className="text-text-secondary text-lg leading-relaxed font-medium">
                            {result.riskLevel === 'Safe'
                                ? "Our system confirms this website maintains healthy security protocols and technical standards. Proceed with normal interaction."
                                : "Indicators detect significant risk. This domain lacks standard security certifications or shows patterns linked to phishing operations."}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="glass-card rounded-[2rem] p-8 flex items-center space-x-6 hover:bg-white/[0.04] transition-colors group cursor-default shadow-sm border border-white/5 hover:border-purple-500/20">
                            <div className="w-16 h-16 glass-pill rounded-2xl flex items-center justify-center shrink-0">
                                <Clock className="w-8 h-8 text-purple-500 group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center space-x-2 group/info relative">
                                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Age Analysis</span>
                                    <Info className="w-3.5 h-3.5 text-zinc-700 cursor-pointer" />
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                        <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Security Context</p>
                                        <p className="text-xs text-text-secondary leading-normal">Scammers often use &quot;burnable&quot; new domains (under 6 months) for quick attacks before being blacklisted.</p>
                                    </div>
                                </div>
                                <p className="text-2xl font-black text-text-primary">{result.checks.domainAgeDays} Days</p>
                            </div>
                        </div>

                        <div className="glass-card rounded-[2rem] p-8 flex items-center space-x-6 hover:bg-white/[0.04] transition-colors group cursor-default shadow-sm border border-white/5 hover:border-purple-500/20">
                            <div className={`w-16 h-16 glass-pill rounded-2xl flex items-center justify-center shrink-0`}>
                                <Lock className={`w-8 h-8 ${result.checks.hasSSL ? 'text-green-500' : 'text-rose-500'} group-hover:scale-110 transition-transform`} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center space-x-2 group/info relative">
                                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Encryption</span>
                                    <Info className="w-3.5 h-3.5 text-zinc-700 cursor-pointer" />
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                        <p className="text-[11px] text-zinc-400 leading-relaxed font-black uppercase tracking-wider mb-2 text-green-400">Security Context</p>
                                        <p className="text-xs text-text-secondary leading-normal">SSL ensures your data is encrypted during transit. Most modern sites should be encrypted by default.</p>
                                    </div>
                                </div>
                                <p className={`text-2xl font-black ${result.checks.hasSSL ? 'text-text-primary' : 'text-rose-500'}`}>
                                    {result.checks.hasSSL ? 'Verified' : 'Unsecured'}
                                </p>
                            </div>
                        </div>

                        <div className="glass-card rounded-[2rem] p-8 flex items-center space-x-6 hover:bg-white/[0.04] transition-colors group cursor-default shadow-sm border border-white/5 hover:border-purple-500/20">
                            <div className="w-16 h-16 glass-pill rounded-2xl flex items-center justify-center shrink-0">
                                <Sparkles className={`w-8 h-8 ${result.checks.reportCount && result.checks.reportCount > 0 ? 'text-rose-500' : 'text-purple-500'} group-hover:scale-110 transition-transform`} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center space-x-2 group/info relative">
                                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Community Reputation</span>
                                    <Info className="w-3.5 h-3.5 text-zinc-700 cursor-pointer" />
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                        <p className="text-[11px] text-zinc-400 leading-relaxed font-black uppercase tracking-wider mb-2 text-blue-400">Social Signal</p>
                                        <p className="text-xs text-text-secondary leading-normal">Aggregated reports and votes from our global network of security nodes and human intelligence.</p>
                                    </div>
                                </div>
                                <p className="text-2xl font-black text-text-primary">
                                    {result.checks.reportCount && result.checks.reportCount > 0
                                        ? `${result.checks.reportCount} Reports`
                                        : 'Clean Record'}
                                </p>
                            </div>
                        </div>

                        <div className="glass-card rounded-[2rem] p-8 flex items-center space-x-6 hover:bg-white/[0.04] transition-colors group cursor-default shadow-sm border border-white/5 hover:border-purple-500/20">
                            <div className="w-16 h-16 glass-pill rounded-2xl flex items-center justify-center shrink-0">
                                <Star className={`w-8 h-8 ${result.checks.productRating && result.checks.productRating < 3 ? 'text-rose-500' : result.checks.productRating && result.checks.productRating < 5 ? 'text-amber-500' : 'text-purple-500'} group-hover:scale-110 transition-transform`} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center space-x-2 group/info relative">
                                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Marketplace Intelligence</span>
                                    <Info className="w-3.5 h-3.5 text-zinc-700 cursor-pointer" />
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                                        <p className="text-[11px] text-zinc-400 leading-relaxed font-black uppercase tracking-wider mb-2 text-purple-400">Deep Interrogation</p>
                                        <p className="text-xs text-text-secondary leading-normal">Heuristic analysis of marketplace listings, identifying high-risk ratings and suspicious merchant patterns.</p>
                                    </div>
                                </div>
                                <p className="text-2xl font-black text-text-primary">
                                    {result.checks.productRating
                                        ? `${result.checks.productRating} / 5 Rating`
                                        : 'Verified Listing'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logic Breakdown */}
            <div className="glass-card rounded-[3rem] border border-white/5 relative">
                <div className="p-8 px-10 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-4 group/info relative">
                        <Filter className="w-6 h-6 text-purple-500" />
                        <h3 className="text-xl font-black text-text-primary uppercase tracking-tight">Technical Breakdown</h3>
                        <Info className="w-4 h-4 text-zinc-700 cursor-pointer" />
                        <div className="absolute top-full left-0 mt-3 w-72 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                            <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Signal List</p>
                            <p className="text-xs text-text-secondary leading-normal">Specific indicators and anomalies identified during the deep-level technical interrogation of the domain.</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] font-black text-zinc-500 tracking-widest uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                        Real-time Processing
                    </div>
                </div>
                <div className="p-4">
                    {result.reasons.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {result.reasons.map((reason, idx) => (
                                <div key={idx} className="p-6 glass-pill rounded-2xl flex items-center space-x-5 group/item transition-all hover:border-purple-500/30">
                                    <div className="w-10 h-10 bg-zinc-900 border border-white/5 rounded-xl flex items-center justify-center text-sm font-black text-zinc-500 group-hover/item:border-purple-500/30 transition-colors shrink-0">
                                        {idx + 1}
                                    </div>
                                    <p className="text-zinc-400 font-bold text-sm tracking-tight leading-snug">{reason}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center space-y-4">
                            <ShieldCheck className="w-16 h-16 text-green-500/20 mx-auto" />
                            <p className="text-zinc-600 font-black uppercase tracking-widest text-xs">No threats detected during deep packet inspection</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Final Action Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-10 px-4">
                <div className="space-y-2 group/info relative">
                    <div className="flex items-center space-x-2">
                        <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em]">Strategic Notification</p>
                        <Info className="w-3 h-3 text-zinc-800 cursor-pointer" />
                    </div>
                    <div className="absolute top-full left-0 mt-3 w-80 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-[100] pointer-events-none translate-y-1 group-hover/info:translate-y-0">
                        <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-text-secondary">Legal Context</p>
                        <p className="text-xs text-text-secondary leading-normal">Automated assessments are for informational purposes only. Heuristics are probabilistic, not absolute guarantees.</p>
                    </div>
                    <p className="text-zinc-600 text-xs font-medium max-w-lg">
                        This assessment is generated via automated heuristic analysis. TrustCheck is not responsible for any interaction beyond this point.
                    </p>
                </div>
                <div className="flex items-center space-x-6 w-full md:w-auto">
                    <button
                        onClick={() => router.push(`/scam-database?domain=${encodeURIComponent(result.url)}`)}
                        className="flex-1 md:flex-none px-10 py-5 glass-pill text-zinc-500 font-black uppercase tracking-widest text-[11px] rounded-[1.5rem] hover:text-hover-text transition-colors cursor-pointer starlight-glow"
                    >
                        Report Scam
                    </button>
                    <a
                        href={result.url.startsWith('http') ? result.url : `https://${result.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 md:flex-none px-10 py-5 bg-purple-600 text-white font-black uppercase tracking-widest text-[11px] rounded-[1.5rem] hover:bg-purple-500 transition-all shadow-xl flex items-center justify-center space-x-3 btn-glow starlight-glow"
                    >
                        <span>Proceed</span>
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

export default function ResultPage() {
    return (
        <Suspense fallback={null}>
            <ResultContent />
        </Suspense>
    );
}
