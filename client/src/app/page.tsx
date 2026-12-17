"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ShieldAlert, Monitor, Sparkles, LayoutDashboard, Database, MailSearch, Eye, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import UrlInput from '../components/UrlInput';

export default function Home() {
  const [url, setUrl] = useState('');
  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "Verify the Digital Trust level.";
  const router = useRouter();

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(timer);
        setIsTypingComplete(true);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    const encodedUrl = encodeURIComponent(url);
    router.push(`/result?url=${encodedUrl}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] space-y-16">
      {/* Hero Content */}
      <div className="space-y-8 max-w-4xl text-center relative">
        {/* Glow behind title */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] bg-purple-600/10 blur-[100px] z-[-1]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2 px-5 py-2 rounded-full glass-pill border border-purple-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-purple-400"
        >
          <Sparkles className="w-3.5 h-3.5 fill-purple-400" />
          <span>Heuristic Intelligence Ver 1.4.0</span>
        </motion.div>

        {/* Website Name & Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-4 mb-4"
        >
          <div className="w-14 h-14 bg-purple-600/20 rounded-2xl flex items-center justify-center border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Sparkles className="w-8 h-8 text-purple-400" />
          </div>
          <span className="text-4xl font-black text-text-primary tracking-tighter">Trust<span className="text-purple-500">Check</span></span>
        </motion.div>

        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-text-primary leading-[0.9] min-h-[1.8em]">
          {displayText}
          {!isTypingComplete && (
            <span className="inline-block w-1.5 h-12 bg-purple-500 ml-2 animate-pulse align-middle" />
          )}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto font-medium"
        >
          Instant risk assessment for any website. We scan technical signals, security history, and behavioral patterns in real-time.
        </motion.p>
      </div>

      {/* Modern Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="w-full flex justify-center"
      >
        <UrlInput url={url} setUrl={setUrl} onSubmit={handleAnalyze} />
      </motion.div>

      {/* Feature Highlights */}
      <div className="mt-12 flex flex-wrap justify-center gap-10">
        {[
          { icon: ShieldCheck, text: 'SSL VALIDATION', color: 'text-green-500' },
          { icon: Monitor, text: 'DNS ANALYSIS', color: 'text-blue-500' },
          { icon: ShieldAlert, text: 'BLACKLIST LOOKUPS', color: 'text-rose-500' }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="flex items-center space-x-2.5"
          >
            <item.icon className={`w-4 h-4 ${item.color} opacity-80`} />
            <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">{item.text}</span>
          </motion.div>
        ))}
      </div>

      {/* Trust Indicators Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-20"
      />

      {/* Platform Features Grid */}
      <div className="w-full max-w-6xl px-4 pb-32">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-black text-text-primary tracking-tight uppercase">Beyond a Simple Scanner</h2>
          <p className="text-text-secondary font-medium max-w-xl mx-auto italic tracking-wider">Our decentralized platform provides 360° protection for your digital footprint.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Personal Dashboard', desc: 'Track your risk historical drift and analytics.', icon: LayoutDashboard, color: 'text-purple-500', href: '/dashboard' },
            { title: 'Global Database', desc: 'Crowdsourced threat intel from 14k+ nodes.', icon: Database, color: 'text-rose-500', href: '/scam-database' },
            { title: 'Email Interceptor', desc: 'Heuristic analysis for phishing pattern detection.', icon: MailSearch, color: 'text-blue-500', href: '/email-check' },
            { title: 'Live Watchlist', desc: '24/7 monitoring for critical domain regressions.', icon: Eye, color: 'text-green-500', href: '/watchlist' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-[2.5rem] border border-white/5 hover:border-purple-500/20 transition-all group relative overflow-hidden flex flex-col"
            >
              <div className={`p-4 rounded-2xl bg-white/[0.03] border border-white/5 w-fit mb-6 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-text-primary tracking-tight mb-2 uppercase">{feature.title}</h3>
              <p className="text-xs text-text-secondary font-medium leading-relaxed mb-8 flex-1">{feature.desc}</p>

              <button
                onClick={() => router.push(feature.href)}
                className={`w-full py-3 rounded-xl border border-white/5 bg-white/[0.02] text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:bg-hover-bg group-hover:text-hover-text transition-all flex items-center justify-center space-x-2`}
              >
                <span>Launch Node</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}


