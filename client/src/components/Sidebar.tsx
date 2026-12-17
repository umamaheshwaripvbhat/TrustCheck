"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    Info,
    History,
    ShieldCheck,
    X,
    Zap,
    ChevronLeft,
    Sparkles,
    ShieldAlert,
    Clock,
    UserCircle,
    LayoutDashboard,
    Database,
    MailSearch,
    Eye,
    Chrome,
    Sliders,
} from 'lucide-react';

import axios from 'axios';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

type ViewType = 'menu' | 'history' | 'security' | 'preferences';

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const [activeView, setActiveView] = useState<ViewType>('menu');
    const [user, setUser] = useState<any>(null);
    const [preferences, setPreferences] = useState({
        darkMode: true,
        realTimeAlerts: true,
        saveHistory: true
    });

    useEffect(() => {
        // Initialize from localStorage
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'light') {
            setPreferences(prev => ({ ...prev, darkMode: false }));
        } else if (storedTheme === 'dark') {
            setPreferences(prev => ({ ...prev, darkMode: true }));
        }
    }, []);

    const [scans, setScans] = useState([
        { id: 1, domain: 'google.com', status: 'SECURE', time: '2 hours ago', meta: 'DNS Verified' },
        { id: 2, domain: 'github.com', status: 'SECURE', time: '5 hours ago', meta: 'SSL Valid' },
        { id: 3, domain: 'paypal.com.secure-login.top', status: 'DANGEROUS', time: '1 day ago', meta: 'Phishing Pattern' }
    ]);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token && isOpen) {
                try {
                    const res = await axios.get('http://localhost:5001/api/user/settings', {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setUser(res.data);
                } catch {
                    setUser(null);
                }
            }
        };
        fetchUser();
    }, [isOpen]);

    const items = [
        { name: 'Home', icon: Home, href: '/', id: 'home' },
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', id: 'dashboard' },
        { name: 'Scan History', icon: History, href: '/dashboard#history', id: 'history' },
        { name: 'Scam Database', icon: Database, href: '/scam-database', id: 'scam-database' },
        { name: 'Email Checker', icon: MailSearch, href: '/email-check', id: 'email-check' },
        { name: 'Watchlist', icon: Eye, href: '/watchlist', id: 'watchlist' },
        { name: 'Security Hub', icon: ShieldCheck, href: '/security-hub', id: 'security' },
        { name: 'Extension', icon: Chrome, href: '/extension', id: 'extension' },
        { name: 'Settings', icon: Sliders, href: '/settings', id: 'settings' },
    ];

    if (user?.role === 'ADMIN') {
        items.push({ name: 'Admin Console', icon: Zap, href: '/admin', id: 'admin' });
    }

    const menuItems = items;

    // Lock body scroll when sidebar is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Theme switcher logic
    useEffect(() => {
        if (!preferences.darkMode) {
            document.documentElement.classList.add('light');
            document.body.classList.add('light');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.remove('light');
            document.body.classList.remove('light');
            localStorage.setItem('theme', 'dark');
        }
    }, [preferences.darkMode]);

    // History management logic


    const renderSubView = () => {
        switch (activeView) {
            case 'history':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between text-purple-400 mb-6 group/info relative">
                            <div className="flex items-center space-x-2">
                                <Clock className="w-5 h-5" />
                                <h3 className="font-black uppercase tracking-widest text-sm">Recent Scans</h3>
                            </div>
                            <Info className="w-3.5 h-3.5 text-zinc-500 cursor-pointer hover:text-purple-400 transition-colors" />
                            <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-purple-500/20 opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-300 z-[100] pointer-events-none translate-y-2 group-hover/info:translate-y-0">
                                <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Scan Storage</p>
                                <p className="text-xs text-zinc-400 leading-normal">Your recent domain queries are stored locally for quick reference and pattern recognition.</p>
                            </div>
                        </div>
                        {scans.length > 0 ? (
                            scans.map((scan) => (
                                <div key={scan.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-purple-500/30 transition-colors group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-sm font-bold text-text-primary">{scan.domain}</span>
                                        <span className={`text-[10px] font-black ${scan.status === 'SECURE' ? 'text-green-500' : 'text-rose-500'}`}>{scan.status}</span>
                                    </div>
                                    <p className="text-[10px] text-text-secondary">{scan.time} • {scan.meta}</p>
                                </div>
                            ))
                        ) : (
                            <div className="py-12 text-center space-y-4">
                                <div className="w-16 h-16 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center mx-auto">
                                    <History className="w-8 h-8 text-zinc-700" />
                                </div>
                                <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">No Recent Activity</p>
                            </div>
                        )}
                    </div>
                );
            case 'security':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between text-blue-400 mb-6 group/info relative">
                            <div className="flex items-center space-x-2">
                                <ShieldAlert className="w-5 h-5" />
                                <h3 className="font-black uppercase tracking-widest text-sm">Security Status</h3>
                            </div>
                            <Info className="w-3.5 h-3.5 text-zinc-500 cursor-pointer hover:text-blue-400 transition-colors" />
                            <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-blue-500/20 opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-300 z-[100] pointer-events-none translate-y-2 group-hover/info:translate-y-0">
                                <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-blue-400">Real-time Defense</p>
                                <p className="text-xs text-zinc-400 leading-normal">Deep packet inspection and heuristic modeling are currently protecting your interaction with external nodes.</p>
                            </div>
                        </div>
                        <div className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                            <p className="text-xs text-blue-300 leading-relaxed">
                                Your current session is protected by <span className="text-white font-bold">Heuristic Shield v1.4</span>. Real-time monitoring active.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between px-2 group/info relative">
                                <div className="flex items-center space-x-2">
                                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Threat Level</span>
                                    <Info className="w-3.5 h-3.5 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
                                </div>
                                <span className="text-[10px] font-black text-green-500 uppercase">Minimal</span>
                                <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-300 z-[100] pointer-events-none translate-y-2 group-hover/info:translate-y-0">
                                    <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-green-400">Environment Scan</p>
                                    <p className="text-xs text-zinc-400 leading-normal">Real-time assessment of environmental risks detected during the current intelligence gathering session.</p>
                                </div>
                            </div>
                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '12%' }}
                                    className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                                />
                            </div>
                        </div>
                    </div>
                );
            case 'preferences':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between text-zinc-400 mb-6 group/info relative">
                            <div className="flex items-center space-x-2">
                                <UserCircle className="w-5 h-5" />
                                <h3 className="font-black uppercase tracking-widest text-sm">User Settings</h3>
                            </div>
                            <Info className="w-3.5 h-3.5 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
                            <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-300 z-[100] pointer-events-none translate-y-2 group-hover/info:translate-y-0">
                                <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Preferences</p>
                                <p className="text-xs text-zinc-400 leading-normal">Personalize your scanning experience. All data is saved on your device and never uploaded to external servers.</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: 'Theme Mode', key: 'darkMode', isTheme: true },
                                { name: 'Real-time Alerts', key: 'realTimeAlerts' },
                                { name: 'Save History', key: 'saveHistory' }
                            ].map((pref) => (
                                <button
                                    key={pref.key}
                                    onClick={() => {
                                        setPreferences(prev => ({ ...prev, [pref.key]: !prev[pref.key as keyof typeof preferences] }));
                                        if (pref.key === 'saveHistory' && preferences.saveHistory) {
                                            setScans([]);
                                        }
                                    }}
                                    className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group"
                                >
                                    <span className="text-sm font-bold text-zinc-400 group-hover:text-zinc-200">{pref.name}</span>
                                    {pref.isTheme ? (
                                        <div className="flex items-center space-x-3 bg-zinc-900/50 p-1.5 rounded-full border border-white/5">
                                            <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-full transition-all ${!preferences.darkMode ? 'bg-purple-600 text-white' : 'text-zinc-600'}`}>Light</span>
                                            <div className="w-10 h-5 bg-zinc-800 rounded-full relative p-1">
                                                <motion.div
                                                    animate={{ x: preferences.darkMode ? 20 : 0 }}
                                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                    className="w-3 h-3 bg-purple-500 rounded-full"
                                                />
                                            </div>
                                            <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-full transition-all ${preferences.darkMode ? 'bg-purple-600 text-white' : 'text-zinc-600'}`}>Dark</span>
                                        </div>
                                    ) : (
                                        <div className={`w-10 h-5 rounded-full relative transition-colors duration-300 border ${preferences[pref.key as keyof typeof preferences]
                                            ? 'bg-purple-600/20 border-purple-500/50'
                                            : 'bg-zinc-800 border-zinc-700'
                                            }`}>
                                            <div className={`absolute top-1 w-2.5 h-2.5 rounded-full transition-all duration-300 ${preferences[pref.key as keyof typeof preferences]
                                                ? 'right-1 bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]'
                                                : 'left-1 bg-zinc-500'
                                                }`} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
                    />

                    {/* Sidebar Drawer */}
                    <motion.aside
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed left-0 top-0 h-screen w-85 glass-panel border-r border-purple-500/10 z-[70] flex flex-col shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-8 flex items-center justify-between shrink-0">
                            {activeView === 'menu' ? (
                                <Link href="/" onClick={onClose} className="flex items-center space-x-3 transition-transform hover:scale-105">
                                    <div className="w-11 h-11 bg-purple-600/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                                        <Sparkles className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-black tracking-tighter text-text-primary leading-none">Trust<span className="text-purple-500">Check</span></span>
                                        <span className="text-[8px] font-black text-text-secondary tracking-[0.3em] uppercase mt-1">Intelligence</span>
                                    </div>
                                </Link>
                            ) : (
                                <button
                                    onClick={() => setActiveView('menu')}
                                    className="flex items-center space-x-3 text-zinc-400 hover:text-hover-text transition-colors group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-purple-500/30">
                                        <ChevronLeft className="w-5 h-5" />
                                    </div>
                                    <span className="font-black uppercase tracking-widest text-xs">Back to Menu</span>
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-hover-bg transition-colors text-zinc-500 hover:text-hover-text"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content Area - Scrollable */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar px-8 pb-8">
                            <AnimatePresence mode="wait">
                                {activeView === 'menu' ? (
                                    <motion.nav
                                        key="main-menu"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="space-y-3"
                                    >
                                        <p className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.2em] mb-6 px-4">System Access</p>
                                        {menuItems.map((item) => {
                                            const isActive = pathname === item.href;
                                            return (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    onClick={(e) => {
                                                        if (item.href === '#') {
                                                            e.preventDefault();
                                                            setActiveView(item.id as ViewType);
                                                        } else {
                                                            onClose();
                                                        }
                                                    }}
                                                    className={`flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group starlight-glow ${isActive
                                                        ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.1)]'
                                                        : 'text-zinc-500 hover:text-hover-text hover:bg-hover-bg border border-transparent hover:border-white/10'
                                                        }`}
                                                >
                                                    <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-purple-500' : 'group-hover:text-purple-400'}`} />
                                                    <span className="font-bold tracking-tight">{item.name}</span>
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="active-nav-glow"
                                                            className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                                                        />
                                                    )}
                                                </Link>
                                            );
                                        })}

                                    </motion.nav>
                                ) : (
                                    <motion.div
                                        key="sub-view"
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                    >
                                        {renderSubView()}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer Status */}
                        <div className="p-8 mt-auto shrink-0 border-t border-white/5 bg-black/20">
                            <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/5 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <div className="flex items-center space-x-2 mb-3 group/info relative">
                                        <Zap className="w-4 h-4 text-purple-400" />
                                        <span className="text-xs font-black text-text-primary tracking-widest uppercase">System Core</span>
                                        <Info className="w-3.5 h-3.5 text-text-secondary cursor-help" />
                                        <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-4 rounded-2xl shadow-3xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-20 pointer-events-none translate-y-2 group-hover/info:translate-y-0">
                                            <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider font-black mb-2 text-purple-400">Engine Stats</p>
                                            <p className="text-xs text-zinc-400 leading-normal">The foundational AI engine driving our heuristic analysis and deep packet interrogation algorithms.</p>
                                        </div>
                                    </div>
                                    <p className="text-[11px] text-text-secondary leading-relaxed">
                                        Active monitoring: <span className="text-text-primary">v1.4.0</span>
                                    </p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Status</span>
                                        <span className="text-green-500 font-black text-[10px] flex items-center uppercase tracking-widest">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                                            Encrypted
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.aside>
                </>
            )
            }
        </AnimatePresence >
    );
}

