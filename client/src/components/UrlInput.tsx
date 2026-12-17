"use client";

import { Search, ArrowRight } from 'lucide-react';


interface UrlInputProps {
    url: string;
    setUrl: (url: string) => void;
    onSubmit: (e: React.FormEvent) => void;
}

export default function UrlInput({ url, setUrl, onSubmit }: UrlInputProps) {
    return (
        <form onSubmit={onSubmit} className="w-full max-w-2xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />

            <div className="relative flex items-center bg-[#0a0b14] border border-white/10 rounded-[2rem] p-2 pr-4 shadow-2xl backdrop-blur-3xl">
                <div className="flex items-center justify-center w-14 h-14 text-zinc-500">
                    <Search className="w-6 h-6 group-hover:text-purple-500 transition-colors" />
                </div>

                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter URL to analyze vulnerability patterns..."
                    className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder:text-zinc-600 font-medium text-lg px-2"
                />

                <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-[11px] flex items-center space-x-3 transition-all duration-300 shadow-xl group/btn"
                >
                    <span>Analyze</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="absolute top-full left-0 right-0 mt-4 flex justify-center space-x-8 text-[9px] font-black text-zinc-600 uppercase tracking-[0.2em]">
                <span className="flex items-center"><span className="w-1 h-1 rounded-full bg-green-500 mr-2" /> Global Nodes Active</span>
                <span className="flex items-center"><span className="w-1 h-1 rounded-full bg-purple-500 mr-2" /> Neural Engine Ready</span>
            </div>
        </form>
    );
}
