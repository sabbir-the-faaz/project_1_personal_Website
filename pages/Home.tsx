
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Zap, ChevronRight, Globe2, BarChart3, Database } from 'lucide-react';
import { STATS, RESEARCH_PROJECTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute min-w-full min-h-full object-cover opacity-[0.15] grayscale"
          >
            <source src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/90 to-surface"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center w-full">
          <div className="lg:col-span-7 space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-3 px-5 py-2 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="p-1 bg-primary/20 rounded-lg">
                <Zap size={14} className="text-primary fill-primary" />
              </div>
              <span className="text-secondary font-black text-[10px] uppercase tracking-[0.2em]">National Energy Transition</span>
            </motion.div>
            
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-7xl md:text-9xl font-black leading-[0.85] text-white tracking-tighter"
              >
                Engineering <br />
                <span className="gradient-text">Sustainability.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-slate-300 max-w-xl leading-relaxed font-medium"
              >
                Dr. Hasan Mahmud leads innovation-driven policies and advanced economic modeling to power the future of Bangladesh's energy sector.
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-5 pt-4"
            >
              <Link to="/research" className="group flex items-center space-x-4 px-10 py-6 bg-primary text-surface rounded-[2rem] font-black transition-all hover:shadow-[0_0_40px_rgba(0,163,255,0.4)] hover:scale-105 active:scale-95">
                <span>Explore Innovation</span>
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="flex items-center space-x-4 px-10 py-6 glass rounded-[2rem] font-black transition-all hover:bg-white/10 hover:scale-105">
                <Download size={20} className="text-secondary" />
                <span className="text-white">Professional CV</span>
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex items-center space-x-12 pt-8 border-t border-white/5"
            >
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-surface bg-slate-800" />
                ))}
              </div>
              <p className="text-sm text-slate-500 font-bold tracking-tight">
                Collaborating with <span className="text-white">Ministry of Power</span> & <span className="text-white">Global Partners</span>
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-tr from-primary/30 to-secondary/20 rounded-[4rem] blur-[80px] opacity-40 animate-pulse" />
              <div className="relative bg-slate-900 rounded-[3.5rem] border border-white/10 p-5 overflow-hidden shadow-2xl">
                <img 
                  src="https://i.imgur.com/0HemqBs.jpeg" 
                  alt="Dr. Hasan Mahmud" 
                  className="w-full aspect-[4/5] object-cover rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute bottom-12 left-10 right-10 p-8 glass rounded-3xl border border-white/10 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="mono text-[10px] text-secondary font-black uppercase tracking-[0.2em]">Director • BEPRC</span>
                    <Globe2 size={16} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-black text-white leading-tight">Ministry of Power & Mineral Resources</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Polish Stats Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={idx} 
                className="glass p-10 rounded-[2.5rem] text-center lg:text-left hover:border-primary/40 transition-all group"
              >
                <div className="flex flex-col">
                  <span className="text-5xl lg:text-7xl font-black text-white mb-2 group-hover:text-primary transition-colors mono tracking-tighter">
                    {stat.value}{stat.suffix}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-black">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Domains Showcase */}
      <section className="py-32 bg-surface/50 backdrop-blur-sm relative border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 text-primary font-black uppercase text-[10px] tracking-widest">
                <div className="w-10 h-px bg-primary/40"></div>
                <span>Technical Leadership</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">Pioneering <span className="text-primary italic">Impact.</span></h2>
            </div>
            <Link to="/research" className="flex items-center space-x-3 px-8 py-4 glass rounded-2xl text-xs font-black text-slate-300 hover:text-white transition-all uppercase tracking-widest group">
              <span>Innovation Hub</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform text-primary" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {RESEARCH_PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div 
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group h-full"
              >
                <Link to={`/research/${project.slug}`} className="block h-full glass rounded-[3rem] overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-3 shadow-xl">
                  <div className="h-64 overflow-hidden relative">
                    <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                    <div className="absolute top-8 left-8">
                      <span className="px-5 py-2 glass border-primary/30 rounded-full text-[10px] font-black uppercase text-primary tracking-widest">
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-10 space-y-6">
                    <h3 className="text-3xl font-black text-white leading-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium line-clamp-3">
                      {project.description}
                    </p>
                    <div className="pt-6 border-t border-white/5 flex items-center text-xs font-black uppercase tracking-widest text-secondary group/btn">
                      <span>View Project Archive</span>
                      <ArrowRight size={16} className="ml-3 transition-transform group-hover/btn:translate-x-1 text-primary" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Vision CTA */}
      <section className="py-40 relative px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto glass rounded-[4rem] p-16 md:p-32 text-center border border-white/10 relative overflow-hidden shadow-[0_0_100px_rgba(0,163,255,0.1)]"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              Ready to Shape the <br />
              <span className="text-secondary italic underline decoration-primary decoration-8 underline-offset-12">Future Economy?</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
              Open to high-impact research partnerships, strategic policy advisory, and leadership roles in sustainable energy infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Link to="/contact" className="flex items-center space-x-4 px-12 py-7 bg-primary text-surface rounded-[2.5rem] font-black text-xl hover:bg-secondary transition-all hover:scale-105 active:scale-95 shadow-2xl">
                <Mail size={26} />
                <span>Initiate Contact</span>
              </Link>
              <button className="flex items-center space-x-4 px-12 py-7 glass rounded-[2.5rem] font-black text-xl hover:bg-white/10 transition-all">
                <BarChart3 size={24} className="text-primary" />
                <span>Research Repository</span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
