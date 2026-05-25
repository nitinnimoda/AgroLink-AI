import { 
  Users, ShoppingCart, TrendingUp, AlertTriangle, 
  CheckCircle2, XCircle, Search, Calendar, Filter, 
  Map as MapIcon, ShieldAlert, Activity, ArrowUpRight,
  Database, Zap, Lock
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../App";

const AdminStat = ({ label, value, trend, icon: Icon }: any) => (
  <div className="bg-[#151515] border border-white/5 p-6 rounded-2xl group hover:border-brand-secondary/50 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-white/5 rounded-xl text-brand-secondary group-hover:bg-brand-secondary group-hover:text-brand-primary transition-all">
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-mono font-bold text-green-500">{trend}</span>
    </div>
    <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-white/30 block mb-1">{label}</span>
    <span className="text-3xl font-display font-black text-white">{value}</span>
  </div>
);

export default function AdminPanel() {
  const { logout } = useAuth();

  const mockUsers = [
    { name: "John Farmer", email: "john@farm.com", role: "Farmer", status: "Verified", joined: "2026-04-12" },
    { name: "Sarah Customer", email: "sarah@mail.com", role: "Customer", status: "Active", joined: "2026-05-01" },
    { name: "Mike Orchard", email: "mike@fruit.ai", role: "Farmer", status: "Pending", joined: "2026-05-10" },
    { name: "Anna Dev", email: "anna@agro.ai", role: "Admin", status: "Root", joined: "2025-12-20" },
  ];

  const pendingApprovals = [
    { product: "Wild Mountain Honey", farmer: "Hillside Apiary", price: "₹3,500", date: "2 Hours ago" },
    { product: "Purple Organic Carrots", farmer: "Root Master", price: "₹280", date: "5 Hours ago" },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex">
      {/* Sidebar - Slim for Admin */}
      <aside className="w-20 lg:w-64 border-r border-white/5 bg-[#0D0D0D] flex flex-col items-center lg:items-start py-8 transition-all">
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-secondary rounded-xl flex items-center justify-center text-brand-primary">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <span className="hidden lg:block font-display font-black text-xl tracking-tighter">AGRO<span className="text-brand-secondary">CONTROL</span></span>
        </div>

        <nav className="w-full space-y-1 px-4">
          {[
            { icon: Activity, label: "Network Activity", active: true },
            { icon: Users, label: "User Directory" },
            { icon: Database, label: "Global Catalog" },
            { icon: Lock, label: "Access Control" },
            { icon: Zap, label: "Fraud Engine" },
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${item.active ? 'bg-white/5 text-brand-secondary border border-white/5 shadow-[0_0_20px_rgba(197,224,99,0.1)]' : 'text-white/30 hover:text-white hover:bg-white/5'}`}>
              <item.icon className="w-5 h-5" />
              <span className="hidden lg:block text-xs font-mono font-bold uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto w-full px-4 pt-10 border-t border-white/5">
          <button onClick={logout} className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
            <XCircle className="w-5 h-5" />
            <span className="hidden lg:block text-xs font-mono font-bold uppercase tracking-widest">Shutdown Session</span>
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-grow p-4 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-display font-black tracking-tight">System Architecture Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-[10px] font-mono text-brand-secondary bg-brand-secondary/10 px-3 py-1 rounded-full border border-brand-secondary/20 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse" /> Live Stream
              </span>
              <span className="text-white/30 text-xs font-mono">Timestamp: 2026.05.12 17:23:07_UTC</span>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="bg-white/5 border border-white/10 hover:border-brand-secondary/50 transition-all p-4 rounded-xl flex items-center gap-3">
              <Calendar className="w-4 h-4 text-brand-secondary" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">Global Export</span>
            </button>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
              <img src="https://ui-avatars.com/api/?name=Admin&background=1A3A32&color=C5E063" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* Real-time Ticks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <AdminStat label="Authorized Households" value="128,402" trend="+4.2%" icon={Users} />
          <AdminStat label="Network Throughput" value="1.4TB/s" trend="+0.8%" icon={Activity} />
          <AdminStat label="Total Ecosystem GMV" value="₹425M" trend="+12.4%" icon={TrendingUp} />
          <AdminStat label="Fraud Interceptions" value="42" trend="-15%" icon={ShieldAlert} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* User Management */}
          <div className="bg-[#111] border border-white/5 rounded-[32px] p-10">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <Users className="text-brand-secondary" />
                <h3 className="font-display font-bold text-xl uppercase tracking-widest">User Directory</h3>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="text" placeholder="Filter UID..." className="bg-black/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs font-mono outline-none focus:border-brand-secondary/50" />
              </div>
            </div>
            
            <div className="space-y-4">
              {mockUsers.map((u, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-transparent hover:border-white/10 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center border border-white/5 font-mono text-[10px]">0{i+1}</div>
                    <div>
                      <p className="font-bold text-sm tracking-tight">{u.name}</p>
                      <p className="text-[10px] font-mono text-white/30 uppercase">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="hidden md:block">
                      <p className="text-[10px] font-mono text-white/30 uppercase mb-1">Authorization</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest ${u.role === 'Farmer' ? 'bg-orange-500/10 text-orange-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        {u.role}
                      </span>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-black rounded-lg border border-white/5 hover:text-brand-secondary transition-colors"><Search className="w-3 h-3" /></button>
                      <button className="p-2 bg-black rounded-lg border border-white/5 hover:text-red-500 transition-colors"><XCircle className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 border border-dashed border-white/10 rounded-2xl text-[10px] font-mono uppercase tracking-[0.3em] text-white/30 hover:text-white hover:border-white/30 transition-all">
              Load Additional Identities
            </button>
          </div>

          <div className="space-y-8">
            {/* Approval Queue */}
            <div className="bg-[#111] border border-white/5 rounded-[32px] p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Database className="text-brand-secondary" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-widest">Pending Approvals</h3>
                </div>
                <span className="text-[10px] font-mono font-bold bg-white/5 px-3 py-1 rounded tracking-widest">QC REQUIRED</span>
              </div>
              <div className="space-y-6">
                {pendingApprovals.map((p, i) => (
                  <div key={i} className="group relative">
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold tracking-tight">{p.product}</p>
                          <p className="text-xs text-white/30 italic">By {p.farmer}</p>
                        </div>
                        <span className="text-lg font-display font-black text-brand-secondary">{p.price}</span>
                      </div>
                      <div className="flex gap-3">
                        <button className="flex-1 bg-brand-secondary text-brand-primary py-2.5 rounded-xl text-[10px] font-mono font-black uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-3 h-3" /> Approve
                        </button>
                        <button className="px-4 border border-white/10 rounded-xl hover:bg-white/5 transition-all">
                          <AlertTriangle className="w-4 h-4 text-orange-400" />
                        </button>
                      </div>
                    </div>
                    {i !== pendingApprovals.length - 1 && <div className="mt-6 border-b border-white/5" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Fraud Alerts */}
            <div className="bg-red-500/5 border border-red-500/20 rounded-[32px] p-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="text-red-500 animate-pulse" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-widest text-red-500">Threat Mitigation</h3>
                </div>
              </div>
              <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20 text-xs font-mono leading-relaxed text-red-400/80">
                <div className="flex items-center gap-2 mb-2 text-red-500 font-bold">
                  <div className="w-1 h-1 rounded-full bg-red-500" />
                  CRITICAL ALERT
                </div>
                Detected atypical login pattern from UID: 4859-AGRO. 
                IP: 192.x.x.x. Auto-lock protocol engaged. Review logs immediately.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
