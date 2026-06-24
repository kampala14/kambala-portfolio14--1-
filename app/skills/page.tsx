"use client";

import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

export default function SkillsPage() {
  const { skills, certs } = useApp();

  return (
    <div className="flex flex-col flex-1 bg-white relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 text-zinc-900">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,175,55,0.06)_0%,transparent_80%)] pointer-events-none" />

      <div className="z-10 max-w-5xl mx-auto w-full space-y-16">
        
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/10 text-amber-800 border border-amber-500/20">
            Skills &amp; Certifications
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950">
            Skills &amp; <span className="text-gradient">Certificates</span>
          </h1>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            Welcome to my skills page. Here you will find my core expertise across professional projects and the official certificates I have obtained.
          </p>
        </div>

        {/* 1. Core Capabilities Section (Animated Cards from Image 1) */}
        <div className="space-y-8">
          <h2 className="text-2xl font-extrabold text-zinc-950 text-center">
            Core <span className="text-gradient">Capabilities</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Box 1: Web Development */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl relative overflow-hidden group hover:border-amber-500/60 transition-colors"
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </div>
              <h3 className="text-lg font-black text-zinc-900 mb-2">Web Development</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Building responsive, high-performance websites with SEO and premium loading speeds.
              </p>
            </motion.div>

            {/* Box 2: App Development */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl relative overflow-hidden group hover:border-amber-500/60 transition-colors"
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
              </div>
              <h3 className="text-lg font-black text-zinc-900 mb-2">App Development</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Creating intuitive, native-feeling mobile applications for iOS and Android platforms.
              </p>
            </motion.div>

            {/* Box 3: Artificial Intelligence */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl relative overflow-hidden group hover:border-amber-500/60 transition-colors"
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
              </div>
              <h3 className="text-lg font-black text-zinc-900 mb-2">Artificial Intelligence (AI)</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Integrating smart agents, LLMs, automation, and predictive learning into user platforms.
              </p>
            </motion.div>

            {/* Box 4: Cybersecurity */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl relative overflow-hidden group hover:border-amber-500/60 transition-colors"
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 className="text-lg font-black text-zinc-900 mb-2">Cybersecurity</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Securing data streams, setting up firewalls, and guaranteeing vulnerability-free apps.
              </p>
            </motion.div>

          </div>
        </div>

        {/* 2. Detailed Technical Skills List with progress bars */}
        <div className="space-y-8 pt-6 border-t border-zinc-100">
          <h2 className="text-2xl font-extrabold text-zinc-950 text-center">
            Technical <span className="text-gradient">Skills</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill) => (
              <div key={skill.id} className="p-6 bg-zinc-50 border border-zinc-200/60 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-base text-zinc-900">{skill.name}</h3>
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded">
                      {skill.category}
                    </span>
                  </div>
                  <span className="text-lg font-black text-zinc-950">{skill.level}%</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                  />
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Certificate Grid matching Image 9 layout */}
        <div className="space-y-8 pt-6 border-t border-zinc-100">
          <div className="space-y-1.5 text-center">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              Official <span className="text-gradient">Certificates</span>
            </h2>
            <p className="text-sm text-zinc-500">
              Verified accomplishments and official credentials of professional expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certs.map((cert) => (
              <motion.div 
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                key={cert.id} 
                className="border border-zinc-200 bg-white rounded-2xl flex flex-col justify-between text-left relative overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 min-h-[400px]"
              >
                {/* Header Image */}
                <div className="relative w-full h-48 bg-zinc-100 overflow-hidden shrink-0">
                  {cert.image ? (
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-amber-950 to-zinc-900 flex flex-col items-center justify-center gap-2 p-4 text-center">
                      <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20 backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a5 5 0 0 0-5 5v7c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V7a5 5 0 0 0-5-5z"/></svg>
                      </div>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-amber-400/80 font-bold">Kambala Academy</span>
                    </div>
                  )}
                </div>

                {/* Content area with spacing & styling */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-lg text-zinc-900 leading-snug group-hover:text-amber-600 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider font-mono">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center gap-2 text-[11px] text-zinc-400 font-mono font-bold uppercase tracking-wider">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                    <span>Issued: {cert.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
