"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

export default function ContactPage() {
  const { profile, addMessage } = useApp();
  
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msgText, setMsgText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !msgText) return;

    // Add to state
    addMessage(name, email, phone, msgText);
    
    // Clear & show success state
    setName("");
    setEmail("");
    setPhone("");
    setMsgText("");
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col flex-1 bg-white relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 text-zinc-900">
      
      {/* Background visual helpers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,175,55,0.06)_0%,transparent_80%)] pointer-events-none" />
      <div className="absolute top-[20%] left-0 right-0 h-px bg-zinc-100 pointer-events-none" />

      <div className="z-10 max-w-6xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/10 text-amber-800 border border-amber-500/20"
          >
            CONTACT US
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950"
          >
            Have a <span className="text-gradient">New Project</span>?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-600 text-sm sm:text-base leading-relaxed"
          >
            Please get in touch with us by filling out the form below. We will collaborate with you to build cutting-edge modern web applications and provide full end-to-end support.
          </motion.p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Details & Info cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Card 1: Email */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-5 bg-white border border-zinc-200/80 rounded-2xl flex items-start gap-4 transition-all duration-300 shadow-sm hover:border-amber-500/30"
            >
              <div className="p-3 bg-zinc-50 border border-zinc-100 text-zinc-700 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div className="text-left space-y-1">
                <div className="font-extrabold text-[10px] uppercase tracking-wider text-zinc-400">Official Email</div>
                <div className="font-bold text-sm text-zinc-900 break-all">{profile.email}</div>
                <div className="text-xs text-zinc-500">24/7 Priority Mail Support</div>
              </div>
            </motion.div>

            {/* Card 2: Phone */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-5 bg-white border border-zinc-200/80 rounded-2xl flex items-start gap-4 transition-all duration-300 shadow-sm hover:border-amber-500/30"
            >
              <div className="p-3 bg-zinc-50 border border-zinc-100 text-zinc-700 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="text-left space-y-1">
                <div className="font-extrabold text-[10px] uppercase tracking-wider text-zinc-400">Phone Number</div>
                <div className="font-bold text-sm text-zinc-900">{profile.phone}</div>
                <div className="text-xs text-emerald-600 flex items-center gap-1 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Call &amp; WhatsApp
                </div>
              </div>
            </motion.div>

            {/* Card 3: Address */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-5 bg-white border border-zinc-200/80 rounded-2xl flex items-start gap-4 transition-all duration-300 shadow-sm hover:border-amber-500/30"
            >
              <div className="p-3 bg-zinc-50 border border-zinc-100 text-zinc-700 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="text-left space-y-1">
                <div className="font-extrabold text-[10px] uppercase tracking-wider text-zinc-400">Official Location</div>
                <div className="font-bold text-sm text-zinc-900">{profile.location}</div>
                <div className="text-xs text-zinc-500">Physical &amp; Virtual Client Meetings</div>
              </div>
            </motion.div>

            {/* Card 4: Black Guarantee Card */}
            <div className="p-6 bg-[#0a0a0d] border border-zinc-800 rounded-2xl relative overflow-hidden text-white flex gap-4 items-start shadow-xl shadow-zinc-100">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08)_0%,transparent_60%)] pointer-events-none" />
              
              <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-lg mt-1 border border-amber-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>

              <div className="text-left space-y-2 relative z-10">
                <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase font-black">GUARANTEES</span>
                <h4 className="font-black text-sm text-white leading-snug">
                  Fast response rate, typically within 2 hours.
                </h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  We guarantee that all submitted messages are transmitted securely, keeping your data entirely confidential.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-xl shadow-zinc-100 text-left relative overflow-hidden">
            {/* Elegant orange bar decoration */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-amber-600" />
            
            <div className="text-left mb-6 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-amber-600" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span className="font-extrabold text-[10px] tracking-widest text-zinc-400 uppercase">CONTACT FORM</span>
            </div>

            {submitted && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex gap-3 items-center"
              >
                <span className="h-6 w-6 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs select-none">✓</span>
                <div>
                  <strong className="block font-bold">Thank you for your message!</strong>
                  <span className="text-xs text-emerald-600 block mt-0.5">Your message has been received and loaded directly to the dashboard.</span>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-500 uppercase">
                  Full Name <span className="text-amber-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example: Mohamud Ali"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 font-medium text-sm text-zinc-900 focus:outline-none focus:border-amber-500 bg-zinc-50"
                />
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-500 uppercase">
                    Email Address <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 font-medium text-sm text-zinc-900 focus:outline-none focus:border-amber-500 bg-zinc-50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-500 uppercase">
                    Phone Number <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+252 63..."
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 font-medium text-sm text-zinc-900 focus:outline-none focus:border-amber-500 bg-zinc-50"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-500 uppercase">
                  Message <span className="text-amber-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder="Describe your project requirements or the services you need..."
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 font-medium text-sm text-zinc-900 focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y"
                />
              </div>

              {/* Gold Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-amber-500 text-black font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 hover:bg-amber-600 transition-colors"
              >
                <span>Send Message</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </motion.button>
            </form>

            <div className="mt-6 pt-6 border-t border-zinc-100 flex items-center justify-center text-[10px] font-mono text-zinc-400 tracking-wider">
              <span>SECURE AES ENCRYPTED DATA TRANSMISSION</span>
            </div>
            
          </div>

        </div>

      </div>
    </div>
  );
}
