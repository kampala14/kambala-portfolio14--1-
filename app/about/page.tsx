"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function AboutPage() {
  const [typedText, setTypedText] = useState("");
  const targetText = "Kambala";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(targetText.slice(0, i + 1));
      i++;
      if (i >= targetText.length) {
        clearInterval(interval);
      }
    }, 200); // speed of typing
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col flex-1 p-6 relative overflow-hidden bg-white">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="z-10 max-w-5xl mx-auto w-full py-12">
        {/* Header section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 mb-4">
            Kambala Brand
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-zinc-950 min-h-[50px] sm:min-h-[60px]">
            About <span className="text-gradient">{typedText}</span>
            <span className="text-amber-500 animate-blink font-light">|</span>
          </h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            Learn more about our mission, expertise, and how we build the digital experiences of the future.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Side: Text Description */}
          <div className="md:col-span-7 space-y-6 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            <h2 className="text-2xl font-bold text-zinc-900 border-l-4 border-amber-500 pl-4">
              History & Mission
            </h2>
            <p className="text-zinc-600 leading-relaxed text-base">
              Kambala is a brand dedicated to innovation and modern craftsmanship in web development. We focus on building highly optimized, secure, and visually stunning web applications coupled with premium designs and smooth micro-animations.
            </p>
            <p className="text-zinc-600 leading-relaxed text-base">
              We believe every web application should truly reflect its owner&apos;s brand identity. Therefore, we design and code tailored solutions that fit our client&apos;s exact needs, using cutting-edge technologies like Next.js and Tailwind CSS.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-3">
              <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-800 border border-zinc-200">
                ⚡ Fast & Efficient
              </span>
              <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-800 border border-zinc-200">
                🎨 Premium UI/UX Design
              </span>
              <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-800 border border-zinc-200">
                🔒 High Security
              </span>
            </div>
          </div>

          {" "}
          {/* Right Side: Visual Stats Card */}
          <div 
            className="md:col-span-5 bg-zinc-50 border border-zinc-200 p-8 rounded-2xl relative glow-card animate-fade-in-up" 
            style={{ animationDelay: "300ms" }}
          >
            <h3 className="text-xl font-bold text-zinc-950 mb-6">What We Do?</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2.5 bg-amber-500/10 text-amber-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 22 22 22"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 text-base">Vibe Coding</h4>
                  <p className="text-sm text-zinc-600 mt-1">
                    Developing modern applications collaboratively and iteratively.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2.5 bg-amber-500/10 text-amber-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="9" x2="15" y1="9" y2="15"/><line x1="15" x2="9" y1="9" y2="15"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 text-base">Admin Dashboard</h4>
                  <p className="text-sm text-zinc-600 mt-1">
                    Easily add, edit, and delete skills or certificates to showcase.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2.5 bg-amber-500/10 text-amber-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9.09 9 1.24-1.24a2.53 2.53 0 0 1 3.58 0v0a2.53 2.53 0 0 1 0 3.58L12 13v1"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 text-base">Continuous Support</h4>
                  <p className="text-sm text-zinc-600 mt-1">
                    Collaborating closely with clients with prompt feedback loops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16 pt-12 border-t border-zinc-200">
          <h2 className="text-3xl font-extrabold text-zinc-950 text-center mb-10">
            Core <span className="text-gradient">Capabilities</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Web Development */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-xl relative overflow-hidden group animate-fade-in-up hover:border-amber-500/60 cursor-pointer"
              style={{ animationDelay: "100ms" }}
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-lg w-fit mb-4 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Web Development</h3>
              <p className="text-sm text-zinc-600">
                Building responsive, high-performance websites with SEO and premium loading speeds.
              </p>
            </motion.div>

            {/* App Development */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-xl relative overflow-hidden group animate-fade-in-up hover:border-amber-500/60 cursor-pointer"
              style={{ animationDelay: "200ms" }}
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-lg w-fit mb-4 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">App Development</h3>
              <p className="text-sm text-zinc-600">
                Creating intuitive, native-feeling mobile applications for iOS and Android platforms.
              </p>
            </motion.div>

            {/* Artificial Intelligence (AI) */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-xl relative overflow-hidden group animate-fade-in-up hover:border-amber-500/60 cursor-pointer"
              style={{ animationDelay: "300ms" }}
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-lg w-fit mb-4 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v12"/><path d="M6 12h12"/></svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Artificial Intelligence (AI)</h3>
              <p className="text-sm text-zinc-600">
                Integrating smart agents, LLMs, automation, and predictive learning into user platforms.
              </p>
            </motion.div>

            {/* Cybersecurity */}
            <motion.div 
              whileHover={{ 
                y: -6, 
                scale: 1.03,
                boxShadow: "0 12px 24px -10px rgba(212, 175, 55, 0.15), 0 4px 12px -5px rgba(0, 0, 0, 0.05)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-zinc-50 border border-zinc-200 p-6 rounded-xl relative overflow-hidden group animate-fade-in-up hover:border-amber-500/60 cursor-pointer"
              style={{ animationDelay: "400ms" }}
            >
              <div className="p-3 bg-amber-500/10 text-amber-600 rounded-lg w-fit mb-4 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Cybersecurity</h3>
              <p className="text-sm text-zinc-600">
                Securing data streams, setting up firewalls, and guaranteeing vulnerability-free apps.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
