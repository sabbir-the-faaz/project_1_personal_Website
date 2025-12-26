
import React from 'react';
import { Mail, Phone, MapPin, Send, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20 text-center">
            <h1 className="text-5xl font-black text-white mb-6">Let's <span className="text-primary">Collaborate.</span></h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Whether you're looking for research insights, policy consultation, or general energy inquiries, I'm here to connect.
            </p>
        </header>

        <div className="grid md:grid-cols-2 gap-20">
            <div className="space-y-12">
                <div className="space-y-8">
                    <h2 className="text-3xl font-bold text-white">Direct Channels</h2>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-6 group">
                            <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-all">
                                <Mail size={24} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">Email</p>
                                <p className="text-xl font-bold text-white hover:text-primary transition-colors cursor-pointer">hmplus02@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-6 group">
                            <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all">
                                <Phone size={24} className="text-emerald-500" />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">Cell</p>
                                <p className="text-xl font-bold text-white">+880 1712 068754</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-6 group">
                            <div className="p-4 bg-slate-800 rounded-2xl border border-white/5">
                                <MapPin size={24} className="text-slate-400" />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">Location</p>
                                <p className="text-xl font-bold text-white">Dhaka, Bangladesh</p>
                                <p className="text-slate-400 font-medium">Director, BEPRC</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-10 bg-card rounded-[3rem] border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Globe size={120} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 relative z-10">Office Hours</h3>
                    <p className="text-slate-400 leading-relaxed mb-6 relative z-10">
                        I am typically available at the Bangladesh Energy and Power Research Council during standard working hours (GMT+6).
                    </p>
                    <div className="flex items-center space-x-2 text-primary font-bold">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        <span>Available Now</span>
                    </div>
                </div>
            </div>

            <form className="bg-card p-12 rounded-[3.5rem] border border-white/5 shadow-2xl space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                        <input 
                            type="text" 
                            className="w-full bg-surface border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-primary/50 transition-all shadow-inner"
                            placeholder="John Doe"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full bg-surface border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-primary/50 transition-all shadow-inner"
                            placeholder="john@example.com"
                        />
                    </div>
                </div>
                <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Topic</label>
                    <select className="w-full bg-surface border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-primary/50 transition-all shadow-inner appearance-none">
                        <option>Research Collaboration</option>
                        <option>Policy Advisory</option>
                        <option>Speaking Engagement</option>
                        <option>Other Inquiry</option>
                    </select>
                </div>
                <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Your Message</label>
                    <textarea 
                        rows={6} 
                        className="w-full bg-surface border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-primary/50 transition-all shadow-inner resize-none"
                        placeholder="How can I help you today?"
                    ></textarea>
                </div>
                <button className="w-full flex items-center justify-center space-x-4 py-5 bg-primary text-slate-900 rounded-2xl font-black text-xl transition-all transform hover:-translate-y-1 hover:shadow-2xl active:scale-95 group">
                    <span>Send Inquiry</span>
                    <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
                <p className="text-center text-xs text-slate-500">
                    Secure & Private: Your data will be used solely to respond to your inquiry.
                </p>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
