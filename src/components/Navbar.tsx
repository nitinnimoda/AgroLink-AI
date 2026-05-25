import { Link, useNavigate } from "react-router-dom";
import { useAuth, useLanguage, useCart } from "../App";
import { 
  Leaf, ShoppingCart, User, Menu, X, LogOut, Globe, ChevronDown, 
  Search, Mic, MapPin, Bell, HelpCircle, UserPlus, Store, 
  Download, Info, Phone, Heart, Settings, ShoppingBag 
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { languages as availableLanguages } from "../translations";
import { useVoiceAssistant } from "../hooks/useVoiceAssistant";
import { VoiceAssistant } from "./VoiceAssistant";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [location, setLocation] = useState("Location not set");
  const [searchQuery, setSearchQuery] = useState("");
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voiceLang, setVoiceLang] = useState('en-IN');
  const navigate = useNavigate();

  // Smart Alias Mapping for local Indian context
  const ALIAS_MAP: Record<string, string> = {
    'doodh': 'milk',
    'milk': 'milk',
    'sabzi': 'vegetables',
    'sabji': 'vegetables',
    'vegetable': 'vegetables',
    'phal': 'fruits',
    'fruit': 'fruits',
    'aata': 'grains',
    'gehu': 'wheat',
    'wheat': 'wheat',
    'chaaval': 'rice',
    'rice': 'rice',
    'tamatar': 'tomato',
    'tomato': 'tomato',
    'aloo': 'potato',
    'potato': 'potato',
    'aam': 'mango',
    'mango': 'mango',
    'anda': 'egg',
    'egg': 'egg',
    'banana': 'kela',
    'kela': 'banana'
  };

  const {
    isListening,
    transcript,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    setTranscript
  } = useVoiceAssistant({
    lang: voiceLang,
    onResult: (text) => {
      const lower = text.toLowerCase().trim();
      let searchStr = lower;
      
      // Check for direct aliases
      for (const [key, val] of Object.entries(ALIAS_MAP)) {
        if (lower === key || lower.includes(key)) {
          searchStr = val;
          break;
        }
      }
      
      setSearchQuery(searchStr);
      
      // Auto-navigate after a short delay
      setTimeout(() => {
        setIsVoiceActive(false);
        stopListening();
        navigate(`/marketplace?search=${encodeURIComponent(searchStr)}`);
        speak(voiceLang === 'hi-IN' ? `${searchStr} ke liye khoj rahe hain` : `Searching for ${searchStr}`, voiceLang);
      }, 2000);
    },
    onEnd: () => {
      // Logic handled in onResult
    }
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery)}`);
      setIsVoiceActive(false);
      stopListening();
    }
  };

  const toggleVoiceSearch = () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
      stopListening();
    } else {
      setIsVoiceActive(true);
      startListening();
      setTranscript('');
    }
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white border-b border-gray-100 py-2 shadow-md' : 'bg-brand-primary py-4 text-white'}`}>
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 flex items-center gap-6 lg:gap-10">
          
          {/* Left: Logo & Tagline */}
          <div className="flex flex-col shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center group-hover:rotate-6 transition-transform">
                <Leaf className="w-5 h-5 text-brand-primary" />
              </div>
              <span className={`text-xl font-black tracking-tighter ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
                AgroLink <span className="text-brand-accent">AI</span>
              </span>
            </Link>
            <span className={`text-[10px] font-bold uppercase tracking-widest opacity-60 hidden sm:block ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
              Fresh From Farmers
            </span>
          </div>

          {/* Center: Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl relative group">
            <form onSubmit={handleSearch} className="w-full relative">
              <div className={`flex items-center w-full rounded-xl transition-all border-2 overflow-hidden bg-gray-50 focus-within:bg-white focus-within:shadow-xl focus-within:shadow-blue-500/10 ${scrolled ? 'border-gray-100 focus-within:border-blue-400' : 'border-transparent focus-within:border-brand-accent'}`}>
                <Search className="w-5 h-5 ml-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search for Vegetables, Fruits, Dairy and More"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-3 px-4 outline-none text-brand-primary font-medium placeholder:text-gray-400"
                />
                <button 
                  type="button" 
                  onClick={toggleVoiceSearch}
                  className={`p-3 transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-brand-primary'}`}
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 lg:gap-6 ml-auto shrink-0">
            
            {/* Location Selector */}
            <button 
              onClick={() => setShowLocationModal(true)}
              className={`hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:bg-black/5 group ${scrolled ? 'text-brand-primary' : 'text-white'}`}
            >
              <MapPin className="w-5 h-5 text-brand-accent group-hover:bounce" />
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 leading-none mb-1">{location}</p>
                <p className="text-xs font-bold leading-none">Select delivery location</p>
              </div>
            </button>

            {/* Login Dropdown */}
            <div className="relative" onMouseEnter={() => setIsLoginOpen(true)} onMouseLeave={() => setIsLoginOpen(false)}>
              <Link 
                to={isAuthenticated ? "/marketplace" : "/login"}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all hover:bg-black/5 ${scrolled ? 'text-brand-primary' : 'text-white'}`}
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline">{isAuthenticated ? user?.name : "Login"}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isLoginOpen ? 'rotate-180' : ''}`} />
              </Link>
              
              <AnimatePresence>
                {isLoginOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden z-50 p-2"
                  >
                    {!isAuthenticated ? (
                      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-500">New Customer?</span>
                        <Link to="/signup" className="text-xs font-black text-blue-600 hover:underline">Sign Up</Link>
                      </div>
                    ) : null}
                    <div className="py-2">
                      <Link to="/cart" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-colors">
                        <ShoppingBag className="w-4 h-4 text-blue-500" /> My Orders
                      </Link>
                      <Link to="/marketplace" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-colors">
                        <Heart className="w-4 h-4 text-red-500" /> Wishlist
                      </Link>
                      <Link to={user?.role === 'farmer' ? '/farmer-dashboard' : '/marketplace'} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-colors">
                        <Settings className="w-4 h-4 text-gray-500" /> Account Settings
                      </Link>
                      {isAuthenticated && (
                        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-sm font-semibold text-red-500 transition-colors">
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* More Dropdown */}
            <div className="relative hidden lg:block" onMouseEnter={() => setIsMoreOpen(true)} onMouseLeave={() => setIsMoreOpen(false)}>
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all hover:bg-black/5 ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
                <span>More</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden z-50 p-2"
                  >
                    <div className="py-2">
                      <DropDownLink icon={Bell} text="Notifications" />
                      <DropDownLink icon={HelpCircle} text="Customer Support" />
                      <DropDownLink icon={Globe} text="Language Selector" onClick={() => setIsLangOpen(true)} />
                      <div className="h-px bg-gray-100 my-2 mx-4" />
                      <DropDownLink icon={UserPlus} text="Farmer Registration" color="text-brand-secondary" />
                      <DropDownLink icon={Store} text="Become Seller" color="text-orange-500" />
                      <DropDownLink icon={Download} text="Download App" />
                      <DropDownLink icon={Info} text="About AgroLink AI" />
                      <DropDownLink icon={Phone} text="Contact Us" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Link */}
            <Link 
              to="/cart" 
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl transition-all hover:bg-brand-accent/20 font-bold ${scrolled ? 'text-brand-primary' : 'text-white'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className={scrolled ? 'text-brand-primary' : 'text-white'} /> : <Menu className={scrolled ? 'text-brand-primary' : 'text-white'} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="p-4 space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Search products..." className="w-full bg-gray-50 py-3 pl-10 pr-4 rounded-xl outline-none border border-gray-100" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/marketplace" className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 text-xs font-bold text-gray-500">
                    <ShoppingBag className="w-6 h-6 text-blue-500" /> Marketplace
                  </Link>
                  <button onClick={() => setShowLocationModal(true)} className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 text-xs font-bold text-gray-500">
                    <MapPin className="w-6 h-6 text-brand-secondary" /> {location}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Location Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowLocationModal(false)} className="absolute inset-0 bg-brand-primary/60 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10"
            >
              <h2 className="text-3xl font-black text-brand-primary mb-2 tracking-tighter">Set Location</h2>
              <p className="text-gray-500 text-sm mb-8 font-medium">Enter your pin code to see availability and delivery speeds in your area.</p>
              
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter 6-digit Pin Code (e.g. 110001)"
                  className="w-full bg-gray-50 border-2 border-gray-100 px-6 py-4 rounded-2xl outline-none focus:border-brand-secondary transition-all font-mono text-lg"
                  maxLength={6}
                />
                <button 
                  onClick={() => { setLocation("New Delhi, 110001"); setShowLocationModal(false); }}
                  className="w-full bg-brand-primary text-white py-5 rounded-2xl font-black tracking-widest uppercase shadow-xl shadow-brand-primary/20"
                >
                  Confirm Address
                </button>
                <button onClick={() => setShowLocationModal(false)} className="w-full py-4 text-sm font-bold text-gray-400 uppercase tracking-widest">Later</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Voice Assistant UI */}
      <VoiceAssistant 
        isActive={isVoiceActive}
        onClose={() => { setIsVoiceActive(false); stopListening(); }}
        transcript={transcript}
        isListening={isListening}
        isSpeaking={isSpeaking}
        currentLang={voiceLang}
        onLangChange={setVoiceLang}
      />
    </>
  );
}

function DropDownLink({ icon: Icon, text, onClick, color = "text-gray-700" }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold transition-colors ${color}`}
    >
      <Icon className="w-4 h-4" /> {text}
    </button>
  );
}
