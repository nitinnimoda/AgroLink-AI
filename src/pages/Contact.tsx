import Layout from "../components/Layout";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowUpRight, Plus } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <div className="bg-brand-primary pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl md:text-8xl font-display font-black text-brand-secondary tracking-tighter leading-none mb-8">
            Connect with <br />
            <span className="text-white italic">the Source.</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl font-medium tracking-tight uppercase">
            Whether you're a farmer looking to automate or a consumer wanting fresher food, our signal is always active.
          </p>
        </div>
      </div>

      <section className="section-container -mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-card p-8 md:p-16 shadow-2xl">
            <h2 className="text-3xl font-display font-bold mb-10 text-brand-primary">Dispatch Message</h2>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">Identity</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-brand-primary/20 transition-all font-medium" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">Communication Node</label>
                  <input type="email" placeholder="email@server.com" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-brand-primary/20 transition-all font-medium" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">Subject</label>
                <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-brand-primary/20 transition-all font-medium appearance-none">
                  <option>Partnership Inquiry</option>
                  <option>Support Request</option>
                  <option>Press & Media</option>
                  <option>Investor Relations</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">Data Payload</label>
                <textarea rows={6} placeholder="Type your message..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-brand-primary/20 transition-all font-medium resize-none" />
              </div>
              <button className="btn-primary py-5 px-10 text-lg group">
                Transmit Message <Send className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="glass-dark p-10 text-white">
              <h3 className="font-display font-bold text-xl mb-8 flex items-center gap-3">
                <MessageCircle className="text-brand-secondary" /> Direct Lines
              </h3>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-secondary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/30 mb-1">Electronic Mail</h4>
                    <p className="text-sm font-bold">connect@agrolink.ai</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-secondary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/30 mb-1">Voice Relay</h4>
                    <p className="text-sm font-bold">+1 (555) 424-7624</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-secondary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/30 mb-1">Physical Node</h4>
                    <p className="text-sm font-bold leading-relaxed">
                      Silicon Plains Innovation Hub,<br />Suite 800, CA 94043
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 overflow-hidden relative group cursor-pointer">
              <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-5 transition-opacity" />
              <div className="relative z-10">
                <h3 className="font-display font-black text-4xl mb-4 italic leading-none">Vist Our <br />HQs.</h3>
                <p className="text-sm text-gray-500 mb-8">Schedule a neural tour of our robotic fulfillment centers.</p>
                <div className="aspect-square bg-gray-100 rounded-3xl relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                    alt="Headquarters" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-primary/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl">
                      <ArrowUpRight className="text-brand-primary" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-container pb-40">
        <div className="max-w-2xl mx-auto space-y-12">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-black uppercase tracking-tighter">Common Queries</h2>
          </div>
          {[
            { q: "How does the AI dynamic pricing work?", a: "Our algorithm monitors real-time harvest levels vs consumer demand across a 50-mile radius to ensure farmers get top dollar and consumers save money." },
            { q: "Can I cancel my subscription?", a: "Yes, you can pause or deactivate your 'Organic Loop' subscription anytime through the customer command center." },
            { q: "What is your carbon footprint?", a: "Zero. Our entire logistics fleet is fully electrified and powered by solar farms at our fulfillment nodes." },
          ].map((faq, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="flex items-center justify-between border-b border-gray-100 pb-6 group-hover:border-brand-primary transition-all">
                <h3 className="text-xl font-display font-bold text-gray-400 group-hover:text-brand-primary transition-all pr-8 italic">{faq.q}</h3>
                <Plus className="w-5 h-5 text-gray-400 group-hover:text-brand-primary group-hover:rotate-90 transition-all shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
