import React, { useState, useEffect } from "react";
import { 
  Plus, LayoutDashboard, Package, TrendingUp, ShoppingBag, 
  Settings, Bell, LogOut, Search, MoreVertical, 
  Trash2, Edit3, Eye, ArrowUpRight, DollarSign, 
  Clock, MapPin, Truck, Mic, Sparkles, X
} from "lucide-react";
import { useVoiceAssistant } from "../hooks/useVoiceAssistant";
import { VoiceAssistant } from "../components/VoiceAssistant";
import { useAuth } from "../App";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { db } from "../services/firebase";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { handleFirestoreError, OperationType } from "../services/firestoreUtils";
import { Product } from "../types";

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="glass-card p-6 border-white/40">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex items-center gap-1 text-green-500 text-xs font-bold font-mono">
        <ArrowUpRight className="w-3 h-3" />
        {trend}
      </div>
    </div>
    <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</h4>
    <p className="text-3xl font-display font-black text-brand-primary">{value}</p>
  </div>
);

export default function FarmerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Vegetables', stock: '', imageUrl: '' });
  const [stats, setStats] = useState({ revenue: 0, orders: 0 });
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voiceLang, setVoiceLang] = useState('en-IN');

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
      parseVoiceListing(text);
    }
  });

  const parseVoiceListing = (text: string) => {
    const lower = text.toLowerCase();
    
    // Extract numbers (price and stock)
    const numbers = lower.match(/\d+/g);
    
    let detectedName = '';
    let detectedPrice = '';
    let detectedStock = '';
    let detectedCategory = 'Vegetables';

    // Basic Parsing Logic
    // 1. Detect Category
    const fruitKeywords = ['fruit', 'mango', 'apple', 'banana', 'orange', 'aam', 'seb', 'kela', 'fruits', 'phal'];
    const dairyKeywords = ['milk', 'dairy', 'egg', 'cheese', 'butter', 'doodh', 'paneer', 'anda', 'makkhan'];
    const grainKeywords = ['grain', 'wheat', 'rice', 'dal', 'pulse', 'gehu', 'chaaval', 'anaj'];
    
    if (fruitKeywords.some(k => lower.includes(k))) detectedCategory = 'Fruits';
    else if (dairyKeywords.some(k => lower.includes(k))) detectedCategory = 'Dairy';
    else if (grainKeywords.some(k => lower.includes(k))) detectedCategory = 'Grains';

    // 2. Extract Price & Stock
    // Pattern: "Price is X", "X rupees", "X rs", "at X"
    const priceMatch = lower.match(/(?:price|rate|at|cost|rupees|rs|rupaye|rupay)\s*(\d+)/i) || lower.match(/(\d+)\s*(?:rupees|rs|rupaye|rupay)/i);
    if (priceMatch) detectedPrice = priceMatch[1];

    // Pattern: "Stock X", "X kg", "X units", "X quantity"
    const stockMatch = lower.match(/(?:stock|quantity|qty|at|of)\s*(\d+)\s*(?:kg|units|unit|kilo|quintal)?/i) || lower.match(/(\d+)\s*(?:kg|units|unit|kilo|quintal|quantity|stock)/i);
    if (stockMatch) detectedStock = stockMatch[1];

    // If matches not found but numbers exist, try to guess
    if (!detectedPrice && numbers && numbers.length > 0) detectedPrice = numbers[0];
    if (!detectedStock && numbers && numbers.length > 1) detectedStock = numbers[1];

    // 3. Extract Name (Usually the start or before the price/stock)
    // Remove common filler words and the detected price/stock
    let namePart = lower
      .replace(/(?:list|add|sell|bechna hai|bechna|becho|please|can you|new|product)\s+/gi, '')
      .replace(/(?:for|at|with|price|stock|rupees|rs|kg|units|kilo|rupaye|quantity|qty).*/gi, '')
      .trim();
    
    if (namePart) {
      detectedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    }

    setNewProduct(prev => ({
      ...prev,
      name: detectedName || prev.name,
      price: detectedPrice || prev.price,
      stock: detectedStock || prev.stock,
      category: detectedCategory
    }));

    if (detectedName && detectedPrice) {
      setTimeout(() => {
        setIsVoiceActive(false);
        stopListening();
        speak(voiceLang === 'hi-IN' 
          ? `${detectedName} ko ${detectedPrice} rupaye mein list karne ke liye taiyar hai` 
          : `Ready to list ${detectedName} for ${detectedPrice} rupees`, voiceLang);
      }, 3000);
    }
  };

  useEffect(() => {
    if (!user) return;

    // 1. Fetch Farmer's Products
    const q = query(collection(db, "products"), where("farmerId", "==", user.id));
    const unsubscribeProducts = onSnapshot(q, (snapshot) => {
      const productList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      setProducts(productList);
      setLoading(false);
    });

    // 2. Fetch Farmer's Orders for Stats
    // Note: This is simplified. In a real app, orders might be linked to products which are linked to farmers.
    // For now, we'll just mock stats or fetch orders if they are directly linked.
    // Let's assume orders contain items with farmerId.
    const fetchStats = async () => {
      try {
        const q = query(collection(db, "orders"), where("farmerIds", "array-contains", user.id));
        const ordersSnap = await getDocs(q);
        let rev = 0;
        let count = 0;
        ordersSnap.forEach(doc => {
          const data = doc.data();
          const farmerItems = data.items.filter((item: any) => item.farmerId === user.id);
          if (farmerItems.length > 0) {
            count++;
            rev += farmerItems.reduce((s: number, i: any) => s + (i.price * i.quantity), 0);
          }
        });
        setStats({ revenue: rev, orders: count });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();

    return () => {
      unsubscribeProducts();
    };
  }, [user]);

  const getProductImage = (name: string, category: string) => {
    const n = name.toLowerCase();
    if (n.includes('milk')) return "https://images.unsplash.com/photo-1550583724-1255818c0533?auto=format&fit=crop&q=80&w=800";
    if (n.includes('tomato')) return "https://images.unsplash.com/photo-1561131245-793083964615?auto=format&fit=crop&q=80&w=800";
    if (n.includes('mango')) return "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800";
    if (n.includes('egg')) return "https://images.unsplash.com/photo-1582722872445-44c5a1c0c8f5?auto=format&fit=crop&q=80&w=800";
    
    const categoryDefaults: Record<string, string> = {
      'Vegetables': "https://images.unsplash.com/photo-1566385101042-1a000c1268c4?auto=format&fit=crop&q=80&w=800",
      'Fruits': "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=800",
      'Dairy': "https://images.unsplash.com/photo-1550583724-1255818c0533?auto=format&fit=crop&q=80&w=800",
      'Grains': "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
    };
    
    return categoryDefaults[category] || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800";
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const p = {
        name: newProduct.name,
        farmerId: user.id,
        farmerName: user.name,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        imageUrl: newProduct.imageUrl || getProductImage(newProduct.name, newProduct.category),
        rating: 5.0,
        organic: true,
        stock: parseInt(newProduct.stock),
        description: "Freshly added premium quality product.",
        createdAt: serverTimestamp()
      };
      
      await addDoc(collection(db, "products"), p);
      setShowAddModal(false);
      setNewProduct({ name: '', price: '', category: 'Vegetables', stock: '', imageUrl: '' });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      const productRef = doc(db, "products", editingProduct.id);
      await updateDoc(productRef, {
        name: editingProduct.name,
        price: editingProduct.price,
        category: editingProduct.category,
        stock: editingProduct.stock,
        imageUrl: editingProduct.imageUrl,
        updatedAt: serverTimestamp()
      });
      setEditingProduct(null);
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await deleteDoc(doc(db, "products", id));
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 bg-brand-primary flex-col p-8 fixed h-full z-30">
        <div className="flex items-center gap-3 mb-10 pb-10 border-b border-white/5">
          <div className="p-2 bg-brand-secondary rounded-xl">
            <LayoutDashboard className="w-6 h-6 text-brand-primary" />
          </div>
          <span className="text-xl font-display font-bold text-white">Agro<span className="text-brand-secondary">Link</span></span>
        </div>

        <nav className="flex-grow space-y-2">
          {[
            { icon: LayoutDashboard, label: "Overview", active: true },
            { icon: Package, label: "Storefront" },
            { icon: TrendingUp, label: "Analytics" },
            { icon: ShoppingBag, label: "Orders" },
            { icon: Settings, label: "Settings" },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-4 py-4 px-6 rounded-2xl transition-all ${
                item.active ? 'bg-brand-secondary text-brand-primary font-bold shadow-xl' : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-10 border-t border-white/5">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 py-4 px-6 text-red-400 hover:bg-red-400/10 rounded-2xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow lg:ml-72 p-6 md:p-12">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold text-brand-primary">Farmer Dashboard</h1>
            <p className="text-gray-400">Welcome back, <span className="font-bold text-brand-primary">{user?.name}</span>. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search metrics..." 
                className="bg-white border rounded-full py-3 pl-12 pr-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all shadow-sm"
              />
            </div>
            <button className="p-4 bg-white border rounded-full relative hover:scale-105 transition-transform shadow-sm">
              <Bell className="w-5 h-5 text-gray-400" />
              <div className="absolute top-3 right-3 w-3 h-3 bg-brand-secondary border-2 border-white rounded-full" />
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="btn-primary"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden md:inline">Add Product</span>
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <StatCard title="Total Revenue" value={`₹ ${stats.revenue.toLocaleString('en-IN')}`} icon={DollarSign} trend="+18.5%" color="bg-brand-secondary" />
          <StatCard title="Total Orders" value={stats.orders.toString()} icon={ShoppingBag} trend="+12.2%" color="bg-blue-500" />
          <StatCard title="Active Listings" value={products.length.toString()} icon={Package} trend="+5%" color="bg-purple-500" />
          <StatCard title="Success Rate" value="99.4%" icon={TrendingUp} trend="+0.5%" color="bg-orange-500" />
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Table */}
          <div className="xl:col-span-2 glass-card p-8 border-white/40 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display font-bold text-xl">Manage Inventory</h3>
              <select className="bg-gray-50 border rounded-lg px-4 py-2 text-sm outline-none">
                <option>Active Products</option>
                <option>Out of Stock</option>
                <option>Pending Approval</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs uppercase font-mono tracking-widest text-gray-400 border-b border-gray-100">
                  <tr>
                    <th className="pb-4 pt-10 font-bold">Product</th>
                    <th className="pb-4 pt-10 font-bold">Category</th>
                    <th className="pb-4 pt-10 font-bold">Price</th>
                    <th className="pb-4 pt-10 font-bold">Stock</th>
                    <th className="pb-4 pt-10 font-bold">Status</th>
                    <th className="pb-4 pt-10 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {products.map((p, i) => (
                    <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="py-6">
                        <div className="flex items-center gap-4">
                          <img src={p.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <p className="font-bold text-brand-primary">{p.name}</p>
                            <p className="text-xs text-gray-400">ID: {p.id.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 text-sm text-gray-500">{p.category}</td>
                      <td className="py-6 font-bold text-brand-primary">₹ {p.price.toLocaleString('en-IN')}</td>
                      <td className="py-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.stock > 10 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {p.stock} Units
                        </span>
                      </td>
                      <td className="py-6">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-brand-secondary" />
                          <span className="text-xs font-medium uppercase tracking-wider">Live</span>
                        </div>
                      </td>
                      <td className="py-6">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setEditingProduct(p)}
                            className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-brand-primary shadow-sm"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-red-500 shadow-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Panels */}
          <div className="space-y-8">
            {/* Delivery Tracking */}
            <div className="glass-dark p-8 overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="font-display font-bold text-xl mb-6">Live Logistic Map</h3>
                <div className="space-y-6">
                  {[
                    { status: 'Order Dispatched', time: '10:30 AM', loc: 'Downtown Valley', active: true },
                    { status: 'Quality Checked', time: '09:00 AM', loc: 'Farm Warehouse', active: false },
                    { status: 'Harvest Complete', time: '05:30 AM', loc: 'Central Acres', active: false },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== 2 && <div className="absolute left-3 top-8 w-0.5 h-10 bg-white/10" />}
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${step.active ? 'bg-brand-secondary' : 'bg-white/10'}`}>
                        {step.active ? <Truck className="w-3 h-3 text-brand-primary" /> : <Clock className="w-3 h-3" />}
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${step.active ? 'text-brand-secondary' : 'text-white'}`}>{step.status}</p>
                        <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase font-mono mt-1">
                          <span>{step.time}</span>
                          <span>●</span>
                          <span className="flex items-center gap-1"><MapPin className="w-2 h-2" /> {step.loc}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all">
                  Open Global Matrix
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-secondary/10 rounded-full blur-3xl" />
            </div>

            {/* AI Insights */}
            <div className="glass-card p-8 border-brand-secondary/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-secondary">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl">AI Insights</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Based on current market trends, your <span className="font-bold text-brand-primary italic">Heirloom Tomatoes</span> are likely to surge in demand. 
                Consider increasing price by <span className="text-green-500 font-bold">5.4%</span> for the weekend peak.
              </p>
              <button className="text-brand-primary font-bold text-sm flex items-center gap-2 hover:translate-x-2 transition-transform">
                Apply Smart Pricing <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[40px] shadow-2xl relative z-60 w-full max-w-xl p-8 md:p-12"
          >
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-display font-black text-brand-primary mb-1">List New Product</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Digital Farmer Marketplace</p>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setIsVoiceActive(true);
                  startListening();
                  setTranscript('');
                }}
                className={`p-4 rounded-2xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-brand-secondary/20 text-brand-primary hover:bg-brand-secondary'}`}
              >
                <Mic className="w-6 h-6" />
              </button>
            </div>

            {isListening && (
              <div className="mb-8 p-6 bg-brand-primary/5 border-2 border-dashed border-brand-secondary/30 rounded-3xl text-center">
                <p className="text-xs font-black text-brand-secondary uppercase tracking-[0.2em] mb-2 animate-pulse">Voice Assistant Listening...</p>
                <p className="text-sm font-bold text-brand-primary italic">"{transcript || 'Try: List 50kg Tomatoes for 30 rupees'}"</p>
              </div>
            )}

            <form onSubmit={handleAddProduct} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Product Name</label>
                <input 
                  required
                  type="text" 
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Price (₹)</label>
                  <input 
                    required
                    type="number" 
                    step="1"
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Initial Stock</label>
                  <input 
                    required
                    type="number" 
                    value={newProduct.stock}
                    onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                    className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Category</label>
                <select 
                  value={newProduct.category}
                  onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium appearance-none"
                >
                  <option>Vegetables</option>
                  <option>Fruits</option>
                  <option>Dairy</option>
                  <option>Grains</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Image URL (Optional)</label>
                <input 
                  type="text" 
                  placeholder="Paste image link here"
                  value={newProduct.imageUrl}
                  onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})}
                  className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                />
              </div>
              
              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 font-bold text-gray-400 hover:text-brand-primary transition-colors">Cancel</button>
                <button type="submit" className="flex-1 btn-primary py-4">Publish Listing</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
            onClick={() => setEditingProduct(null)}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[40px] shadow-2xl relative z-60 w-full max-w-xl p-8 md:p-12 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-3xl font-display font-black text-brand-primary mb-8">Edit Product</h2>
            <form onSubmit={handleUpdateProduct} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Product Name</label>
                <input 
                  required
                  type="text" 
                  value={editingProduct.name}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                  className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Price (₹)</label>
                  <input 
                    required
                    type="number" 
                    value={editingProduct.price}
                    onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                    className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Stock</label>
                  <input 
                    required
                    type="number" 
                    value={editingProduct.stock}
                    onChange={e => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})}
                    className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Category</label>
                <select 
                  value={editingProduct.category}
                  onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                  className="w-full bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium appearance-none"
                >
                  <option>Vegetables</option>
                  <option>Fruits</option>
                  <option>Dairy</option>
                  <option>Grains</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Image URL</label>
                <div className="flex gap-4 items-center">
                  <img src={editingProduct.imageUrl} alt="preview" className="w-16 h-16 rounded-xl object-cover border" />
                  <input 
                    type="text" 
                    placeholder="Enter image URL..."
                    value={editingProduct.imageUrl}
                    onChange={e => setEditingProduct({...editingProduct, imageUrl: e.target.value})}
                    className="flex-1 bg-gray-50 border rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-medium"
                  />
                </div>
                <p className="text-[10px] text-gray-400">Pro tip: Use Unsplash URLs for best results</p>
              </div>
              
              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 py-4 font-bold text-gray-400 hover:text-brand-primary transition-colors">Cancel</button>
                <button type="submit" className="flex-1 btn-primary py-4">Save Changes</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Voice Assistant UI Modal */}
      <VoiceAssistant 
        isActive={isVoiceActive}
        onClose={() => { setIsVoiceActive(false); stopListening(); }}
        transcript={transcript}
        isListening={isListening}
        isSpeaking={isSpeaking}
        currentLang={voiceLang}
        onLangChange={setVoiceLang}
      />
    </div>
  );
}
