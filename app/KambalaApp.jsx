"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "./context/AppContext";

// 1. HomeComponent: The main home view with Hero, capsules, and terminal mockup
function HomeComponent() {
  const { profile } = useApp();

  return (
    <div className="flex flex-col flex-1 relative overflow-hidden bg-white text-zinc-900 min-h-[calc(100vh-4rem)]">
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f1f4_1px,transparent_1px),linear-gradient(to_bottom,#f1f1f4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />
      
      {/* Golden Ambient Radial Glows */}
      <div className="absolute top-0 left-1/4 h-[450px] w-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-[350px] w-[400px] bg-amber-600/[0.03] blur-[100px] rounded-full pointer-events-none" />

      <div className="z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Hero Content */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6 flex flex-col items-start text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 border border-amber-500/20">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            KAMBALA PREMIUM PORTFOLIO
          </div>

          {/* Master Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-zinc-900">
            Building <span className="text-gradient font-black text-amber-600">Modern</span> <br />
            <span className="text-zinc-950">Digital </span>
            <span className="text-gradient font-black text-amber-600">Experiences</span>
          </h1>

          {/* Intro description */}
          <p className="text-zinc-600 text-base sm:text-lg max-w-xl leading-relaxed">
            Welcome to <strong className="text-amber-600 font-bold">Kambala</strong>. I am a professional developer specialized in constructing modern web applications <span className="text-amber-600 font-semibold">(Web Development)</span> and mastering global market research <span className="text-amber-600 font-semibold">(Financial Trading)</span>. Explore my skills, certificates, and manage configurations dynamically via the secure admin portal.
          </p>

          {/* Capsules Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl pt-4">
            <Link 
              href="/skills"
              className="bg-white border border-zinc-200 p-4 rounded-xl flex items-center gap-4 hover:border-amber-500/40 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </div>
              <div>
                <div className="font-extrabold text-xs uppercase tracking-wider text-zinc-800">Web Architecture</div>
                <div className="text-xs text-zinc-500 mt-0.5 font-medium">Next.js, TypeScript, Tailwind CSS</div>
              </div>
            </Link>

            <Link 
              href="/dashboard"
              className="bg-white border border-zinc-200 p-4 rounded-xl flex items-center gap-4 hover:border-amber-500/40 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <div>
                <div className="font-extrabold text-xs uppercase tracking-wider text-zinc-800">Financial Analysis</div>
                <div className="text-xs text-zinc-500 mt-0.5 font-medium">Risk Management, Technical Charting</div>
              </div>
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold bg-amber-500 text-zinc-950 hover:bg-amber-600 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/30 transition-colors"
            >
              Go to Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </Link>

            <Link
              href="/skills"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-zinc-700 border border-zinc-200 hover:text-zinc-950 bg-white flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300 shadow-sm"
            >
              View Skills
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>

        </div>

        {/* Right Side: Mockup Terminal */}
        <div className="lg:col-span-12 xl:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-[460px] bg-white border border-zinc-200/80 rounded-2xl overflow-hidden shadow-xl shadow-zinc-100 relative">
            {/* Terminal Window Header */}
            <div className="bg-zinc-50 border-b border-zinc-200/60 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="text-zinc-500 text-[11px] font-mono ml-2 font-bold uppercase tracking-wider">KAMBALA TERMINAL</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-700 border border-amber-500/20 font-bold tracking-wider uppercase">
                ACTIVE CORE
              </span>
            </div>

            {/* Trading Gold/USD Panel */}
            <div className="p-6 border-b border-zinc-200/60 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Market Rate Gold/USD</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mt-1 flex items-baseline gap-2">
                    $2,345.18
                    <span className="text-emerald-600 text-xs font-semibold">+0.11%</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 bg-zinc-100 border border-zinc-200 px-1.5 py-1 rounded">
                  SECURE TICKET
                </span>
              </div>

              {/* Glowing Interactive Wave Chart */}
              <div className="h-24 w-full relative mt-6 flex items-end">
                <svg className="absolute inset-0 w-full h-[85px] text-amber-500" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4af37" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  <path 
                    d="M 0 25 Q 20 18 40 22 T 80 14 T 100 10 L 100 30 L 0 30 Z" 
                    fill="url(#chartGlow)"
                  />
                  <path 
                    d="M 0 25 Q 20 18 40 22 T 80 14 T 100 10" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5"
                  />
                </svg>
                
                {/* Glowing Marker */}
                <span className="absolute right-[2px] top-[26%] flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                </span>
              </div>
            </div>

            {/* JSON Code View Area */}
            <div className="p-6 font-mono text-xs bg-zinc-50/70 border-b border-zinc-200/60 overflow-x-auto relative text-left">
              <span className="absolute top-2 right-4 text-[10px] text-zinc-400 font-medium">system_blueprint.config</span>
              <pre className="text-zinc-750 space-y-1 select-none">
                <div><span className="text-amber-600 font-bold">const</span> <span className="text-indigo-600 font-semibold">Kambala</span> = &#123;</div>
                <div className="pl-4">
                  <span className="text-zinc-500">developer:</span> <span className="text-emerald-600 font-medium">&apos;{profile.name}&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">architect:</span> <span className="text-emerald-600 font-medium">&apos;Next.js 15 &amp; Tailwind&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">security_level:</span> <span className="text-amber-600 font-medium">&apos;PREMIUM CODE STANDARD&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">certified:</span> <span className="text-emerald-600 font-semibold">true</span>,
                </div>
                <div>&#125;;</div>
              </pre>
            </div>

            {/* Terminal Window Footer */}
            <div className="bg-zinc-50 px-4 py-3 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>VERIFIED CODE</span>
              </div>
              <span className="text-amber-700 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                High Speed Optimized
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

// 4. Main KambalaApp Component with safe switch state
export default function KambalaApp() {
  return (
    <div className="flex-1 flex flex-col">
      <HomeComponent />
    </div>
  );
}
