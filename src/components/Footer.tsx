import { Leaf, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white/90 py-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-4 gap-16 lg:gap-24">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="w-10 h-10 bg-brand-secondary rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform">
              <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              AgroLink <span className="text-brand-secondary">AI</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-white/40 max-w-xs font-medium">
            The future of agriculture is geometric. AI-driven logistics, blockchain tracking, and soil-to-doorstep excellence.
          </p>
          <div className="flex gap-4 mt-8">
            {[Twitter, Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 hover:bg-brand-secondary hover:text-brand-primary rounded-xl flex items-center justify-center transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-8">Intelligence</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/marketplace" className="hover:text-brand-accent transition-colors">Route Optimization</Link></li>
            <li><Link to="/marketplace" className="hover:text-brand-accent transition-colors">Demand Forecasting</Link></li>
            <li><Link to="/marketplace" className="hover:text-brand-accent transition-colors">Neural Pricing</Link></li>
            <li><Link to="/marketplace" className="hover:text-brand-accent transition-colors">Soil Analytics</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-8">Ecosystem</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">Our Mission</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Farmer Network</Link></li>
            <li><Link to="/login" className="hover:text-brand-accent transition-colors">Logistics Hub</Link></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">Case Studies</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-8">Contact Center</h4>
          <ul className="space-y-5 text-sm font-bold">
            <li className="flex items-center gap-4"><Mail className="w-4 h-4 text-brand-accent" /> intel@agrolink.ai</li>
            <li className="flex items-center gap-4"><Phone className="w-4 h-4 text-brand-accent" /> +1 (800) AGRO-CORP</li>
            <li className="flex items-start gap-4 font-mono leading-tight italic">
              <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-1" /> 
              Napa Valley Logistics Center,<br />California, US
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-white/20 uppercase tracking-[0.2em] font-black">
        <p>&copy; 2026 AgroLink AI. Intelligence Applied.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Neural Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Legal Framework</a>
        </div>
      </div>
    </footer>
  );
}
