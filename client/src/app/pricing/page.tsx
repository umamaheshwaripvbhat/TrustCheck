"use client";

import { motion } from 'framer-motion';
import { Check, Zap, Shield, Globe, Mail, BarChart3, Users, Crown, Sparkles, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PricingPage() {
    const router = useRouter();
    const [loading, setLoading] = useState<string | null>(null);

    const plans = [
        {
            name: 'Free',
            price: '$0',
            description: 'Essential security for casual browsing',
            icon: Shield,
            color: 'text-zinc-400',
            bg: 'bg-zinc-500/10',
            features: [
                '20 Intelligence scans per day',
                'Basic email phishing check',
                'Limited watchlist (3 domains)',
                'Standard scan priority',
                'Community database access'
            ],
            cta: 'Continue Free',
            highlight: false
        },
        {
            name: 'Pro',
            price: '$29',
            description: 'Advanced intelligence for security professionals',
            icon: Crown,
            color: 'text-purple-400',
            bg: 'bg-purple-600/10',
            features: [
                'Unlimited intelligence scans',
                'Advanced heuristic analysis',
                'Unlimited domain watchlist',
                'Real-time email/push alerts',
                'Full scam database export',
                'Starlight Glow UI accents'
            ],
            cta: 'Upgrade to Pro',
            highlight: true
        },
        {
            name: 'Business',
            price: '$99',
            description: 'Enterprise-grade threat intelligence',
            icon: Zap,
            color: 'text-blue-400',
            bg: 'bg-blue-600/10',
            features: [
                'Full API Access ($10k requests/mo)',
                'Team management dashboard',
                'Bulk CSV intelligence exports',
                'Ultra-priority scan queue',
                'Custom monitoring protocols',
                'White-glove 24/7 support'
            ],
            cta: 'Get Business',
            highlight: false
        }
    ];

    const handleUpgrade = (plan: string) => {
        setLoading(plan);
        // Simulate redirect to checkout
        setTimeout(() => {
            router.push('/dashboard');
        }, 1500);
    };

    return (
        <div className="space-y-16 pb-20">
            {/* Header */}
            <div className="text-center space-y-6 pt-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center space-x-2 px-5 py-2 rounded-full glass-pill border border-purple-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-purple-400"
                >
                    <Sparkles className="w-3.5 h-3.5 fill-purple-400" />
                    <span>Monetization Layer Ver 1.0</span>
                </motion.div>
                <h1 className="text-5xl sm:text-7xl font-black text-text-primary tracking-tighter leading-none uppercase">
                    Choose Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Security Tier</span>
                </h1>
                <p className="text-text-secondary max-w-2xl mx-auto font-medium italic">
                    Scale your digital defense from individual protection to enterprise-grade threat intelligence.
                </p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                {plans.map((plan, i) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`glass-card p-10 rounded-[3.5rem] border ${plan.highlight ? 'border-purple-500/30' : 'border-white/5'} relative overflow-hidden flex flex-col`}
                    >
                        {plan.highlight && (
                            <div className="absolute top-0 right-0 bg-purple-600 text-white text-[8px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-bl-2xl">
                                Recommended
                            </div>
                        )}

                        <div className={`w-16 h-16 ${plan.bg} ${plan.color} rounded-2xl flex items-center justify-center mb-8 border border-white/5`}>
                            <plan.icon size={32} />
                        </div>

                        <div className="mb-8">
                            <h2 className="text-3xl font-black text-text-primary tracking-tighter uppercase mb-2">{plan.name}</h2>
                            <div className="flex items-baseline space-x-1">
                                <span className="text-4xl font-black text-text-primary tracking-tighter">{plan.price}</span>
                                <span className="text-text-secondary text-xs uppercase tracking-widest font-black">/month</span>
                            </div>
                            <p className="text-[11px] text-text-secondary mt-4 font-bold italic leading-relaxed">{plan.description}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-1">
                            {plan.features.map((feature, j) => (
                                <li key={j} className="flex items-center space-x-3">
                                    <div className={`p-1 rounded-full ${plan.highlight ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-zinc-600'}`}>
                                        <Check size={12} strokeWidth={4} />
                                    </div>
                                    <span className="text-xs text-text-secondary font-medium tracking-tight whitespace-nowrap">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => handleUpgrade(plan.name)}
                            disabled={loading !== null}
                            className={`w-full py-5 rounded-3xl font-black uppercase tracking-widest text-[11px] transition-all duration-300 ${plan.highlight
                                ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-2xl shadow-purple-900/40'
                                : 'bg-white/5 hover:bg-white/10 text-text-primary border border-white/10'
                                } disabled:opacity-50 flex items-center justify-center space-x-2`}
                        >
                            {loading === plan.name ? (
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                                <span>{plan.cta}</span>
                            )}
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* Feature Matrix */}
            <div className="max-w-5xl mx-auto px-4 mt-20">
                <div className="glass-card rounded-[3.5rem] border border-white/5 p-12 space-y-10">
                    <h3 className="text-2xl font-black text-text-primary tracking-tighter uppercase text-center mb-10">Advanced Comparison Matrix</h3>

                    <div className="space-y-6">
                        {[
                            { label: 'Daily Scan Limit', free: '20', pro: 'Unlimited', business: 'Unlimited', icon: BarChart3 },
                            { label: 'Watchlist Nodes', free: '3', pro: 'Unlimited', business: 'Unlimited', icon: Eye },
                            { label: 'Heuristic Depth', free: 'Standard', pro: 'Deep level', business: 'Neural Cluster', icon: Zap },
                            { label: 'API Integration', free: '❌', pro: '❌', business: '✅', icon: Globe },
                            { label: 'Team Support', free: '❌', pro: '❌', business: '✅', icon: Users },
                            { label: 'Priority Support', free: '❌', pro: 'Email', business: 'Slack/Direct', icon: Mail }
                        ].map((row, i) => (
                            <div key={i} className="grid grid-cols-4 items-center py-4 border-b border-white/5 last:border-0">
                                <div className="flex items-center space-x-3">
                                    <row.icon size={16} className="text-zinc-500" />
                                    <span className="text-[11px] font-black text-zinc-400 uppercase tracking-widest">{row.label}</span>
                                </div>
                                <div className="text-center text-xs text-zinc-500 font-bold">{row.free}</div>
                                <div className="text-center text-xs text-purple-400 font-black">{row.pro}</div>
                                <div className="text-center text-xs text-blue-400 font-black">{row.business}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
