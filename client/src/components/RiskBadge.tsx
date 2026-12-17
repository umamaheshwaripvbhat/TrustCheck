"use client";

import { ShieldCheck, ShieldAlert, ShieldX, AlertTriangle } from 'lucide-react';

interface RiskBadgeProps {
    riskLevel: string;
    size?: 'sm' | 'md';
}

export default function RiskBadge({ riskLevel, size = 'md' }: RiskBadgeProps) {
    const isSm = size === 'sm';

    const getStatus = (level: string) => {
        const normalized = level?.toLowerCase() || '';
        const iconSize = isSm ? "w-3 h-3" : "w-3.5 h-3.5";

        if (normalized.includes('safe') || normalized.includes('low')) {
            return {
                icon: <ShieldCheck className={iconSize} />,
                color: 'text-green-500',
                bg: 'bg-green-500/10',
                border: 'border-green-500/20',
                glow: 'shadow-[0_0_15px_rgba(34,197,94,0.2)]'
            };
        }
        if (normalized.includes('medium') || normalized.includes('warning') || normalized.includes('moderate')) {
            return {
                icon: <AlertTriangle className={iconSize} />,
                color: 'text-amber-500',
                bg: 'bg-amber-500/10',
                border: 'border-amber-500/20',
                glow: 'shadow-[0_0_15px_rgba(245,158,11,0.2)]'
            };
        }
        if (normalized.includes('high') || normalized.includes('dangerous') || normalized.includes('risk')) {
            return {
                icon: <ShieldAlert className={iconSize} />,
                color: 'text-rose-500',
                bg: 'bg-rose-500/10',
                border: 'border-rose-500/20',
                glow: 'shadow-[0_0_15px_rgba(244,63,94,0.2)]'
            };
        }
        return {
            icon: <ShieldX className={iconSize} />,
            color: 'text-zinc-500',
            bg: 'bg-zinc-500/10',
            border: 'border-zinc-500/20',
            glow: ''
        };
    };

    const status = getStatus(riskLevel);

    return (
        <div className={`inline-flex items-center space-x-1.5 ${isSm ? 'px-2 py-0.5' : 'px-3 py-1'} rounded-full border ${status.bg} ${status.border} ${status.color} ${status.glow} transition-all duration-500`}>
            {status.icon}
            <span className={`${isSm ? 'text-[8px]' : 'text-[10px]'} font-black uppercase tracking-widest`}>
                {riskLevel}
            </span>
        </div>
    );
}
