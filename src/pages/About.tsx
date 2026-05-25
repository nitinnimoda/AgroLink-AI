import Layout from "../components/Layout";
import { motion } from "motion/react";
import { ArrowUpRight, Globe, Target, Award, Users } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <div className="bg-brand-primary h-[60vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1595273670150-db0a3d39074f?auto=format&fit=crop&q=80&w=2000" 
            alt="Farm Sunrise" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-brand-secondary font-mono text-sm tracking-[0.3em] uppercase mb-6 block font-bold">The Core Mission</span>
            <h1 className="text-6xl md:text-8xl font-display font-black text-white leading-tight">
              Transparent.<br />
              Digital.<br />
              <span className="text-brand-secondary">Organic.</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold text-brand-primary mb-8 tracking-tight">We're bridging the gap between futuristic tech and ancestral farming.</h2>
            <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
              AgroLink AI started in a small local farm with a big problem: the price gap. 
              Consumers pay too much for "organic" labels, while farmers receive too little for their hard work. 
              We've engineered a solution that uses AI to eliminate the middleman completely.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8">
              {[
                { title: "2024", sub: "Founded" },
                { title: "50k+", sub: "Deliveries" },
                { title: "1.2k", sub: "Farmers" },
                { title: "98%", sub: "Satisfaction" },
              ].map((stat, i) => (
                <div key={i} className="border-l-2 border-brand-secondary pl-6">
                  <h4 className="text-3xl font-display font-black text-brand-primary">{stat.title}</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-gray-400">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <img 
              src="https://images.unsplash.com/photo-1524486361537-8ad155027144?auto=format&fit=crop&q=80&w=1000" 
              alt="Organic Harvest" 
              className="rounded-[60px] shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-secondary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-primary/5 rounded-full blur-2xl z-0" />
          </div>
        </div>
      </section>

      <section className="bg-brand-primary py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
             <span className="text-brand-secondary font-mono text-sm tracking-[0.3em] uppercase mb-6 block font-bold">Our Pillars</span>
             <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight leading-none italic">The code we live by.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Globe, t: "Radical Transparency", d: "Every harvest is logged on our blockchain nodes for full public audit." },
              { icon: Target, t: "Efficiency First", d: "AI routing reduces food waste by 60% compared to traditional retail." },
              { icon: Award, t: "Premium Quality", d: "We partner only with verified organic estates ensuring highest nutrient density." },
            ].map((p, i) => (
              <div key={i} className="group cursor-default">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-secondary mb-8 group-hover:scale-110 transition-transform duration-500">
                  <p.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4">{p.t}</h3>
                <p className="text-white/40 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container text-center py-40">
        <h2 className="text-5xl md:text-8xl font-display font-black text-brand-primary mb-12 tracking-tighter italic">Join the evolution.</h2>
        <a href="#" className="inline-flex items-center gap-4 text-2xl font-bold border-b-4 border-brand-secondary pb-4 hover:tracking-widest transition-all">
          View Open Ecosystem Roles <ArrowUpRight className="w-8 h-8 text-brand-secondary" />
        </a>
      </section>
    </Layout>
  );
}
