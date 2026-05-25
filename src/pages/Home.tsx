import { ArrowRight, Zap, Target, Truck, ShieldCheck, PieChart, ExternalLink, Play, CheckCircle2, Globe, Cpu } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Layout from "../components/Layout";
import { useLanguage } from "../App";

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
  >
    <div className="w-14 h-14 bg-brand-paper rounded-2xl flex items-center justify-center mb-6 text-brand-primary group-hover:bg-brand-secondary transition-colors">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-display font-bold mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const SectionHeading = ({ badge, title, description, light = false }: any) => (
  <div className="text-center max-w-3xl mx-auto mb-16">
    <span className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest ${light ? 'bg-white/10 text-brand-secondary' : 'bg-brand-secondary/20 text-brand-primary'}`}>
      {badge}
    </span>
    <h2 className={`text-4xl md:text-5xl font-display font-bold mt-6 mb-4 ${light ? 'text-white' : 'text-brand-primary'}`}>{title}</h2>
    <p className={`text-lg ${light ? 'text-white/60' : 'text-gray-500'}`}>{description}</p>
  </div>
);

export default function Home() {
  const { t } = useLanguage();
  const featuredProducts = [
    { name: "Hass Avocados", price: "₹1,040", farm: "Napa Valley", emoji: "🥑", tag: "ORGANIC" },
    { name: "Baby Spinach", price: "₹350", farm: "Kent", emoji: "🥬", tag: "PREMIUM" },
    { name: "Raw Wild Honey", price: "₹1,490", farm: "BeeHappy Co.", emoji: "🍯", tag: "AI TRACKED" },
  ];

  return (
    <Layout>
      {/* Hero & Multi-Grid Section */}
      <section className="pt-24 lg:pt-32 min-h-screen bg-gradient-to-br from-white via-bg-paper to-[#F0F2ED]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            
            {/* Left Content Area */}
            <div className="lg:w-2/3 flex flex-col gap-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-6"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 text-brand-secondary text-[10px] font-bold tracking-widest rounded-full w-fit">
                  <span className="animate-pulse">●</span> LIVE MARKET DATA ENABLED
                </div>
                
                <h1 className="text-6xl md:text-8xl font-black leading-[1.05] text-brand-primary tracking-tighter">
                  {t("heroTitle")}
                </h1>
                
                <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
                  {t("heroSubtitle")}
                </p>
                
                <div className="flex flex-wrap gap-4 mt-4">
                  <Link to="/marketplace" className="btn-primary py-5 px-10 rounded-2xl shadow-2xl">
                    {t("exploreMarketplace")} <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/signup" className="btn-secondary py-5 px-10 rounded-2xl">
                    {t("becomeFarmer")}
                  </Link>
                </div>
              </motion.div>

              {/* Product Grid Mockup */}
              <div className="mt-12">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-2xl">Trending Organic Harvest</h3>
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4 rotate-180" />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-brand-secondary flex items-center justify-center text-brand-secondary hover:bg-brand-secondary hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProducts.map((product, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ y: -8 }}
                      className="bg-white p-5 rounded-[32px] shadow-sm border border-gray-100 flex flex-col gap-4 group"
                    >
                      <div className="h-40 bg-bg-paper rounded-2xl overflow-hidden relative flex items-center justify-center">
                        <div className="absolute top-3 left-3 bg-white/90 px-2 py-0.5 rounded text-[10px] font-black text-brand-secondary tracking-widest">{product.tag}</div>
                        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{product.emoji}</span>
                      </div>
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-lg">{product.name}</h4>
                          <span className="text-sm font-black text-brand-secondary">{product.price}</span>
                        </div>
                        <p className="text-xs text-gray-400">Farmed by: John Doe, {product.farm}</p>
                        <div className="flex items-center gap-1 mt-3">
                          <span className="text-yellow-400 text-xs">★★★★★</span>
                          <span className="text-[10px] text-gray-400">(128)</span>
                        </div>
                      </div>
                      <Link to="/marketplace" className="w-full py-3 bg-gray-50 border border-gray-100 rounded-xl text-xs font-bold hover:bg-brand-primary hover:text-white transition-all text-center">
                        Add to Cart
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar Area */}
            <div className="lg:w-1/3 flex flex-col gap-8">
              {/* AI Metrics Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 bg-brand-primary text-white rounded-[40px] flex flex-col gap-8 relative overflow-hidden shadow-2xl"
              >
                <div className="absolute -right-8 -top-8 w-40 h-40 bg-brand-secondary/20 rounded-full blur-3xl"></div>
                
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent">AgroLink AI Core</span>
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-brand-accent rounded-full animate-ping"></div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 relative z-10">
                  <h2 className="text-4xl font-bold tracking-tight text-white/90 italic">Dynamic Pricing</h2>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[10px] text-white/40 uppercase font-black">Market Index:</span>
                    <span className="text-xl font-mono text-brand-accent">+14.2%</span>
                  </div>
                </div>

                <div className="space-y-4 relative z-10">
                  {[
                    { label: "Demand Prediction", status: "High 🔥", opacity: "w-[92%]" },
                    { label: "Route Optimization", status: "Active (96% Eff)", opacity: "w-[85%]" },
                    { label: "Instant Payments", status: "Secured", opacity: "w-[100%]" }
                  ].map((metric, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-white/40">{metric.label}</span>
                        <span>{metric.status}</span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full bg-brand-accent ${metric.opacity}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Feature Highlights */}
              <div className="flex flex-col gap-8 p-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Key Capabilities</h4>
                {[
                  { icon: "🛡️", title: "Traceability", desc: "Scan QR codes for exact soil conditions." },
                  { icon: "🎙️", title: "Voice Listing", desc: "Farmers list products via voice commands." },
                  { icon: "📦", title: "Smart Logistics", desc: "Cold-chain certified real-time sensors." },
                ].map((f, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-gray-100 flex-shrink-0">
                      {f.icon}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-brand-primary">{f.title}</h5>
                      <p className="text-xs text-gray-400 leading-relaxed mt-1">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Weather Widget */}
              <div className="mt-auto p-6 bg-white rounded-[32px] flex items-center justify-between border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">☀️</div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-black tracking-widest">NAPA VALLEY</div>
                    <div className="text-lg font-bold">24°C Sunny</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-brand-secondary font-black tracking-widest leading-none">IDEAL</div>
                  <div className="text-[10px] text-brand-secondary font-black tracking-widest">HARVEST</div>
                  <div className="text-xs text-gray-400 mt-1">Next 48h</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Market Ticker Footer */}
      <footer className="h-14 bg-white border-y border-gray-100 flex items-center overflow-hidden">
        <div className="flex flex-nowrap items-center gap-20 px-10 animate-marquee-fast font-mono text-[10px] font-black tracking-widest text-gray-400 uppercase">
          {[1, 2].map(i => (
            <div key={i} className="flex flex-nowrap items-center gap-20">
              <div className="flex gap-3">WHEAT <span className="text-brand-secondary">₹28,500 (+2.1%)</span></div>
              <div className="flex gap-3">CORN <span className="text-red-500">₹17,450 (-0.8%)</span></div>
              <div className="flex gap-3">ORGANIC HONEY <span className="text-brand-secondary">₹1,520 (+4.5%)</span></div>
              <div className="flex gap-3">SOYBEANS <span className="text-brand-secondary">₹51,600 (+1.2%)</span></div>
              <div className="flex gap-3">NAPA AVOCADO <span className="text-brand-secondary">₹1,040 (STABLE)</span></div>
              <div className="flex gap-3">KENT SPINACH <span className="text-brand-secondary">₹350 (+1.1%)</span></div>
            </div>
          ))}
        </div>
      </footer>
    </Layout>
  );
}
