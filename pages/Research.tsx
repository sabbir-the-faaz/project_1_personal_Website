
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
// Added Database to the imports from lucide-react
import { Search, ArrowRight, Tag, LayoutGrid, Zap, Database } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../constants';

const Research: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = RESEARCH_PROJECTS.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || project.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const filters = ['All', 'Completed', 'Ongoing', 'Pilot'];

  return (
    <div className="pt-24 pb-40 min-h-screen relative">
      {/* Immersive Header Banner */}
      <div className="h-[350px] w-full relative overflow-hidden mb-20">
        <img 
          src="https://i.imgur.com/Th0OGFa.png" 
          alt="Research Landscape" 
          className="w-full h-full object-cover opacity-20 grayscale blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent"></div>
        <div className="absolute inset-0 flex items-end p-20">
            <div className="max-w-7xl mx-auto w-full">
                <header className="space-y-6 max-w-3xl">
                  <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-2xl glass border-primary/20">
                    <Zap size={16} className="text-secondary fill-secondary" />
                    <span className="text-[10px] font-black uppercase text-white tracking-[0.3em]">Scientific Innovation Hub</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
                    National <br />
                    <span className="gradient-text">Innovations.</span>
                  </h1>
                </header>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Advanced Filter Interface */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16 p-10 glass rounded-[3rem] border-white/10 shadow-2xl relative z-10">
            <div className="flex flex-wrap gap-3">
                {filters.map(filter => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all border ${
                            activeFilter === filter 
                            ? 'bg-primary text-surface border-primary shadow-[0_0_20px_rgba(0,163,255,0.4)] scale-105' 
                            : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white border-white/5'
                        }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
            <div className="relative group w-full lg:w-[400px]">
                <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-primary transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search Innovation Archive..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-surface border border-white/10 rounded-[1.5rem] py-5 pl-14 pr-8 text-sm font-bold text-white focus:outline-none focus:border-primary transition-all shadow-inner"
                />
            </div>
        </div>

        {/* Dynamic Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project, idx) => (
                        <motion.div
                            key={project.slug}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                        >
                            <Link 
                                to={`/research/${project.slug}`} 
                                className="group flex flex-col h-full glass rounded-[3.5rem] overflow-hidden hover:border-primary/50 transition-all duration-700 hover:-translate-y-4 shadow-2xl"
                            >
                                <div className="h-72 overflow-hidden relative">
                                    <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70" />
                                    <div className="absolute top-8 right-8">
                                        <div className="px-5 py-2 glass rounded-full border-secondary/30 text-[9px] font-black uppercase text-secondary tracking-[0.3em]">
                                            {project.status}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-12 flex flex-col flex-grow space-y-8">
                                    <h3 className="text-3xl font-black text-white group-hover:text-primary transition-colors leading-tight tracking-tight">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-400 text-base leading-relaxed font-medium line-clamp-3">
                                        {project.description}
                                    </p>
                                    <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                                        <span className="flex items-center space-x-3 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                                            <Tag size={14} className="text-primary fill-primary/10" />
                                            <span className="text-secondary">Technical Pilot</span>
                                        </span>
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-surface transition-all shadow-inner">
                                            <ArrowRight size={22} />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full py-60 text-center">
                        <Database size={64} className="mx-auto text-slate-800 mb-8" />
                        <p className="text-3xl font-black text-slate-600 tracking-tight">No scientific records found.</p>
                        <button onClick={() => { setSearchTerm(''); setActiveFilter('All'); }} className="mt-8 text-primary font-bold hover:underline">Reset Filters</button>
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Research;
