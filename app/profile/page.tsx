"use client";

import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

export default function ProfilePage() {
  const { profile } = useApp();

  return (
    <div className="flex flex-col flex-1 bg-white relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 text-zinc-900">
      {/* Background radial decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.06)_0%,transparent_50%)] pointer-events-none" />

      <div className="z-10 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Premium Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xl shadow-zinc-100 flex flex-col items-center p-6 relative"
          >
            {/* Top decorative amber border */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 to-amber-600" />
            
            {/* Profile Avatar Container representing the deep-blue aesthetic or custom user image */}
            <div 
              className="relative w-48 h-48 rounded-2xl overflow-hidden mb-6 shadow-inner mt-4 bg-gradient-to-br from-blue-700 to-blue-900 border border-blue-600 flex items-center justify-center"
            >
              {profile.image ? (
                <img 
                  src={profile.image} 
                  alt={profile.name} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay" />
                  
                  {/* Elegant SVG dandelion representing the exact visual art in the user's uploaded image (image_1af87b.png style dandelion) */}
                  <svg className="w-40 h-40 text-blue-200/80 absolute select-none opacity-90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Dandelion Center */}
                    <circle cx="50" cy="50" r="4" fill="currentColor" />
                    {/* STEM */}
                    <path d="M50 50 L53 95" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
                    {/* Spikes representing the seeds radiating */}
                    <path d="M50 50 L50 20 M50 50 L50 80 M50 50 L20 50 M50 50 L80 50" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                    <path d="M50 50 L28 28 M50 50 L72 72 M50 50 L28 72 M50 50 L72 28" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                    
                    {/* Tiny seedlings on tips of spikes */}
                    <circle cx="50" cy="20" r="1.5" fill="currentColor" />
                    <circle cx="50" cy="80" r="1.5" fill="currentColor" />
                    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
                    <circle cx="80" cy="50" r="1.5" fill="currentColor" />
                    <circle cx="28" cy="28" r="1.5" fill="currentColor" />
                    <circle cx="72" cy="72" r="1.5" fill="currentColor" />
                    <circle cx="28" cy="72" r="1.5" fill="currentColor" />
                    <circle cx="72" cy="28" r="1.5" fill="currentColor" />

                    {/* Additional branching seeds to build rich dandelion look */}
                    <path d="M50 50 L40 10 M50 50 L60 10 M50 50 L90 40 M50 50 L90 60 M50 50 L60 90 M50 50 L40 90 M50 50 L10 60 M50 50 L10 40" stroke="currentColor" strokeWidth="0.7" opacity="0.7"/>
                    <circle cx="40" cy="10" r="1" fill="currentColor" />
                    <circle cx="60" cy="10" r="1" fill="currentColor" />
                    <circle cx="90" cy="40" r="1" fill="currentColor" />
                    <circle cx="90" cy="60" r="1" fill="currentColor" />
                    <circle cx="60" cy="90" r="1" fill="currentColor" />
                    <circle cx="40" cy="90" r="1" fill="currentColor" />
                    <circle cx="10" cy="60" r="1" fill="currentColor" />
                    <circle cx="10" cy="40" r="1" fill="currentColor" />
                  </svg>
                  <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
                </>
              )}
            </div>

            {/* User Bio Details */}
            <div className="text-center space-y-2">
              <h1 className="text-xl font-black text-zinc-900 tracking-tight">
                {profile.name}
              </h1>
              <p className="text-sm text-amber-600 font-bold tracking-wide uppercase">
                {profile.role}
              </p>
              
              {/* Location Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                {profile.location}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Information Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-8 space-y-8 text-left"
          >
            {/* Top Label Badge */}
            <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-800 border border-amber-500/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg">
              ABOUT MY PROFILE
            </span>

            {/* Custom Header with Gold Accent */}
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight leading-tight">
              Discover my <span className="text-gradient">Education &amp; Experience</span>
            </h2>

            {/* Description Text */}
            <p className="text-zinc-600 leading-relaxed text-base sm:text-lg">
              Welcome to my professional profile page. My name is <strong className="font-bold text-zinc-900">{profile.name}</strong>. {profile.bio}
            </p>

            {/* Timeline Blocks */}
            <div className="space-y-6 pt-2">
              
              {/* Box 1: Aqoonta & Waxbarashada */}
              <div className="p-6 bg-zinc-50 border border-zinc-200/80 rounded-2xl flex gap-4 items-start hover:border-amber-500/30 transition-all duration-300">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-black text-zinc-900 text-lg leading-tight">Education &amp; Academic Background</h4>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    I am a dedicated university student committed to lifelong learning, constantly applying technical concepts to real-world scenarios to deliver impactful results.
                  </p>
                </div>
              </div>

              {/* Box 2: Hadafka & Hiigsiga */}
              <div className="p-6 bg-zinc-50 border border-zinc-200/80 rounded-2xl flex gap-4 items-start hover:border-amber-500/30 transition-all duration-300">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-black text-zinc-900 text-lg leading-tight">Mission &amp; Vision</h4>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    To lead the design of secure data systems, build premium web architectures, and foster innovative ideas that empower local and global enterprises.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
