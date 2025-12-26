
import React from 'react';
import { motion } from 'framer-motion';
import { 
    Calendar, GraduationCap, Briefcase, 
    BookOpen, Terminal, CheckCircle2, MapPin, Globe2, Layers, Cpu, Award 
} from 'lucide-react';
import { TIMELINE, SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-40 relative min-h-screen">
      {/* Immersive Header */}
      <div className="h-[450px] w-full relative overflow-hidden mb-24">
        <img 
          src="https://i.imgur.com/du9IEPR.jpeg" 
          alt="Professional Header" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-2xl glass border-primary/20">
                        <Award size={18} className="text-secondary" />
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white">Distinguished Career</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-none">
                        Dr. Hasan <span className="text-primary italic">Mahmud.</span>
                    </h1>
                </motion.div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-24 items-start">
            
            {/* Sidebar: Identity Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-10">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass p-8 rounded-[3.5rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Cpu size={120} className="text-primary" />
                    </div>
                    
                    <div className="relative mb-10 group">
                        <div className="absolute -inset-2 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
                        <img 
                            src="https://i.imgur.com/0HemqBs.jpeg" 
                            alt="Profile" 
                            className="w-full aspect-square object-cover rounded-[2rem] transition-all duration-700 shadow-2xl group-hover:grayscale-0 grayscale relative z-10"
                        />
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex items-center space-x-5 p-5 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                            <div className="p-3 bg-secondary/10 rounded-2xl">
                                <MapPin size={22} className="text-secondary" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Primary Base</p>
                                <p className="text-lg font-bold text-white tracking-tight">Dhaka, Bangladesh</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-5 p-5 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                            <div className="p-3 bg-primary/10 rounded-2xl">
                                <Layers size={22} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Institutional Role</p>
                                <p className="text-lg font-bold text-white tracking-tight">Director, BEPRC</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-10 rounded-[3.5rem] bg-slate-900/40 border border-white/5 space-y-10"
                >
                    <h3 className="text-2xl font-black text-white flex items-center space-x-4">
                        <Terminal size={26} className="text-secondary" />
                        <span>Core Mastery</span>
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {['VEDA-TIMES Modeling', 'Sustainability Economics', 'Energy Policy Frameworks', 'Carbon Market Pathways', 'Drilling Engineering'].map((item) => (
                            <div key={item} className="flex items-center space-x-4 px-5 py-4 rounded-2xl bg-white/5 text-[11px] font-black uppercase tracking-[0.1em] text-slate-400 group hover:text-white hover:bg-white/10 transition-all">
                                <CheckCircle2 size={18} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Main Content: Bio & Journey */}
            <div className="lg:col-span-8 space-y-32">
                <motion.section 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-10"
                >
                    <div className="space-y-4">
                        <h2 className="text-5xl font-black text-white tracking-tighter">Strategic <span className="text-primary italic">Expertise.</span></h2>
                        <div className="h-2 w-32 bg-secondary rounded-full" />
                    </div>
                    <p className="text-2xl text-slate-300 leading-[1.6] font-medium tracking-tight">
                        An internationally recognized energy policy researcher with over 15 years of interdisciplinary leadership across government agencies and world-class research institutions.
                    </p>
                    <p className="text-lg text-slate-400 leading-relaxed font-medium">
                        At the intersection of engineering rigor and economic foresight, I direct innovation efforts at the Bangladesh Energy and Power Research Council. My work focuses on constructing long-term analytical frameworks that enable rapid energy transition while maintaining national grid security.
                    </p>
                </motion.section>

                {/* Professional History */}
                <section>
                    <div className="flex items-center space-x-5 mb-16">
                        <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            <Briefcase size={32} className="text-primary" />
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-tighter">Professional Journey</h2>
                    </div>

                    <div className="space-y-16 relative pl-10 border-l-2 border-slate-800">
                        {TIMELINE.filter(t => t.type === 'experience').map((exp, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                key={exp.id} 
                                className="relative"
                            >
                                <div className="absolute left-[-51px] top-2 w-10 h-10 rounded-2xl bg-surface border-4 border-secondary flex items-center justify-center shadow-[0_0_30px_rgba(255,199,0,0.3)]">
                                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                </div>
                                <div className="space-y-6 group">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <h3 className="text-3xl font-black text-white group-hover:text-primary transition-colors tracking-tight">{exp.title}</h3>
                                        <span className="mono text-xs font-black text-secondary px-5 py-2 bg-secondary/10 rounded-xl border border-secondary/20 uppercase tracking-widest">{exp.period}</span>
                                    </div>
                                    <p className="text-xl font-bold text-slate-400 group-hover:text-slate-200 transition-colors">{exp.organization}</p>
                                    <ul className="space-y-5">
                                        {exp.description.map((line, i) => (
                                            <li key={i} className="text-slate-500 text-base leading-relaxed flex items-start space-x-5 group/item">
                                                <span className="w-2 h-2 rounded-full bg-slate-800 mt-2.5 flex-shrink-0 group-hover/item:bg-primary transition-colors" />
                                                <span className="group-hover/item:text-slate-300 transition-colors">{line}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Technical Index */}
                <section>
                    <div className="flex items-center space-x-5 mb-16">
                        <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                            <Terminal size={32} className="text-secondary" />
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-tighter">Technical Index</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                        {SKILLS.map((skill, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                key={skill.name} 
                                className="space-y-5"
                            >
                                <div className="flex justify-between items-end px-1">
                                    <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">{skill.name}</span>
                                    <span className="mono text-xs text-primary font-black">{skill.level}%</span>
                                </div>
                                <div className="h-3 bg-slate-900 rounded-full overflow-hidden border border-white/5 p-1 shadow-inner">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(0,163,255,0.4)]"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
