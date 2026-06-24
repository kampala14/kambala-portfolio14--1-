"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useApp, SkillItem, CertItem, CustomerMessage } from "../context/AppContext";

export default function DashboardPage() {
  const {
    profile,
    skills,
    certs,
    messages,
    updateProfile,
    addSkill,
    deleteSkill,
    addCert,
    updateCert,
    deleteCert,
    toggleMessageRead,
    replyToMessage,
    deleteMessage,
  } = useApp();

  // Authentication check state
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Message reply local state
  const [replyingMessageId, setReplyingMessageId] = useState<string | null>(null);
  const [replyTextInput, setReplyTextInput] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("kambala_logged_in");
    if (isLoggedIn !== "true") {
      window.location.href = "/login";
    } else {
      setTimeout(() => {
        setCheckingAuth(false);
      }, 0);
    }
  }, []);

  // Sidebar navigation tabs
  // "home", "skills", "certs", "messages", "profile"
  const [activeTab, setActiveTab] = useState<"home" | "skills" | "certs" | "messages" | "profile">("home");

  // Form toggles / expandable panels inside "home" tab Quick Admin
  const [expandedAction, setExpandedAction] = useState<"none" | "skill" | "cert" | "branding">("none");

  // Form Fields
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Technical");
  const [newSkillLevel, setNewSkillLevel] = useState(90);
  const [newSkillDesc, setNewSkillDesc] = useState("");

  const [newCertTitle, setNewCertTitle] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertId, setNewCertId] = useState("");
  const [newCertDate, setNewCertDate] = useState("");
  const [newCertImage, setNewCertImage] = useState("");
  const [newCertPreview, setNewCertPreview] = useState("");

  // Edit Certificate local form states
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [editCertTitle, setEditCertTitle] = useState("");
  const [editCertIssuer, setEditCertIssuer] = useState("");
  const [editCertIdVal, setEditCertIdVal] = useState("");
  const [editCertDate, setEditCertDate] = useState("");
  const [editCertImage, setEditCertImage] = useState("");
  const [editCertPreview, setEditCertPreview] = useState("");

  const [editName, setEditName] = useState(profile.name);
  const [editRole, setEditRole] = useState(profile.role);
  const [editLocation, setEditLocation] = useState(profile.location);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editProfileImage, setEditProfileImage] = useState(profile.image || "");
  const [editProfilePreview, setEditProfilePreview] = useState(profile.image || "");
  const profileFileInputRef = useRef<HTMLInputElement>(null);

  // Unread messages count
  const newMessagesCount = messages.filter((m) => m.isNew).length;

  // File Upload Helper
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (file) {
      // 1. Create Object URL for prototyping preview as requested
      const objUrl = URL.createObjectURL(file);
      if (isEdit) {
        setEditCertPreview(objUrl);
      } else {
        setNewCertPreview(objUrl);
      }

      // 2. Read as Base64 so it persists on reload via localStorage
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (isEdit) {
          setEditCertImage(base64String);
        } else {
          setNewCertImage(base64String);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objUrl = URL.createObjectURL(file);
      setEditProfilePreview(objUrl);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setEditProfileImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handlers
  const handleAddSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName || !newSkillDesc) return;
    addSkill(newSkillName, newSkillCategory, Number(newSkillLevel), newSkillDesc);
    setNewSkillName("");
    setNewSkillDesc("");
    setExpandedAction("none");
  };

  const handleAddCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle || !newCertIssuer) return;
    const generatedId = `KB-CERT-${Math.floor(100000 + Math.random() * 900000)}`;
    const imgToSave = newCertImage || "";
    addCert(newCertTitle, newCertIssuer, generatedId, newCertDate || "Jun 2026", imgToSave);
    setNewCertTitle("");
    setNewCertIssuer("");
    setNewCertId("");
    setNewCertDate("");
    setNewCertImage("");
    setNewCertPreview("");
    setExpandedAction("none");
  };

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      role: editRole,
      location: editLocation,
      email: editEmail,
      phone: editPhone,
      image: editProfileImage,
    });
    setExpandedAction("none");
  };

  if (checkingAuth) {
    return (
      <div className="flex flex-col flex-grow min-h-[calc(100vh-4rem)] bg-white items-center justify-center p-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="h-10 w-10 bg-amber-500 rounded-xl flex items-center justify-center font-black text-black text-base animate-pulse">
            KB
          </div>
          <p className="text-xs font-bold text-zinc-500 tracking-wider uppercase font-mono animate-pulse">Verifying credentials...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row flex-grow min-h-[calc(100vh-4rem)] bg-zinc-50 font-sans text-zinc-950">
      
      {/* 1. Left Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#0a0a0d] text-zinc-400 p-5 flex flex-col justify-between border-r border-zinc-900 md:min-h-full">
        <div className="space-y-8">
          
          {/* Brand/User header block */}
          <div className="flex items-center gap-3 pb-6 border-b border-zinc-900">
            <div className="h-10 w-10 bg-amber-500 rounded-xl flex items-center justify-center font-extrabold text-black text-lg select-none">
              KB
            </div>
            <div className="text-left">
              <h2 className="font-black text-sm text-white tracking-wide uppercase">Kambala Admin</h2>
              <span className="text-[10px] text-amber-500 font-mono tracking-widest block uppercase">MANAGEMENT PORT</span>
            </div>
          </div>

          {/* Nav Categories */}
          <div className="space-y-6">
            
            {/* Category 1: Basic */}
            <div className="space-y-2">
              <span className="block text-[10px] font-mono font-bold tracking-widest text-zinc-600 uppercase text-left pl-3">
                CORE
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => { setActiveTab("home"); setExpandedAction("none"); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === "home"
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10"
                      : "hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="10" rx="1"/><rect width="7" height="5" x="3" y="14" rx="1"/></svg>
                    <span>Dashboard Home</span>
                  </div>
                  {activeTab === "home" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("skills")}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === "skills"
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10"
                      : "hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                    <span>Manage Skills</span>
                  </div>
                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    activeTab === "skills" ? "bg-black/10 text-black" : "bg-zinc-800 text-zinc-300"
                  }`}>
                    {skills.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab("certs")}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === "certs"
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10"
                      : "hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a5 5 0 0 0-5 5v7c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V7a5 5 0 0 0-5-5z"/></svg>
                    <span>Manage Certs</span>
                  </div>
                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    activeTab === "certs" ? "bg-black/10 text-black" : "bg-zinc-800 text-zinc-300"
                  }`}>
                    {certs.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === "profile"
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10"
                      : "hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/></svg>
                    <span>Manage Profile</span>
                  </div>
                  {activeTab === "profile" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
                  )}
                </button>
              </nav>
            </div>

            {/* Category 2: Communications */}
            <div className="space-y-2">
              <span className="block text-[10px] font-mono font-bold tracking-widest text-zinc-600 uppercase text-left pl-3">
                COMMUNICATIONS
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("messages")}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === "messages"
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/10"
                      : "hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <span>Inbox Messages</span>
                  </div>
                  {newMessagesCount > 0 && (
                    <span className="h-5 w-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                      {newMessagesCount}
                    </span>
                  )}
                </button>
              </nav>
            </div>

          </div>
        </div>

        {/* Outer footer settings of sidebar */}
        <div className="pt-6 border-t border-zinc-900 space-y-3">
          <div className="p-3 bg-zinc-900/40 rounded-xl text-left border border-zinc-800/60">
            <span className="block text-[8px] font-mono font-bold text-zinc-500 tracking-wider uppercase">SECURITY STATUS</span>
            <span className="font-extrabold text-[11px] text-emerald-500 flex items-center gap-1.5 mt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Admin Authorized
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-white pl-1.5 group transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:-translate-x-0.5 transition-transform"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Back to Portfolio</span>
            </Link>

            <button
              onClick={() => {
                localStorage.removeItem("kambala_logged_in");
                window.location.href = "/";
              }}
              className="flex items-center gap-2 text-xs font-bold text-red-500/80 hover:text-red-400 pl-1.5 group transition-colors cursor-pointer w-full text-left bg-transparent border-0 outline-none p-0 mt-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-0.5 transition-transform"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Right Pane: Main Dashboard Contents */}
      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto">
        
        {/* Workspace Header Panel */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-200">
          <div className="text-left space-y-1">
            <span className="text-[10px] font-mono font-bold text-amber-600 uppercase tracking-widest block">
              ADMIN MANAGEMENT SUITE
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
              {activeTab === "home" && "Overview Dashboard"}
              {activeTab === "skills" && "Skill Management"}
              {activeTab === "certs" && "Certificate Management"}
              {activeTab === "messages" && "Customer Messages Inbox"}
              {activeTab === "profile" && "Profile Management"}
            </h1>
          </div>

          {/* Time & status indicator blocks */}
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 bg-white border border-zinc-200 rounded-xl text-xs font-extrabold text-zinc-600 flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
              Jun 2026
            </span>
            <span className="px-2.5 py-1.5 bg-amber-500/15 border border-amber-500/25 text-amber-800 text-[10px] font-black uppercase tracking-wider rounded-xl">
              Live Status
            </span>
          </div>
        </div>

        {/* TAB WORKSPACE */}
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              
              {/* Row of 3 Stats Panels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Panel 1: Skills */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-left flex flex-col justify-between shadow-sm relative overflow-hidden group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-zinc-400">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider">Total Skills Displayed</span>
                      <div className="p-2.5 bg-amber-500/10 text-amber-600 rounded-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-zinc-950 flex items-baseline gap-1.5 leading-none">
                        {skills.length}
                        <span className="text-xs text-zinc-500 font-normal">skills</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("skills")}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 mt-6 text-left w-fit cursor-pointer"
                  >
                    Manage Now &rarr;
                  </button>
                </div>

                {/* Panel 2: Certificates */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-left flex flex-col justify-between shadow-sm relative overflow-hidden group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-zinc-400">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider">Total Certificates</span>
                      <div className="p-2.5 bg-amber-500/10 text-amber-600 rounded-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a5 5 0 0 0-5 5v7c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V7a5 5 0 0 0-5-5z"/></svg>
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-zinc-950 flex items-baseline gap-1.5 leading-none">
                        {certs.length}
                        <span className="text-xs text-zinc-500 font-normal">courses</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("certs")}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 mt-6 text-left w-fit cursor-pointer"
                  >
                    Manage These &rarr;
                  </button>
                </div>

                {/* Panel 3: Messages */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-left flex flex-col justify-between shadow-sm relative overflow-hidden group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-zinc-400">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider font-sans">Customer Messages</span>
                      <div className="p-2.5 bg-red-500/10 text-red-500 rounded-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-zinc-950 flex items-baseline gap-3 leading-none">
                        {messages.length}
                        <span className="text-xs text-zinc-500 font-normal mr-2">total</span>
                        {newMessagesCount > 0 && (
                          <span className="px-2.5 py-1 rounded bg-red-500 text-white font-extrabold text-[10px] leading-tight uppercase tracking-wider">
                            {newMessagesCount} new
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("messages")}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 mt-6 text-left w-fit cursor-pointer"
                  >
                    View Messages &rarr;
                  </button>
                </div>

              </div>

              {/* 2-Column Action & Message Hub */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Column Left: Quick Admin Forms list */}
                <div className="lg:col-span-5 space-y-4">
                  
                  <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm text-left">
                    <div className="space-y-1 mb-6">
                      <h3 className="font-black text-base text-zinc-900">Quick Actions</h3>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        Here you can quickly configure details of your skills, credentials or customize branding.
                      </p>
                    </div>

                    <div className="space-y-3">
                      
                      {/* Accordion Action 1: Add Skill */}
                      <div className="border border-zinc-200/80 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedAction(expandedAction === "skill" ? "none" : "skill")}
                          className="w-full flex items-center justify-between p-4 bg-zinc-50 hover:bg-zinc-100/60 font-bold text-xs text-zinc-700 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-amber-600 font-extrabold text-base">+</span>
                            <span>Add New Skill</span>
                          </div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transform transition-transform ${expandedAction === "skill" ? "rotate-90" : ""}`}><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                        {expandedAction === "skill" && (
                          <motion.form 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            onSubmit={handleAddSkillSubmit}
                            className="p-4 bg-white border-t border-zinc-200 space-y-3 text-left"
                          >
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Skill Name</label>
                              <input 
                                type="text"
                                required
                                value={newSkillName}
                                onChange={(e) => setNewSkillName(e.target.value)}
                                placeholder="Example: Next.js & App Router"
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase block">Category</label>
                                <select 
                                  value={newSkillCategory}
                                  onChange={(e) => setNewSkillCategory(e.target.value)}
                                  className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                                >
                                  <option value="Technical">Technical</option>
                                  <option value="Specialized">Specialized</option>
                                  <option value="Design">Design</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase block">Level % (Progress)</label>
                                <input 
                                  type="number"
                                  min="10"
                                  max="100"
                                  value={newSkillLevel}
                                  onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                                  className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Brief Description</label>
                              <textarea 
                                rows={2}
                                required
                                value={newSkillDesc}
                                onChange={(e) => setNewSkillDesc(e.target.value)}
                                placeholder="Describe your experience with this skill..."
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50 resize-none"
                              />
                            </div>
                            <button 
                              type="submit"
                              className="w-full py-2 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs text-black rounded-lg cursor-pointer transition-colors"
                            >
                              Add Skill
                            </button>
                          </motion.form>
                        )}
                      </div>

                      {/* Accordion Action 2: Add Certificate */}
                      <div className="border border-zinc-200/80 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedAction(expandedAction === "cert" ? "none" : "cert")}
                          className="w-full flex items-center justify-between p-4 bg-zinc-50 hover:bg-zinc-100/60 font-bold text-xs text-zinc-700 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-amber-600 font-extrabold text-base">+</span>
                            <span>Add New Certificate</span>
                          </div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transform transition-transform ${expandedAction === "cert" ? "rotate-90" : ""}`}><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                        {expandedAction === "cert" && (
                          <motion.form 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            onSubmit={handleAddCertSubmit}
                            className="p-4 bg-white border-t border-zinc-200 space-y-3 text-left"
                          >
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Certificate Title</label>
                              <input 
                                type="text"
                                required
                                value={newCertTitle}
                                onChange={(e) => setNewCertTitle(e.target.value)}
                                placeholder="Google Certified Architect..."
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Certificate Image (Upload File)</label>
                              <div className="flex items-center gap-3">
                                {newCertPreview ? (
                                  <div className="relative h-12 w-16 border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 flex items-center justify-center shrink-0">
                                    <img src={newCertPreview} alt="Preview" className="h-full w-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setNewCertPreview("");
                                        setNewCertImage("");
                                      }}
                                      className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-white text-[9px] font-bold"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ) : (
                                  <div className="h-12 w-16 border border-dashed border-zinc-200 rounded-lg flex items-center justify-center bg-zinc-50 text-zinc-400 shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                                  </div>
                                )}
                                <div className="flex-1">
                                  <input 
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, false)}
                                    className="hidden"
                                    id="new-cert-image-file"
                                  />
                                  <label 
                                    htmlFor="new-cert-image-file"
                                    className="inline-flex items-center justify-center px-3 py-1.5 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-700 bg-white hover:bg-zinc-50 cursor-pointer shadow-sm transition-colors"
                                  >
                                    Choose Image...
                                  </label>
                                  <p className="text-[9px] text-zinc-400 mt-0.5">PNG, JPG, WEBP or GIF</p>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Issuer / Organization</label>
                              <input 
                                type="text"
                                required
                                value={newCertIssuer}
                                onChange={(e) => setNewCertIssuer(e.target.value)}
                                placeholder="Example: Google Cloud Showcase"
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>
                             <div className="space-y-1">
                               <label className="text-[10px] font-bold text-zinc-500 uppercase block">Date Issued</label>
                               <input 
                                 type="text"
                                 placeholder="February 2026"
                                 value={newCertDate}
                                 onChange={(e) => setNewCertDate(e.target.value)}
                                 className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                               />
                             </div>
                            <button 
                              type="submit"
                              className="w-full py-2 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs text-black rounded-lg cursor-pointer transition-colors"
                            >
                              Add Certificate
                            </button>
                          </motion.form>
                        )}
                      </div>

                      {/* Accordion Action 3: Edit Branding */}
                      <div className="border border-zinc-200/80 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedAction(expandedAction === "branding" ? "none" : "branding")}
                          className="w-full flex items-center justify-between p-4 bg-zinc-50 hover:bg-zinc-100/60 font-bold text-xs text-zinc-700 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <svg className="text-amber-600" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                            <span>Branding &amp; Logo Details</span>
                          </div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transform transition-transform ${expandedAction === "branding" ? "rotate-90" : ""}`}><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                        {expandedAction === "branding" && (
                          <motion.form 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            onSubmit={handleSaveBranding}
                            className="p-4 bg-white border-t border-zinc-200 space-y-3 text-left"
                          >
                            {/* Profile Image Field */}
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Profile Picture</label>
                              <div className="flex items-center gap-4 bg-zinc-50 p-3 rounded-xl border border-zinc-200">
                                <div className="relative h-16 w-16 rounded-xl overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900 border border-blue-600 flex items-center justify-center shrink-0">
                                  {editProfilePreview ? (
                                    <img src={editProfilePreview} alt="Preview" className="h-full w-full object-cover" />
                                  ) : (
                                    <svg className="w-10 h-10 text-blue-200/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <circle cx="50" cy="50" r="4" fill="currentColor" />
                                      <path d="M50 50 L53 95" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
                                      <path d="M50 50 L50 20 M50 50 L50 80 M50 50 L20 50 M50 50 L80 50" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                                      <path d="M50 50 L28 28 M50 50 L72 72 M50 50 L28 72 M50 50 L72 28" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                                    </svg>
                                  )}
                                </div>
                                <div className="space-y-1 flex-1">
                                  <input 
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfileImageFileChange}
                                    className="hidden"
                                    id="profile-upload-dash"
                                  />
                                  <label 
                                    htmlFor="profile-upload-dash"
                                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-[10px] rounded-lg cursor-pointer transition-colors inline-flex items-center gap-1 shadow-sm"
                                  >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                                    Select Image
                                  </label>
                                  <p className="text-[9px] text-zinc-400 font-medium">PNG, JPG or WEBP formats allowed</p>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Developer Name</label>
                              <input 
                                type="text"
                                required
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Professional Role</label>
                              <input 
                                type="text"
                                required
                                value={editRole}
                                onChange={(e) => setEditRole(e.target.value)}
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-zinc-500 uppercase block">Location</label>
                              <input 
                                type="text"
                                required
                                value={editLocation}
                                onChange={(e) => setEditLocation(e.target.value)}
                                className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase block">Email</label>
                                <input 
                                  type="email"
                                  required
                                  value={editEmail}
                                  onChange={(e) => setEditEmail(e.target.value)}
                                  className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase block">Phone</label>
                                <input 
                                  type="text"
                                  required
                                  value={editPhone}
                                  onChange={(e) => setEditPhone(e.target.value)}
                                  className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-zinc-50"
                                />
                              </div>
                            </div>
                            <button 
                              type="submit"
                              className="w-full py-2 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs text-black rounded-lg cursor-pointer transition-colors"
                            >
                              Update Profile settings
                            </button>
                          </motion.form>
                        )}
                      </div>

                    </div>

                    <div className="mt-8 pt-4 border-t border-zinc-150 flex items-center justify-between text-[9px] font-mono font-bold text-zinc-400 tracking-wider">
                      <span>KAMBALA PORTFOLIO SYSTEM</span>
                      <span>VERSION 1.12</span>
                    </div>
                  </div>

                </div>

                {/* Column Right: Message feeds */}
                <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm text-left">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-black text-base text-zinc-900">Recent Inbox Messages</h3>
                    <button 
                      onClick={() => setActiveTab("messages")}
                      className="text-xs font-bold text-amber-600 hover:text-amber-700 cursor-pointer"
                    >
                      View All
                    </button>
                  </div>

                  {messages.length === 0 ? (
                    <div className="py-12 text-center text-zinc-400 text-sm">
                      No new messages in your inbox.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.slice(0, 3).map((msg) => (
                        <div 
                          key={msg.id} 
                          className={`p-4 rounded-xl border border-zinc-100 flex items-start justify-between gap-4 transition-all hover:bg-zinc-50/50 ${
                            msg.isNew ? "bg-amber-500/[0.02] border-l-4 border-l-amber-500" : "bg-white"
                          }`}
                        >
                          <div className="space-y-1.5 flex-1 text-left">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-extrabold text-sm text-zinc-900 leading-tight">
                                {msg.name}
                              </h4>
                              {msg.isNew && (
                                <span className="px-1.5 py-0.5 rounded text-[8px] bg-amber-500/10 text-amber-700 border border-amber-500/10 font-bold uppercase tracking-wider">
                                  NEW
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-500 leading-relaxed max-w-lg line-clamp-2">
                              {msg.message}
                            </p>
                            <span className="block text-[9px] font-mono text-zinc-400">
                              {msg.date}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleMessageRead(msg.id)}
                              title={msg.isNew ? "Mark as Read" : "Mark as Unread"}
                              className={`p-1.5 rounded-lg border transition-all ${
                                msg.isNew 
                                  ? "bg-amber-500/10 border-amber-500/20 text-amber-600 hover:bg-amber-500 hover:text-black hover:border-transparent" 
                                  : "bg-zinc-50 border-zinc-100 text-zinc-400 hover:bg-zinc-100"
                              }`}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
              
            </motion.div>
          )}

          {/* TAB: MANAGE SKILLS */}
          {activeTab === "skills" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6 text-left"
            >
              <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-zinc-100">
                <div className="space-y-1">
                  <h3 className="font-black text-lg text-zinc-900">Your Technical Skills</h3>
                  <p className="text-xs text-zinc-500">All technical &amp; specialized skills built can be configured in one unified workspace.</p>
                </div>
                <button 
                  onClick={() => { setActiveTab("home"); setExpandedAction("skill"); }}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-black rounded-xl cursor-pointer"
                >
                  + Add New Skill
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.id} className="p-4 rounded-xl border border-zinc-200/80 bg-zinc-50 flex items-center justify-between gap-4">
                    <div className="text-left space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-zinc-900">{skill.name}</span>
                        <span className="px-2 py-0.5 rounded text-[9px] bg-zinc-200 text-zinc-600 font-bold uppercase">{skill.category}</span>
                      </div>
                      <div className="text-xs text-zinc-500 font-medium">Progress Level: {skill.level}%</div>
                    </div>
                    <button
                      onClick={() => deleteSkill(skill.id)}
                      className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white hover:border-transparent transition-colors"
                      title="Delete Skill"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB: MANAGE CERTS */}
          {activeTab === "certs" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6 text-left"
            >
              <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-zinc-100">
                <div className="space-y-1">
                  <h3 className="font-black text-lg text-zinc-900">Certificate Management</h3>
                  <p className="text-xs text-zinc-500">Add, configure, or review official academic &amp; industrial credentials.</p>
                </div>
                <button 
                  onClick={() => { setActiveTab("home"); setExpandedAction("cert"); }}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-black rounded-xl cursor-pointer"
                >
                  + Add New Certificate
                </button>
              </div>

              {/* Grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {certs.map((cert) => (
                  <div key={cert.id} className="border border-zinc-200 bg-white rounded-2xl flex flex-col justify-between text-left relative overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 min-h-[400px]">
                    {editingCertId === cert.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!editCertTitle || !editCertIssuer) return;
                          updateCert(cert.id, {
                            title: editCertTitle,
                            issuer: editCertIssuer,
                            credentialId: cert.credentialId,
                            date: editCertDate || "Jun 2026",
                            image: editCertImage,
                          });
                          setEditingCertId(null);
                          setEditCertImage("");
                          setEditCertPreview("");
                        }}
                        className="space-y-3 text-left w-full h-full flex flex-col justify-between p-5"
                      >
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-black text-amber-600 block uppercase tracking-wider">Modify Certificate Details</span>
                          
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-zinc-500 uppercase block">Certificate Title</label>
                            <input
                              type="text"
                              required
                              value={editCertTitle}
                              onChange={(e) => setEditCertTitle(e.target.value)}
                              className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-zinc-500 uppercase block">Issuer / Organization</label>
                            <input
                              type="text"
                              required
                              value={editCertIssuer}
                              onChange={(e) => setEditCertIssuer(e.target.value)}
                              className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-zinc-500 uppercase block font-sans">Certificate Image (Upload File)</label>
                            <div className="flex items-center gap-2">
                              {editCertPreview ? (
                                <div className="relative h-10 w-14 border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 flex items-center justify-center shrink-0">
                                  <img src={editCertPreview} alt="Preview" className="h-full w-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditCertPreview("");
                                      setEditCertImage("");
                                    }}
                                    className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-white text-[8px] font-bold"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ) : (
                                <div className="h-10 w-14 border border-dashed border-zinc-200 rounded-lg flex items-center justify-center bg-zinc-50 text-zinc-400 shrink-0">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                                </div>
                              )}
                              <div className="flex-1">
                                <input 
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleFileChange(e, true)}
                                  className="hidden"
                                  id={`edit-cert-image-${cert.id}`}
                                />
                                <label 
                                  htmlFor={`edit-cert-image-${cert.id}`}
                                  className="inline-flex items-center justify-center px-2 py-1 border border-zinc-200 rounded-lg text-[10px] font-bold text-zinc-700 bg-white hover:bg-zinc-50 cursor-pointer shadow-sm transition-colors"
                                >
                                  Change Image...
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-zinc-500 uppercase block">Date Issued</label>
                            <input
                              type="text"
                              value={editCertDate}
                              onChange={(e) => setEditCertDate(e.target.value)}
                              className="w-full border border-zinc-200 rounded-lg p-2 text-xs focus:border-amber-500 outline-none bg-white"
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 pt-3 border-t border-zinc-205 mt-2">
                          <button
                            type="submit"
                            className="flex-grow py-2 bg-emerald-500 hover:bg-emerald-600 font-extrabold text-[11px] text-white rounded-lg cursor-pointer transition-colors text-center"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingCertId(null)}
                            className="flex-grow py-2 bg-zinc-200 hover:bg-zinc-300 font-extrabold text-[11px] text-zinc-700 rounded-lg cursor-pointer transition-colors text-center"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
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

                          {/* Overlay Action Buttons */}
                          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity z-10">
                            <button
                              onClick={() => {
                                setEditingCertId(cert.id);
                                setEditCertTitle(cert.title);
                                setEditCertIssuer(cert.issuer);
                                setEditCertIdVal(cert.credentialId);
                                setEditCertDate(cert.date);
                                setEditCertImage(cert.image || "");
                                setEditCertPreview(cert.image || "");
                              }}
                              className="p-2 rounded-xl border border-zinc-200/50 bg-white/95 text-zinc-700 hover:bg-amber-500 hover:text-black hover:border-transparent transition-all shadow-sm cursor-pointer"
                              title="Edit"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                            </button>
                            <button
                              onClick={() => deleteCert(cert.id)}
                              className="p-2 rounded-xl border border-zinc-200/50 bg-white/95 text-red-600 hover:bg-red-500 hover:text-white hover:border-transparent transition-all shadow-sm cursor-pointer"
                              title="Delete"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>
                            </button>
                          </div>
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

                          <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400 font-mono font-bold uppercase tracking-wider">
                            <span>{cert.date}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB: MESSAGES SUMMARY VIEW */}
          {activeTab === "messages" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6 text-left"
            >
              <div className="pb-4 border-b border-zinc-100 flex justify-between items-center flex-wrap gap-2">
                <div className="space-y-1">
                  <h3 className="font-black text-lg text-zinc-900">Inbox Message Board</h3>
                  <p className="text-xs text-zinc-500">List of direct inquiries received via the Contact form.</p>
                </div>
                <span className="text-[10px] font-mono bg-zinc-100 border border-zinc-200 text-zinc-600 px-3 py-1.5 rounded-xl font-bold">
                  Total: {messages.length} messages
                </span>
              </div>

              {messages.length === 0 ? (
                <div className="py-20 text-center text-zinc-400">
                  <svg className="mx-auto h-12 w-12 text-zinc-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                  </svg>
                  <p className="font-bold text-sm">Inbox Empty</p>
                  <p className="text-xs mt-1">Try writing an inquiry on the Contact page!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div 
                       key={msg.id} 
                       className={`p-5 rounded-2xl border flex flex-col gap-4 transition-all ${
                         msg.isNew ? "bg-amber-500/[0.03] border-amber-300" : "bg-zinc-50/50 border-zinc-200"
                       }`}
                    >
                      {/* Top Row: Details & Message + Action Buttons */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="space-y-2 flex-1 text-left">
                          <div className="flex items-center gap-3 flex-wrap">
                            <h4 className="font-extrabold text-sm text-zinc-950">{msg.name}</h4>
                            <span className="text-[10px] font-mono text-zinc-500 bg-zinc-200/60 px-2 py-0.5 rounded">{msg.email}</span>
                            <span className="text-[10px] font-mono text-zinc-500 bg-zinc-200/60 px-2 py-0.5 rounded">{msg.phone}</span>
                            {msg.isNew && <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-500 text-white uppercase tracking-wider animate-pulse">NEW</span>}
                            {msg.replyText && <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-600 text-white uppercase tracking-wider">Replied</span>}
                          </div>
                          <p className="text-xs text-zinc-600 leading-relaxed max-w-2xl">{msg.message}</p>
                          <span className="block text-[9px] font-mono text-zinc-400">{msg.date}</span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                          {/* Reply Button */}
                          <button
                            onClick={() => {
                              if (replyingMessageId === msg.id) {
                                setReplyingMessageId(null);
                                setReplyTextInput("");
                              } else {
                                setReplyingMessageId(msg.id);
                                setReplyTextInput(msg.replyText || "");
                              }
                            }}
                            className={`p-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                              replyingMessageId === msg.id 
                                ? "bg-amber-100 border-amber-300 text-amber-700 font-extrabold" 
                                : "bg-amber-500 hover:bg-amber-600 border-amber-400 text-black hover:shadow-sm"
                            }`}
                            title="Reply to message"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>
                            <span>{msg.replyText ? "Edit Reply" : "Reply"}</span>
                          </button>

                          <button
                            onClick={() => toggleMessageRead(msg.id)}
                            className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                              msg.isNew 
                                ? "bg-zinc-800 text-white border-transparent hover:bg-zinc-950" 
                                : "bg-white border-zinc-200 text-zinc-500 hover:bg-zinc-100"
                            }`}
                            title="Mark Read/Unread"
                          >
                            Mark {msg.isNew ? "Read" : "Unread"}
                          </button>
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="p-2 bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white rounded-xl transition-all cursor-pointer"
                            title="Delete message permanently"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>
                          </button>
                        </div>
                      </div>

                      {/* Display Existing Reply if exists & not currently editing */}
                      {msg.replyText && replyingMessageId !== msg.id && (
                        <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-left space-y-2 relative overflow-hidden">
                          <div className="absolute top-0 left-0 bottom-0 w-1 bg-emerald-500" />
                          <div className="flex items-center gap-2 text-emerald-800">
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg>
                            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Your Saved Reply</span>
                          </div>
                          <p className="text-xs text-zinc-700 italic pl-1">&ldquo;{msg.replyText}&rdquo;</p>
                        </div>
                      )}

                      {/* Reply Form (Inline textarea) when clicked */}
                      {replyingMessageId === msg.id && (
                        <div className="bg-zinc-100/70 border border-zinc-200 rounded-xl p-4 text-left space-y-3">
                          <div className="flex justify-between items-center">
                            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-sans">
                              {msg.replyText ? "Update your reply" : "Reply to this message"}
                            </label>
                            <button 
                              onClick={() => {
                                setReplyingMessageId(null);
                                setReplyTextInput("");
                              }}
                              className="text-zinc-400 hover:text-zinc-600 text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                          <textarea
                            value={replyTextInput}
                            onChange={(e) => setReplyTextInput(e.target.value)}
                            placeholder="Type your response here..."
                            rows={3}
                            className="w-full border border-zinc-200 rounded-lg p-2.5 text-xs focus:border-amber-500 outline-none bg-white font-sans text-zinc-800 leading-relaxed shadow-sm resize-none"
                          />
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-zinc-400 font-mono">
                              Recipient: <strong className="text-zinc-600">{msg.phone && msg.phone.trim() !== "" ? `${msg.phone} (WhatsApp)` : `${msg.email} (Email)`}</strong>
                            </span>
                            <button
                              onClick={() => {
                                if (!replyTextInput.trim()) return;
                                
                                // 1. Update status locally to REPLIED
                                replyToMessage(msg.id, replyTextInput);
                                
                                // 2. Perform external action (WhatsApp or Mailto)
                                if (msg.phone && msg.phone.trim() !== "") {
                                  const phoneClean = msg.phone.replace(/[^0-9]/g, "");
                                  window.open(`https://wa.me/${phoneClean}?text=${encodeURIComponent(replyTextInput)}`, '_blank');
                                } else {
                                  window.open(`mailto:${msg.email}?subject=${encodeURIComponent("Response from Kambala Portfolio")}&body=${encodeURIComponent(replyTextInput)}`, '_blank');
                                }
                                
                                // 3. Reset reply forms
                                setReplyingMessageId(null);
                                setReplyTextInput("");
                              }}
                              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                            >
                              {msg.phone && msg.phone.trim() !== "" ? (
                                <>
                                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                  <span>Send Reply (WhatsApp)</span>
                                </>
                              ) : (
                                <>
                                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                                  <span>Send Reply (Email)</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB: MANAGE PROFILE */}
          {activeTab === "profile" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
            >
              {/* Left Column: Premium Preview Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm p-6 relative flex flex-col items-center">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 to-amber-600" />
                  
                  {/* Avatar upload wrapper with hover interaction */}
                  <div 
                    onClick={() => profileFileInputRef.current?.click()}
                    className="relative w-44 h-44 rounded-2xl overflow-hidden mb-6 shadow-inner mt-4 bg-gradient-to-br from-blue-700 to-blue-900 border border-blue-600 flex items-center justify-center group cursor-pointer"
                  >
                    {editProfilePreview ? (
                      <img 
                        src={editProfilePreview} 
                        alt={editName} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay" />
                        
                        {/* Elegant SVG dandelion */}
                        <svg className="w-36 h-36 text-blue-200/80 absolute select-none opacity-90 transform group-hover:scale-110 transition-transform duration-700" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="50" cy="50" r="4" fill="currentColor" />
                          <path d="M50 50 L53 95" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
                          <path d="M50 50 L50 20 M50 50 L50 80 M50 50 L20 50 M50 50 L80 50" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                          <path d="M50 50 L28 28 M50 50 L72 72 M50 50 L28 72 M50 50 L72 28" stroke="currentColor" strokeWidth="1" opacity="0.8" />
                          <circle cx="50" cy="20" r="1.5" fill="currentColor" />
                          <circle cx="50" cy="80" r="1.5" fill="currentColor" />
                          <circle cx="20" cy="50" r="1.5" fill="currentColor" />
                          <circle cx="80" cy="50" r="1.5" fill="currentColor" />
                          <circle cx="28" cy="28" r="1.5" fill="currentColor" />
                          <circle cx="72" cy="72" r="1.5" fill="currentColor" />
                          <circle cx="28" cy="72" r="1.5" fill="currentColor" />
                          <circle cx="72" cy="28" r="1.5" fill="currentColor" />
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
                        <div className="absolute inset-0 bg-blue-500/10 pointer-events-none group-hover:bg-blue-500/0 transition-colors duration-500" />
                      </>
                    )}

                    {/* Edit Image Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                        <circle cx="12" cy="13" r="4"/>
                      </svg>
                      <span className="text-[9px] font-black uppercase tracking-wider transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        Change Image
                      </span>
                    </div>
                  </div>

                  {/* Hidden input field */}
                  <input 
                    type="file"
                    ref={profileFileInputRef}
                    accept="image/*"
                    onChange={handleProfileImageFileChange}
                    className="hidden"
                  />

                  {/* Action buttons under the preview */}
                  <div className="w-full space-y-2">
                    <button
                      onClick={() => profileFileInputRef.current?.click()}
                      className="w-full py-2 px-4 bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                      <span>Upload New Image</span>
                    </button>

                    {editProfilePreview && (
                      <button
                        onClick={() => {
                          setEditProfileImage("");
                          setEditProfilePreview("");
                        }}
                        className="w-full py-2 px-4 bg-zinc-100 hover:bg-red-50 text-zinc-500 hover:text-red-600 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-200"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>
                        <span>Remove Image</span>
                      </button>
                    )}
                  </div>

                  {/* Info block */}
                  <div className="mt-6 pt-5 border-t border-zinc-100 w-full text-center">
                    <h3 className="font-extrabold text-sm text-zinc-950">{editName || "Mohamud Ali Abdirahman"}</h3>
                    <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">{editRole || "Web Developer & Financial Trader"}</p>
                    <span className="text-[9px] font-mono text-zinc-400 mt-1 block">{editLocation || "Mogadishu, Somalia"}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Full Profile Management Form */}
              <div className="lg:col-span-8">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateProfile({
                      name: editName,
                      role: editRole,
                      location: editLocation,
                      email: editEmail,
                      phone: editPhone,
                      image: editProfileImage,
                    });
                  }}
                  className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm space-y-6 text-left"
                >
                  <div className="pb-4 border-b border-zinc-100">
                    <h3 className="font-black text-lg text-zinc-900">Profile Specifications</h3>
                    <p className="text-xs text-zinc-500">Edit your official professional name, active developer role, geographic coordinates, and active email contact points.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block">Developer Name</label>
                      <input 
                        type="text"
                        required
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full border border-zinc-200 rounded-xl p-2.5 text-xs focus:border-amber-500 outline-none bg-zinc-50 font-medium"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block">Professional Title / Role</label>
                      <input 
                        type="text"
                        required
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="w-full border border-zinc-200 rounded-xl p-2.5 text-xs focus:border-amber-500 outline-none bg-zinc-50 font-medium"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block">Location Coordinates</label>
                      <input 
                        type="text"
                        required
                        value={editLocation}
                        onChange={(e) => setEditLocation(e.target.value)}
                        className="w-full border border-zinc-200 rounded-xl p-2.5 text-xs focus:border-amber-500 outline-none bg-zinc-50 font-medium"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block">Contact Email Address</label>
                      <input 
                        type="email"
                        required
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full border border-zinc-200 rounded-xl p-2.5 text-xs focus:border-amber-500 outline-none bg-zinc-50 font-medium"
                      />
                    </div>

                    <div className="col-span-1 md:col-span-2 space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block">Contact Phone Number</label>
                      <input 
                        type="text"
                        required
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full border border-zinc-200 rounded-xl p-2.5 text-xs focus:border-amber-500 outline-none bg-zinc-50 font-medium"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center gap-2 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                      <span>Save Profile Changes</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </main>

    </div>
  );
}
