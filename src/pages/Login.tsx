import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../App";
import { Leaf, ArrowRight, Eye, EyeOff, ShieldCheck, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { auth } from "../services/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  React.useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'farmer') navigate('/farmer-dashboard');
      else if (user.role === 'admin') navigate('/admin-panel');
      else navigate('/marketplace');
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // App.tsx handles state change and redirect automatically via onAuthStateChanged
    } catch (err: any) {
      console.error("Login error:", err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError("Invalid email or password. Please check your credentials.");
      } else if (err.code === 'auth/too-many-requests') {
        setError("Too many failed attempts. Please try again later.");
      } else if (err.code === 'auth/network-request-failed') {
        setError("Network connectivity issue. Please check your internet connection.");
      } else {
        setError(err.message || "Invalid credentials. Please try again.");
      }
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
      {/* Left Branding Panel */}
      <div className="hidden md:flex md:w-1/2 bg-brand-primary relative overflow-hidden flex-col justify-between p-12">
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-brand-secondary rounded-xl">
              <Leaf className="w-6 h-6 text-brand-primary" />
            </div>
            <span className="text-2xl font-display font-bold text-white tracking-widest uppercase">AgroLink AI</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-6xl font-display font-black text-white leading-none mb-6">
            The Digital <br />
            <span className="text-brand-secondary italic">Core</span> of <br />
            Modern Farming
          </h1>
          <p className="text-white/40 max-w-sm mb-12 uppercase tracking-widest text-xs font-mono font-bold leading-relaxed">
            Join the most advanced ecosystem for organic distribution and AI-integrated agricultural logistics.
          </p>
          
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full bg-brand-secondary transition-all ${i === 1 ? 'w-full' : 'w-0'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary opacity-10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-10 left-10 w-64 h-64 border border-white/5 rounded-full" />
        <div className="absolute bottom-20 left-20 w-40 h-40 border border-white/10 rounded-full" />
      </div>

      {/* Right Form Panel */}
      <div className="flex-grow flex items-center justify-center p-8 lg:p-24 relative overflow-y-auto">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl font-display font-black text-brand-primary mb-2">Welcome Back</h2>
            <p className="text-gray-400 mb-10">Secure gateway to AgroLink internal systems.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Identifier</label>
                <div className="relative">
                  <input 
                    required
                    type="email" 
                    placeholder="Email Address" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Authorization Token</label>
                <div className="relative">
                  <input 
                    required
                    type={showPass ? "text" : "password"} 
                    placeholder="Password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-primary"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-medium">
                <label className="flex items-center gap-2 text-gray-500 cursor-pointer group">
                  <div className="w-4 h-4 border border-gray-200 rounded group-hover:border-brand-primary transition-colors" />
                  Remember this device
                </label>
                <a href="#" className="text-brand-primary font-bold hover:underline">Recovery Code?</a>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-500 rounded-2xl text-xs font-bold border border-red-100">
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full btn-primary py-4 font-bold text-lg shadow-2xl disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : <>Access Panel <ArrowRight className="w-5 h-5 ml-2" /></>}
              </button>
            </form>

            <div className="mt-10 flex items-center gap-4 text-xs font-mono text-gray-300">
              <div className="flex-grow h-px bg-gray-100" />
              <span>SECURITY PROTOCOLS</span>
              <div className="flex-grow h-px bg-gray-100" />
            </div>

            <p className="mt-12 text-center text-sm text-gray-500">
              New to the ecosystem? <Link to="/signup" className="text-brand-primary font-black hover:underline">Request Access Directory</Link>
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 flex items-center gap-2 text-[10px] font-mono text-gray-300 tracking-widest">
          <ShieldCheck className="w-3 h-3 text-brand-secondary" />
          SSL END-TO-END ENCRYPTED
        </div>
      </div>
    </div>
  );
}
