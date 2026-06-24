"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function RegisterPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    // Redirect if already logged in
    const isLoggedIn = localStorage.getItem("kambala_logged_in");
    if (isLoggedIn === "true") {
      window.location.href = "/dashboard";
    }

    // Seed default admin user if users list is empty
    try {
      const storedUsersStr = localStorage.getItem("kambala_users");
      const users = storedUsersStr ? JSON.parse(storedUsersStr) : [];
      const adminExists = users.some((u: any) => u.email.toLowerCase() === "admin@kambala.com");
      if (!adminExists) {
        users.push({
          id: "default-admin",
          name: "Kambala Admin",
          email: "admin@kambala.com",
          password: "admin123"
        });
        localStorage.setItem("kambala_users", JSON.stringify(users));
      }
    } catch (e) {
      console.error("Failed to seed default admin", e);
    }
  }, []);

  const validateEmail = (emailStr: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailStr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    // Trim inputs
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    // 1. Validation checks
    if (isLogin) {
      console.log("LOGIN_SUBMITTED", { email: trimmedEmail, password });

      if (!trimmedEmail || !password) {
        setErrorMessage("Fadlan buuxi dhammaan meelaha banaan.");
        return;
      }

      if (!validateEmail(trimmedEmail)) {
        setErrorMessage("Fadlan geli cinwaan E-mail ah oo sax ah.");
        return;
      }

      if (password.length < 6) {
        setErrorMessage("Erayga sirta ah (password) waa inuu ahaadaa ugu yaraan 6 xaraf.");
        return;
      }
    } else {
      console.log("SIGNUP_SUBMITTED", { name: trimmedName, email: trimmedEmail, password, confirmPassword });

      if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
        setErrorMessage("Fadlan buuxi dhammaan meelaha banaan ee foomka.");
        return;
      }

      if (!validateEmail(trimmedEmail)) {
        setErrorMessage("Fadlan geli cinwaan E-mail ah oo sax ah.");
        return;
      }

      if (password.length < 6) {
        setErrorMessage("Erayga sirta ah waa inuu ahaadaa ugu yaraan 6 xaraf.");
        return;
      }

      if (password !== confirmPassword) {
        setErrorMessage("Erayada sirta ah (passwords) ee aad gelisay isma laha/ma mawaafaqsana.");
        return;
      }
    }

    setIsLoading(true);

    // Simulate database network check/write
    setTimeout(() => {
      try {
        const storedUsersStr = localStorage.getItem("kambala_users");
        const users = storedUsersStr ? JSON.parse(storedUsersStr) : [];

        if (isLogin) {
          // Find if user matches in localStorage
          const userExists = users.find(
            (u: any) => u.email.toLowerCase() === trimmedEmail.toLowerCase() && u.password === password
          );

          if (userExists) {
            localStorage.setItem("kambala_logged_in", "true");
            localStorage.setItem("kambala_user_name", userExists.name);

            setSuccessMessage("Guul! Waad ku guulaysatay inaad soo gasho, hadda ayaa kuu wareejinaynaa Dashboard-ka...");
            setTimeout(() => {
              window.location.href = "/dashboard";
            }, 1500);
          } else {
            setIsLoading(false);
            setErrorMessage("E-mailka ama erayga sirta ah ee aad gelisay waa khalad.");
          }
        } else {
          // Check if email already registered
          const alreadyExists = users.some((u: any) => u.email.toLowerCase() === trimmedEmail.toLowerCase());

          if (alreadyExists) {
            setIsLoading(false);
            setErrorMessage("E-mailkan horey ayaa loo isticmaalay. Fadlan isku day mid kale ama soo gal.");
            return;
          }

          // Add new user to simulated database
          const newUser = { id: Date.now().toString(), name: trimmedName, email: trimmedEmail, password };
          users.push(newUser);
          localStorage.setItem("kambala_users", JSON.stringify(users));

          // Automatically mark as logged in
          localStorage.setItem("kambala_logged_in", "true");
          localStorage.setItem("kambala_user_name", trimmedName);

          setSuccessMessage("Hambalyo! Is-diiwaangalintaada waa guul. Hadda waxaa kuu wareejinaynaa Dashboard-ka...");
          setTimeout(() => {
            window.location.href = "/dashboard";
          }, 1500);
        }
      } catch (err) {
        setIsLoading(false);
        setErrorMessage("Waxaa dhacay khalad aan la filayn. Fadlan mar kale isku day.");
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 relative min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      {/* Dynamic Background Circles */}
      <div className="absolute top-10 left-10 h-72 w-72 bg-amber-500/[0.03] blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-72 w-72 bg-amber-600/[0.04] blur-[80px] rounded-full pointer-events-none" />

      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white border border-zinc-200/80 rounded-2xl shadow-xl p-8 sm:p-10 relative z-10 text-center"
      >
        {/* Brand Visual Indicator */}
        <div className="flex justify-center mb-6">
          <div className="h-12 w-12 bg-amber-500 rounded-2xl flex items-center justify-center font-black text-black text-xl shadow-lg shadow-amber-500/20">
            KB
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-black text-zinc-950 tracking-tight">
          {isLogin ? "Ku Soo Biir Kambala" : "Abuur Akoon Cusub"}
        </h1>
        <p className="text-zinc-500 text-xs mt-1.5 font-medium leading-relaxed">
          {isLogin 
            ? "Geli macluumaadkaaga si aad u maamusho portfolio-ga rasmiga ah oo u gasho Dashboard-ka."
            : "Ku ku biir barnaamijka Kambala oo bilow maamulidda portfolio-gaaga."
          }
        </p>

        {/* Error or Success alerts */}
        {errorMessage && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-left font-bold"
          >
            {errorMessage}
          </motion.div>
        )}

        {successMessage && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs text-left font-bold"
          >
            {successMessage}
          </motion.div>
        )}

        {/* Form fields */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
          
          {/* Name Field (Signup Only) */}
          {!isLogin && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-1.5"
            >
              <label className="text-[10px] sm:text-xs font-bold text-zinc-650 uppercase tracking-wider block">
                Magacaaga oo Dhammaystiran (Full Name)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <input
                  type="text"
                  required
                  placeholder="Mohamud Ali"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm font-medium text-zinc-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-400"
                  disabled={isLoading}
                />
              </div>
            </motion.div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] sm:text-xs font-bold text-zinc-650 uppercase tracking-wider block">
              E-mailka Rasmiga Ah
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </span>
              <input
                type="email"
                required
                placeholder="magacaaga@kambala.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm font-medium text-zinc-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-400"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] sm:text-xs font-bold text-zinc-650 uppercase tracking-wider block">
                Erayga Sirta Ah (Password)
              </label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                type="password"
                required
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm font-medium text-zinc-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-400"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Confirm Password Field (Signup Only) */}
          {!isLogin && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-1.5"
            >
              <label className="text-[10px] sm:text-xs font-bold text-zinc-650 uppercase tracking-wider block">
                Hubi Erayga Sirta Ah (Confirm Password)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input
                  type="password"
                  required
                  placeholder="******"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm font-medium text-zinc-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all placeholder:text-zinc-400"
                  disabled={isLoading}
                />
              </div>
            </motion.div>
          )}

          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl font-bold bg-amber-500 text-zinc-950 hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-zinc-950" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>{isLogin ? "Soo galayaa..." : "Diiwaangalinta..."}</span>
                </>
              ) : (
                <>
                  <span>{isLogin ? "Soo Gallidda" : "Abuur Akoonka"}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </>
              )}
            </motion.button>
          </div>
        </form>

        {/* Footer Navigation link */}
        <div className="mt-6 pt-5 border-t border-zinc-150 text-center text-xs text-zinc-550">
          {isLogin ? (
            <>
              Ma haysatid akoon sirdoon ah?{" "}
              <button 
                onClick={() => {
                  setIsLogin(false);
                  setErrorMessage("");
                  setSuccessMessage("");
                }} 
                className="font-extrabold text-amber-600 hover:text-amber-700 hover:underline transition-colors focus:outline-none"
              >
                Is-diiwaangeli halkan
              </button>
            </>
          ) : (
            <>
              Horey ma u lahayd akoon?{" "}
              <button 
                onClick={() => {
                  setIsLogin(true);
                  setErrorMessage("");
                  setSuccessMessage("");
                }} 
                className="font-extrabold text-amber-600 hover:text-amber-700 hover:underline transition-colors focus:outline-none"
              >
                Soo gal halkan
              </button>
            </>
          )}
        </div>

      </motion.div>
    </div>
  );
}
