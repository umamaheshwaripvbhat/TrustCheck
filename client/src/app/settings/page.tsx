"use client";

import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings as SettingsIcon,
    Lock,
    Bell,
    Mail,
    Trash2,
    ShieldCheck,
    Moon,
    Sun,
    AlertTriangle,
    CheckCircle2,
    Sliders,
    ArrowRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState({
        email: '',
        role: 'USER',
        emailAlerts: false,
        notificationsEnabled: true
    });
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
    const [saving, setSaving] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        fetchSettings();
        // Sync theme on mount
        const isLight = document.documentElement.classList.contains('light') || localStorage.getItem('theme') === 'light';
        setDarkMode(!isLight);
    }, []);

    const toggleTheme = (isDark: boolean) => {
        setDarkMode(isDark);
        if (!isDark) {
            document.documentElement.classList.add('light');
            document.body.classList.add('light');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.remove('light');
            document.body.classList.remove('light');
            localStorage.setItem('theme', 'dark');
        }
    };

    const fetchSettings = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/auth');
            return;
        }
        try {
            const response = await axios.get('http://localhost:5001/api/user/settings', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSettings(response.data);
        } catch {
            setFeedback({ type: 'error', message: 'Intelligence uplink failed.' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateSettings = async (updates: Partial<typeof settings>) => {
        const newSettings = { ...settings, ...updates };
        setSettings(newSettings);
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:5001/api/user/settings', updates, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFeedback({ type: 'success', message: 'Configuration synchronized.' });
        } catch {
            setFeedback({ type: 'error', message: 'Failed to sync configuration.' });
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            setFeedback({ type: 'error', message: 'Key mismatch: New passwords do not align.' });
            return;
        }
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:5001/api/user/password', {
                currentPassword: passwords.current,
                newPassword: passwords.new
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFeedback({ type: 'success', message: 'Security key rotation successful.' });
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (error: any) {
            setFeedback({ type: 'error', message: error.response?.data?.error || 'Security rotation failed.' });
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteAccount = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete('http://localhost:5001/api/user/account', {
                headers: { Authorization: `Bearer ${token}` }
            });
            localStorage.removeItem('token');
            router.push('/auth');
        } catch {
            alert('Purge protocol failed. System lock in place.');
        }
    };

    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="space-y-16 pb-20 max-w-5xl mx-auto">
            {/* Header */}
            <div className="space-y-4">
                <div className="flex items-center space-x-2 text-blue-400">
                    <Sliders className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">System Preferences</span>
                </div>
                <h1 className="text-5xl sm:text-7xl font-black text-text-primary tracking-tighter leading-none uppercase">Settings</h1>
                <p className="text-lg text-text-secondary font-medium italic">Configure your digital sovereignty and security parameters.</p>
            </div>

            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-6 rounded-3xl border ${feedback.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'} flex items-center space-x-4 shadow-2xl backdrop-blur-xl`}
                    >
                        {feedback.type === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                        <span className="text-sm font-black uppercase tracking-widest">{feedback.message}</span>
                        <button onClick={() => setFeedback(null)} className="ml-auto text-[10px] font-black hover:underline px-4">Dismiss</button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Column: Toggles & Profile */}
                <div className="lg:col-span-12 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Security Preferences */}
                        <div className="glass-card p-10 rounded-[3.5rem] border border-white/5 space-y-8">
                            <div className="flex items-center space-x-4 mb-2">
                                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                                    <Bell className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-black text-text-primary tracking-tight uppercase">Intelligence Alerts</h3>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-all">
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-text-primary uppercase tracking-tight">Email Notifications</p>
                                        <p className="text-[10px] text-text-secondary font-medium italic">Receive security alerts for monitored domains.</p>
                                    </div>
                                    <button
                                        onClick={() => handleUpdateSettings({ emailAlerts: !settings.emailAlerts })}
                                        className={`w-12 h-6 rounded-full relative transition-all duration-300 border ${settings.emailAlerts ? 'bg-blue-600 border-blue-400' : 'bg-zinc-800 border-zinc-700'}`}
                                    >
                                        <div className={`absolute top-1 w-3.5 h-3.5 rounded-full bg-white transition-all duration-300 ${settings.emailAlerts ? 'right-1' : 'left-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-all">
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-text-primary uppercase tracking-tight">Real-time Push</p>
                                        <p className="text-[10px] text-text-secondary font-medium italic">Browser notifications for critical threat detections.</p>
                                    </div>
                                    <button
                                        onClick={() => handleUpdateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
                                        className={`w-12 h-6 rounded-full relative transition-all duration-300 border ${settings.notificationsEnabled ? 'bg-purple-600 border-purple-400' : 'bg-zinc-800 border-zinc-700'}`}
                                    >
                                        <div className={`absolute top-1 w-3.5 h-3.5 rounded-full bg-white transition-all duration-300 ${settings.notificationsEnabled ? 'right-1' : 'left-1'}`} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Theme & Display */}
                        <div className="glass-card p-10 rounded-[3.5rem] border border-white/5 space-y-8">
                            <div className="flex items-center space-x-4 mb-2">
                                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
                                    <Sun className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-black text-text-primary tracking-tight uppercase">Interface Aesthetics</h3>
                            </div>

                            <div className="space-y-4">
                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-2">Atmospheric Protocol</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => toggleTheme(true)}
                                        className={`flex items-center justify-center space-x-3 p-6 rounded-3xl transition-all ${darkMode
                                            ? 'bg-blue-500/10 border-blue-500/40 text-blue-400'
                                            : 'bg-white/[0.02] border-white/5 text-zinc-600 hover:bg-hover-bg hover:text-hover-text'}`}
                                    >
                                        <Moon className="w-5 h-5" />
                                        <span className="text-xs font-black uppercase tracking-widest">Dark Core</span>
                                    </button>
                                    <button
                                        onClick={() => toggleTheme(false)}
                                        className={`flex items-center justify-center space-x-3 p-6 rounded-3xl transition-all ${!darkMode
                                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                                            : 'bg-white/[0.02] border-white/5 text-zinc-600 hover:bg-hover-bg hover:text-hover-text'}`}
                                    >
                                        <Sun className="w-5 h-5" />
                                        <span className="text-xs font-black uppercase tracking-widest">Light Mode</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Security Column: Password Change */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="md:col-span-2">
                            <form onSubmit={handlePasswordChange} className="glass-card p-12 rounded-[4rem] border border-white/5 space-y-10">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-4 rounded-3xl bg-purple-600/10 text-purple-400">
                                            <Lock className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-text-primary tracking-tighter uppercase">Security Key Rotation</h3>
                                            <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.2em]">Last changed: 45 days ago</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-4">Current Authorization</label>
                                        <input
                                            type="password"
                                            value={passwords.current}
                                            onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                            required
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500/50 transition-all font-bold text-text-primary"
                                        />
                                    </div>
                                    <div className="hidden sm:block" />
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-4">New Heuristic Key</label>
                                        <input
                                            type="password"
                                            value={passwords.new}
                                            onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                            required
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500/50 transition-all font-bold text-text-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-4">Verify Key</label>
                                        <input
                                            type="password"
                                            value={passwords.confirm}
                                            onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                            required
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500/50 transition-all font-bold text-text-primary"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button
                                        disabled={saving}
                                        className="w-full sm:w-auto px-12 py-5 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-3xl transition-all shadow-3xl uppercase tracking-widest text-xs border border-white/10 disabled:opacity-50"
                                    >
                                        {saving ? 'Synchronizing...' : 'Update Authorization'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Dangerous Zone */}
                        <div className="md:col-span-1 space-y-6">
                            <div className="glass-card p-10 rounded-[3.5rem] border border-rose-500/20 bg-rose-500/[0.02] flex flex-col justify-between h-full">
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3 text-rose-500">
                                        <Trash2 className="w-6 h-6" />
                                        <h3 className="text-lg font-black uppercase tracking-tight">Purge Protocol</h3>
                                    </div>
                                    <p className="text-[11px] text-rose-500/60 font-medium leading-relaxed italic">
                                        Initiating this sequence will result in the permanent erasure of all forensic history, watchlist nodes, and synchronization data.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="mt-12 w-full py-5 rounded-2xl border border-rose-500/30 text-rose-500 font-black uppercase tracking-widest text-[10px] hover:bg-rose-500 hover:text-white transition-all shadow-xl"
                                >
                                    Terminate Account
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Account Termination Modal */}
            <AnimatePresence>
                {showDeleteModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-md w-full glass-card p-12 rounded-[3rem] border border-rose-500/30 text-center space-y-8"
                        >
                            <div className="w-20 h-20 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto text-rose-500 mb-4 animate-pulse">
                                <AlertTriangle className="w-10 h-10" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-3xl font-black text-text-primary uppercase tracking-tighter">Confirm Purge</h3>
                                <p className="text-sm text-text-secondary italic">This action is non-reversible and will lead to total data loss.</p>
                            </div>
                            <div className="flex flex-col space-y-4 pt-4">
                                <button
                                    onClick={handleDeleteAccount}
                                    className="w-full py-5 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-2xl uppercase tracking-widest text-xs transition-all shadow-2xl"
                                >
                                    Erase Intelligence Profile
                                </button>
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
                                >
                                    Abort Mission
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

