import React, { useState, useMemo, useEffect } from "react";
import { 
  Search, Filter, ShoppingCart, Star, Leaf, Plus, Minus, X, Info, 
  Loader2, Carrot, Cherry, Milk, Wheat, Hammer, Sprout, Droplets, 
  Cookie, Coffee, Home, Utensils, Book, LayoutTemplate, Heart, 
  Truck, ShieldCheck, Zap, MessageSquare, Mic, Sparkles
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { SAMPLE_PRODUCTS } from "../data";
import { Product } from "../types";
import Layout from "../components/Layout";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../App";
import { db } from "../services/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { VoiceAssistant } from "../components/VoiceAssistant";
import { useVoiceAssistant } from "../hooks/useVoiceAssistant";

interface Category {
  id: string;
  name: string;
  icon: any;
  img: string;
}

const CATEGORIES: Category[] = [
  { id: "veg", name: "Fresh Vegetables", icon: Carrot, img: "https://images.unsplash.com/photo-1566385101042-1a000c1268c4?auto=format&fit=crop&q=80&w=200" },
  { id: "fruit", name: "Fruits", icon: Cherry, img: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=200" },
  { id: "dairy", name: "Dairy Products", icon: Milk, img: "https://images.unsplash.com/photo-1550583724-1255818c0533?auto=format&fit=crop&q=80&w=200" },
  { id: "grains", name: "Grains & Pulses", icon: Wheat, img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200" },
];

const ProductCard = ({ product, onAddToCart }: { product: Product, onAddToCart: (p: Product, q: number) => void, key?: React.Key }) => {
  const [qty, setQty] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <motion.div 
      layout
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={(e) => { e.preventDefault(); setIsWishlisted(!isWishlisted); }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-400 hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        {product.organic && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-brand-secondary text-white text-[10px] font-black rounded flex items-center gap-1 uppercase tracking-tighter">
            <Leaf className="w-3 h-3" /> Organic
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest truncate">From {product.farmerName}</p>
          <h3 className="font-bold text-sm text-gray-800 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors uppercase">{product.name}</h3>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-brand-secondary text-white text-[10px] font-black rounded">
            <span>{product.rating}</span>
            <Star className="w-2.5 h-2.5 fill-current" />
          </div>
          <span className="text-[10px] font-bold text-gray-400">(245 ratings)</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-lg font-black text-brand-primary">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="text-xs text-gray-400 line-through opacity-60">₹{(product.price * 1.2).toFixed(0)}</span>
            <span className="text-[10px] font-black text-brand-secondary">20% OFF</span>
          </div>
          <p className="text-[10px] font-bold text-gray-400 flex items-center gap-1 mb-4">
            <Truck className="w-3 h-3 text-brand-secondary" /> Free Delivery
          </p>
          
          <div className="flex gap-2">
            <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100">
               <button onClick={() => setQty(Math.max(1, qty-1))} className="p-1 hover:text-red-500"><Minus className="w-3 h-3" /></button>
               <span className="w-6 text-center text-xs font-black">{qty}</span>
               <button onClick={() => setQty(qty+1)} className="p-1 hover:text-brand-secondary"><Plus className="w-3 h-3" /></button>
            </div>
            <button 
              onClick={() => onAddToCart(product, qty)}
              className="flex-1 bg-brand-primary text-white py-2 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-black transition-all"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Marketplace() {
  const { addToCart } = useCart();
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [showAssistant, setShowAssistant] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en-IN');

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

  const { isListening, transcript, isSpeaking, isSupported, startListening, stopListening, speak, setTranscript } = useVoiceAssistant({
    lang: selectedLang,
    onResult: (res) => {
      console.log("Recognition result:", res);
      const lower = res.toLowerCase().trim();
      let searchStr = lower;
      
      // Check for direct aliases
      for (const [key, val] of Object.entries(ALIAS_MAP)) {
        if (lower === key || lower.includes(key)) {
          searchStr = val;
          break;
        }
      }
      
      setSearch(searchStr);
      
      // Auto-close after a successful final command
      setTimeout(() => {
        stopListening();
        setShowAssistant(false);
        // Scroll to results
        document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
        speak(selectedLang === 'hi-IN' ? `${searchStr} ke liye khoj rahe hain` : `Searching for ${searchStr}`, selectedLang);
      }, 1500);
    },
    onError: (err) => {
      console.error("Assistant Error:", err);
      if (err === 'not-allowed') {
        alert("Microphone access denied. Please enable microphone permissions in your browser settings.");
      }
      setShowAssistant(false);
    }
  });

  const toggleVoiceSearch = () => {
    if (!isSupported) {
      alert("Voice search is not supported in this browser. Please try Chrome, Edge, or Safari.");
      return;
    }
    
    if (isListening) {
      stopListening();
      setShowAssistant(false);
    } else {
      setShowAssistant(true);
      setTranscript("");
      startListening();
    }
  };

  const [showToast, setShowToast] = useState<string | null>(null);

  // Handle URL Search Query
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('search');
    if (q) setSearch(q);
  }, [location.search]);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("name", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
      // Merge SAMPLE_PRODUCTS with Firestore data to ensure local edits are visible
      // Use a Map to prevent duplicate IDs if they overlap
      const merged = [...SAMPLE_PRODUCTS, ...productList];
      const unique = Array.from(new Map(merged.map(item => [item.id, item])).values());
      setProducts(unique);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching products:", error);
      setProducts(SAMPLE_PRODUCTS);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.farmerName.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = activeCategories.length === 0 || 
                              activeCategories.some(catId => {
                                // Match based on category ID (veg, fruit, dairy, grains) 
                                // being a substring of product category (Vegetables, Fruits, etc)
                                return p.category.toLowerCase().includes(catId.toLowerCase());
                              });
      
      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategories]);

  const toggleCategory = (catId: string) => {
    setActiveCategories(prev => 
      prev.includes(catId) 
        ? prev.filter(c => c !== catId) 
        : [...prev, catId]
    );
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    addToCart(product, quantity);
    setShowToast(product.name);
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <Layout>
      {/* Category Strip */}
      <div className="fixed top-20 lg:top-[72px] w-full z-40 bg-white border-b border-gray-100 py-3 shadow-sm overflow-x-auto scrollbar-hide">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 flex items-center justify-center gap-8 md:gap-14 min-w-max">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategories.includes(cat.id);
            return (
              <button 
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className="flex flex-col items-center gap-2 group cursor-pointer shrink-0 relative"
              >
                <div className={`w-14 h-14 rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-110 ${isActive ? 'ring-2 ring-blue-500 shadow-lg' : 'grayscale group-hover:grayscale-0 shadow-sm'}`}>
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-tight transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-brand-primary'}`}>
                  {cat.name}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="categoryIndicator" 
                    className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white rounded-full flex items-center justify-center border-2 border-white"
                  >
                    <Plus className="w-2 h-2 rotate-45" />
                  </motion.div>
                )}
                {isActive && <motion.div layoutId={`indicator-${cat.id}`} className="h-0.5 w-full bg-blue-500 rounded-full mt-1" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-50 pt-48 pb-20 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          
          {/* Banner */}
          <div className="mb-10 rounded-3xl overflow-hidden relative h-48 sm:h-64 lg:h-80 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover" 
              alt="Promotion"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/80 to-transparent flex items-center px-10">
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-brand-accent font-black uppercase tracking-[0.2em] text-xs mb-4">
                  <Zap className="w-4 h-4 fill-current" /> Lightning Fresh Harvest
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white leading-none mb-4 tracking-tighter">Big Savings on Organic Greens</h2>
                <p className="text-white/70 font-medium text-sm mb-8">Up to 40% OFF - Directly from Sustainable Farmers.</p>
                <button className="px-8 py-3 bg-white text-brand-primary rounded-xl font-black text-sm uppercase tracking-widest hover:bg-brand-accent transition-all ring-4 ring-white/10">Shop Now</button>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-black text-brand-primary tracking-tighter flex items-center gap-2">
                Featured Listings <span className="text-xs bg-brand-secondary text-white px-2 py-1 rounded tracking-widest">{filteredProducts.length} Items</span>
              </h2>
              <p className="text-gray-400 text-sm font-medium">Verified Farmers Only • Traceable Quality</p>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Filter by name, variety..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-11 pr-12 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-sm"
                />
                <button 
                  onClick={toggleVoiceSearch}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${isListening ? 'bg-red-500 text-white shadow-lg animate-pulse scale-110' : 'text-gray-400 hover:text-blue-500 hover:bg-blue-50'}`}
                  title={isListening ? "Listening... Speak now" : "Voice Search"}
                >
                  <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce' : ''}`} />
                </button>
                {isListening && (
                  <div className="absolute -top-8 right-0 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded shadow-lg animate-bounce uppercase tracking-tighter">
                    Listening...
                  </div>
                )}
              </div>
              <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-brand-primary transition-colors">
                 <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-gray-100 overflow-hidden">
                    <div className="h-1/2 bg-gray-100" />
                    <div className="p-4 space-y-4">
                      <div className="h-4 bg-gray-100 rounded w-1/2" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-10 bg-gray-100 rounded" />
                    </div>
                  </div>
                ))}
             </div>
          ) : filteredProducts.length > 0 ? (
            <div id="product-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="py-20 text-center glass-card border-dashed">
              <div className="flex justify-center mb-4">
                <Info className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">Scanning Network: 0 Matches</h3>
              <button onClick={() => {setSearch(""); setActiveCategories([])}} className="mt-4 text-blue-600 font-black hover:underline uppercase text-xs tracking-widest">Clear Pulse Search</button>
            </div>
          )}
        </div>
      </div>

      {/* Cart Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-28 left-1/2 z-[100] bg-brand-primary text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10"
          >
            <div className="p-2 bg-brand-accent rounded-lg text-brand-primary">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <p className="font-bold text-sm">Added <span className="text-brand-accent">{showToast}</span> to basket!</p>
            <button onClick={() => setShowToast(null)} className="ml-4 p-1 hover:bg-white/10 rounded-full">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <VoiceAssistant 
        isActive={showAssistant} 
        onClose={() => {
          stopListening();
          setShowAssistant(false);
        }}
        transcript={transcript || search}
        isListening={isListening}
        isSpeaking={isSpeaking}
        currentLang={selectedLang}
        onLangChange={setSelectedLang}
      />
    </Layout>
  );
}
