import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../App";
import { Leaf, ArrowRight, ShieldCheck, Mail, User as UserIcon, Lock, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { auth, db } from "../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { handleFirestoreError, OperationType } from "../services/firestoreUtils";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "customer" as any });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // 1. Create Auth Account
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // 2. Create Firestore Profile
      const userProfile = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, "users", user.uid), userProfile);

      // Redirect based on role
      if (formData.role === 'farmer') navigate('/farmer-dashboard');
      else navigate('/marketplace');
    } catch (err: any) {
      console.error("Signup error:", err);
      if (err.code === 'auth/email-already-in-use') {
        setError("This email is already registered. Please login instead.");
      } else if (err.code === 'auth/weak-password') {
        setError("Password should be at least 6 characters.");
      } else if (err.code === 'auth/network-request-failed') {
        setError("Network connectivity issue. Please check your internet connection.");
      } else {
        setError(err.message || "Failed to create account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
      {/* Branding - Inverse of Login */}
      <div className="hidden md:flex md:w-1/2 bg-brand-secondary relative overflow-hidden flex-col justify-between p-12">
        <div className="relative z-10 flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-brand-primary rounded-xl">
              <Leaf className="w-6 h-6 text-brand-secondary" />
            </div>
            <span className="text-2xl font-display font-black text-brand-primary tracking-tighter">AGROLINK AI</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-6xl font-display font-black text-brand-primary leading-none mb-6">
            Grow Your <br />
            <span className="text-white italic">Business</span> with <br />
            Precision Data
          </h1>
          <p className="text-brand-primary/60 max-w-sm mb-12 uppercase tracking-widest text-[10px] font-mono font-bold leading-relaxed">
            Eliminate intermediaries. Maximize profits. Trace every step from harvest to delivery.
          </p>
        </div>

        <div className="absolute top-1/2 right-0 w-80 h-80 bg-white opacity-20 rounded-full blur-[100px] translate-x-1/2" />
        <div className="absolute bottom-10 left-10 w-32 h-32 border-4 border-brand-primary/10 rounded-full" />
      </div>

      <div className="flex-grow flex items-center justify-center p-8 lg:p-24 relative">
        <div className="max-w-md w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-4xl font-display font-black text-brand-primary mb-2">Request Onboarding</h2>
            <p className="text-gray-400 mb-10">Join our decentralized food logistics network.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 gap-1">
                {(['customer', 'farmer'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFormData({...formData, role: r})}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                      formData.role === r 
                      ? 'bg-brand-primary text-white shadow-xl' 
                      : 'text-gray-400 hover:text-brand-primary'
                    }`}
                  >
                    I am a {r}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    required type="text" placeholder="Full Professional Name"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-brand-primary/20 transition-all font-medium"
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    required type="email" placeholder="Email Address"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-brand-primary/20 transition-all font-medium"
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    required type="password" placeholder="Create Access Key"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-brand-primary/20 transition-all font-medium"
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-500 rounded-2xl text-xs font-bold border border-red-100">
                  {error}
                </div>
              )}

              <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <div className="flex items-start gap-4">
                  <input type="checkbox" required className="mt-1 accent-brand-primary" />
                  <p className="text-[10px] text-gray-400 leading-relaxed font-medium uppercase tracking-wider">
                    I agree to the <span className="text-brand-primary font-bold">Traceability Protocol</span>, 
                    <span className="text-brand-primary font-bold">Terms of Data Harvest</span>, and 
                    the privacy algorithmic standards.
                  </p>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg shadow-[0_20px_50px_rgba(26,58,50,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Initialize Account <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>

            <p className="mt-12 text-center text-sm text-gray-400">
              Authorized personnel only? <Link to="/login" className="text-brand-primary font-black hover:underline">Return to Access Gateway</Link>
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 flex items-center gap-2 text-[10px] font-mono text-gray-300 tracking-widest uppercase">
          <ShieldCheck className="w-3 h-3 text-brand-secondary" />
          ISO-27001 Certified System
        </div>
      </div>
    </div>
  );
}
