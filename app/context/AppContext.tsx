"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface ProfileInfo {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  image?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: number; // percentage
  description: string;
  icon: string;
}

export interface CertItem {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  date: string;
  image?: string;
}

export interface CustomerMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  isNew: boolean;
  replyText?: string;
}

interface AppContextType {
  profile: ProfileInfo;
  skills: SkillItem[];
  certs: CertItem[];
  messages: CustomerMessage[];
  updateProfile: (updated: Partial<ProfileInfo>) => void;
  addSkill: (name: string, category: string, level: number, description: string) => void;
  deleteSkill: (id: string) => void;
  addCert: (title: string, issuer: string, credentialId: string, date: string, image?: string) => void;
  updateCert: (id: string, updated: Partial<Omit<CertItem, "id">>) => void;
  deleteCert: (id: string) => void;
  addMessage: (name: string, email: string, phone: string, message: string) => void;
  toggleMessageRead: (id: string) => void;
  replyToMessage: (id: string, replyText: string) => void;
  deleteMessage: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Loaded from LocalStorage if exists
  const [profile, setProfile] = useState<ProfileInfo>({
    name: "Mohamud Ali Abdirahman",
    role: "Web Developer & Financial Trader",
    location: "Mogadishu, Somalia",
    bio: "I am a passionate technology enthusiast specializing in crafting modern web solutions and mastering global financial markets.",
    email: "mohamudkampala923@gmail.com",
    phone: "+256 700 000000",
  });

  const [skills, setSkills] = useState<SkillItem[]>([
    {
      id: "s1",
      name: "Web Development",
      category: "Technical",
      level: 95,
      description: "Building responsive, high-performance websites with SEO and premium loading speeds.",
      icon: "code",
    },
    {
      id: "s2",
      name: "App Development",
      category: "Technical",
      level: 85,
      description: "Creating intuitive, native-feeling mobile applications for iOS and Android platforms.",
      icon: "phone",
    },
    {
      id: "s3",
      name: "Artificial Intelligence (AI)",
      category: "Specialized",
      level: 90,
      description: "Integrating smart agents, LLMs, automation, and predictive learning into user platforms.",
      icon: "brain",
    },
    {
      id: "s4",
      name: "Cybersecurity",
      category: "Technical",
      level: 80,
      description: "Securing data streams, setting up firewalls, and guaranteeing vulnerability-free apps.",
      icon: "shield",
    },
  ]);

  const [certs, setCerts] = useState<CertItem[]>([
    {
      id: "c1",
      title: "Advanced React & Next.js Framework Specialist",
      issuer: "Kambala Academy & Vibe Coding",
      credentialId: "KMBL-RC-2026-089",
      date: "May 2026",
    },
    {
      id: "c2",
      title: "Google Cloud Certified Professional Cloud Security Engineer",
      issuer: "Google Cloud Showcase",
      credentialId: "KMBL-GCP-94301-A",
      date: "Feberwari 2026",
    },
    {
      id: "c3",
      title: "Meta Certified Front-End Developer",
      issuer: "Meta Developer Programs",
      credentialId: "META-FED-8820-K",
      date: "Noofambar 2025",
    },
  ]);

  const [messages, setMessages] = useState<CustomerMessage[]>([
    {
      id: "m1",
      name: "Omar Abdi Mohamed",
      email: "omar@website.com",
      phone: "+252 61 555 1254",
      message: "We need a high-performance e-commerce platform built for global marketing. How can we get started?",
      date: "2026-06-22 14:30",
      isNew: true,
    },
    {
      id: "m2",
      name: "Hodan Ahmed Ali",
      email: "hodan.ahmed@example.com",
      phone: "+252 63 444 8822",
      message: "I am very impressed with your Kambala portfolio and how you integrated artificial intelligence. I would like a consultation for my upcoming project.",
      date: "2026-06-21 09:15",
      isNew: false,
    },
    {
      id: "m3",
      name: "Abdirahman Warsame",
      email: "warsame100@outlook.com",
      phone: "+252 90 777 9999",
      message: "Do you accept new trainees or interns? I would love to join your team to learn modern Web Architecture.",
      date: "2026-06-20 18:40",
      isNew: true,
    },
  ]);

  // Load state from local storage on mount
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("kambala_profile");
      const savedSkills = localStorage.getItem("kambala_skills");
      const savedCerts = localStorage.getItem("kambala_certs");
      const savedMessages = localStorage.getItem("kambala_messages");

      setTimeout(() => {
        try {
          if (savedProfile) {
            const parsed = JSON.parse(savedProfile);
            if (parsed && typeof parsed === "object") setProfile(parsed);
          }
        } catch (e) {
          console.error("Error parsing profile from localStorage", e);
        }

        try {
          if (savedSkills) {
            const parsed = JSON.parse(savedSkills);
            if (Array.isArray(parsed)) setSkills(parsed);
          }
        } catch (e) {
          console.error("Error parsing skills from localStorage", e);
        }

        try {
          if (savedCerts) {
            const parsed = JSON.parse(savedCerts);
            if (Array.isArray(parsed)) setCerts(parsed);
          }
        } catch (e) {
          console.error("Error parsing certs from localStorage", e);
        }

        try {
          if (savedMessages) {
            const parsed = JSON.parse(savedMessages);
            if (Array.isArray(parsed)) setMessages(parsed);
          }
        } catch (e) {
          console.error("Error parsing messages from localStorage", e);
        }
      }, 0);
    } catch (e) {
      console.error("Error accessing localStorage", e);
    }
  }, []);

  // Sync state helpers
  const updateProfile = (updated: Partial<ProfileInfo>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updated };
      localStorage.setItem("kambala_profile", JSON.stringify(next));
      return next;
    });
  };

  const addSkill = (name: string, category: string, level: number, description: string) => {
    const newSkill: SkillItem = {
      id: `s-${Date.now()}`,
      name,
      category,
      level,
      description,
      icon: "code",
    };
    setSkills((prev) => {
      const next = [...prev, newSkill];
      localStorage.setItem("kambala_skills", JSON.stringify(next));
      return next;
    });
  };

  const deleteSkill = (id: string) => {
    setSkills((prev) => {
      const next = prev.filter((s) => s.id !== id);
      localStorage.setItem("kambala_skills", JSON.stringify(next));
      return next;
    });
  };

  const addCert = (title: string, issuer: string, credentialId: string, date: string, image?: string) => {
    const newCert: CertItem = {
      id: `c-${Date.now()}`,
      title,
      issuer,
      credentialId,
      date,
      image,
    };
    setCerts((prev) => {
      const next = [...prev, newCert];
      localStorage.setItem("kambala_certs", JSON.stringify(next));
      return next;
    });
  };

  const updateCert = (id: string, updated: Partial<Omit<CertItem, "id">>) => {
    setCerts((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...updated } : c));
      localStorage.setItem("kambala_certs", JSON.stringify(next));
      return next;
    });
  };

  const deleteCert = (id: string) => {
    setCerts((prev) => {
      const next = prev.filter((c) => c.id !== id);
      localStorage.setItem("kambala_certs", JSON.stringify(next));
      return next;
    });
  };

  const addMessage = (name: string, email: string, phone: string, message: string) => {
    const formatCurrentTime = () => {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    };

    const newMessage: CustomerMessage = {
      id: `m-${Date.now()}`,
      name,
      email,
      phone,
      message,
      date: formatCurrentTime(),
      isNew: true,
    };

    setMessages((prev) => {
      const next = [newMessage, ...prev];
      localStorage.setItem("kambala_messages", JSON.stringify(next));
      return next;
    });
  };

  const toggleMessageRead = (id: string) => {
    setMessages((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, isNew: !m.isNew } : m));
      localStorage.setItem("kambala_messages", JSON.stringify(next));
      return next;
    });
  };

  const replyToMessage = (id: string, replyText: string) => {
    setMessages((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, replyText, isNew: false } : m));
      localStorage.setItem("kambala_messages", JSON.stringify(next));
      return next;
    });
  };

  const deleteMessage = (id: string) => {
    setMessages((prev) => {
      const next = prev.filter((m) => m.id !== id);
      localStorage.setItem("kambala_messages", JSON.stringify(next));
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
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
        addMessage,
        toggleMessageRead,
        replyToMessage,
        deleteMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
