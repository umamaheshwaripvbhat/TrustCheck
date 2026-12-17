"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Sidebar from "./Sidebar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen">
            {/* Premium Header / Navbar */}
            <header className="fixed top-0 left-0 right-0 z-50 px-8 py-4 bg-background/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between transition-all duration-300">
                <motion.button
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSidebarOpen(true)}
                    className="w-12 h-12 flex items-center justify-center glass-pill rounded-xl group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-violet-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="n-symbol text-2xl select-none text-white font-black group-hover:scale-110 transition-transform">N</span>
                </motion.button>

                <div className="flex items-center space-x-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 hidden sm:block opacity-60 hover:opacity-100 transition-opacity">
                        TrustCheck Security Labs
                    </span>
                    <div className="w-[1px] h-4 bg-white/10 hidden sm:block" />
                    <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mr-4">Node Active</span>
                    </div>
                    <div className="w-[1px] h-4 bg-white/10 hidden sm:block" />
                    <Link href="/dashboard" className="px-5 py-2.5 glass-pill text-[10px] font-black uppercase tracking-widest text-white hover:bg-purple-600/20 transition-all border border-purple-500/20 rounded-xl bg-purple-600/5">
                        Portal
                    </Link>
                </div>
            </header>

            {/* Sidebar Drawer Component */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Main Content Area */}
            <main className="flex-1 w-full pt-20">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-12 animate-in fade-in duration-1000">
                    {children}
                </div>

                <footer className="max-w-7xl mx-auto py-16 px-4 border-t border-white/5 text-center">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-pill text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">
                        <span className="w-1 h-1 rounded-full bg-blue-500 block" />
                        <span>Next-Gen Security Node Active</span>
                    </div>
                    <p className="text-zinc-700 text-[11px] font-medium tracking-wide font-black uppercase tracking-widest opacity-50">
                        &copy; {new Date().getFullYear()} TRUSTCHECK. ALL SYSTEM PROTOCOLS VERIFIED.
                    </p>
                </footer>
            </main>
        </div>
    );
}
