"use client";

import { motion } from 'framer-motion';

interface TrustMeterProps {
    score: number;
}

export default function TrustMeter({ score }: TrustMeterProps) {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 80) return '#22c55e'; // Green
        if (s >= 60) return '#eab308'; // Yellow
        if (s >= 40) return '#f97316'; // Orange
        return '#ef4444'; // Red
    };

    return (
        <div className="relative inline-flex items-center justify-center">
            <svg className="w-48 h-48 transform -rotate-90">
                {/* Background circle */}
                <circle
                    cx="96"
                    cy="96"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-zinc-800"
                />
                {/* Progress circle */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="96"
                    cy="96"
                    r={radius}
                    stroke={getColor(score)}
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                />
                {/* Curved Text */}
                <path
                    id="curve"
                    d="M 46, 96 a 50,50 0 1,1 100,0"
                    fill="transparent"
                />
                <text className="text-[7px] font-black uppercase tracking-[0.3em] fill-zinc-600">
                    <textPath xlinkHref="#curve" startOffset="50%" textAnchor="middle">
                        TrustCheck Security Labs
                    </textPath>
                </text>
            </svg>
            <div className="absolute text-center">
                <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-5xl font-extrabold text-text-primary block"
                >
                    {score}
                </motion.span>
                <span className="text-text-secondary text-sm font-medium uppercase tracking-wider">Score</span>
            </div>
        </div>
    );
}
