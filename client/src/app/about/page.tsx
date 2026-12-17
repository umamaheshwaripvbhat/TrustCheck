"use client";

import { motion } from 'framer-motion';
import { Brain, Globe, Lock, Search, AlertCircle } from 'lucide-react';

export default function AboutPage() {
    const steps = [
        {
            title: "Domain Analysis",
            desc: "We check the registration date and expiration of the domain. New domains are often flag targets for temporary scam operations.",
            icon: <Globe className="w-6 h-6 text-blue-500" />
        },
        {
            title: "Security Profile",
            desc: "We verify SSL certificates and HTTPS enforcement. Lack of encryption is a major red flag for any site handling data.",
            icon: <Lock className="w-6 h-6 text-green-500" />
        },
        {
            title: "Threat Intelligence",
            desc: "Instant lookup against global blacklists including Google Safe Browsing and specialized phishing databases.",
            icon: <Search className="w-6 h-6 text-purple-500" />
        },
        {
            title: "Heuristic Patterns",
            desc: "Our engine looks for typosquatting (e.g. g00gle.com) and other suspicious mechanical patterns in the URL structure.",
            icon: <Brain className="w-6 h-6 text-pink-500" />
        }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-16 py-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Protecting the Web Frontier</h1>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                    TrustCheck was built to bridge the gap between complex technical security signals and everyday user safety.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {steps.map((step, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass rounded-3xl p-8"
                    >
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                            {step.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                        <p className="text-zinc-400 leading-relaxed font-medium">
                            {step.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="glass rounded-3xl p-10 bg-gradient-to-br from-blue-600/10 to-violet-600/10 border-blue-500/20">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center shrink-0">
                        <AlertCircle className="w-10 h-10 text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Our Mission</h3>
                        <p className="text-zinc-300 text-lg italic">
                            &quot;To democratize cybersecurity intelligence, making it accessible, understandable, and actionable for everyone, regardless of technical background.&quot;

                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
