
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, BookOpen, Quote, FileText, Bookmark, Search, Layers } from 'lucide-react';
import { PUBLICATIONS } from '../constants';

const Publications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPublications = PUBLICATIONS.filter(pub => {
    const matchesFilter = activeFilter === 'All' || pub.type === activeFilter;
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.journal?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = ['All', 'Journal', 'Book Chapter', 'Conference'];

  return (
    <div className="pt-24 pb-40 bg-surface min-h-screen relative">
       {/* Decorative Header Banner */}
       <div className="h-[350px] w-full relative overflow-hidden mb-20">
        <img 
          src="https://i.imgur.com/74atleo.png" 
          alt="Scientific Archive" 
          className="w-full h-full object-cover opacity-15 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-20">
            <div className="max-w-7xl mx-auto">
                <header className="space-y-4">
                    <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-2xl glass border-secondary/20">
                        <Bookmark size={18} className="text-secondary" />
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white">Peer-Reviewed Archive</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter">Scientific <span className="text-primary italic">Legacy.</span></h1>
                </header>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Fast Filter UI */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 p-8 glass rounded-[2.5rem] border-white/10 shadow-2xl relative z-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  activeFilter === cat 
                  ? 'bg-primary text-surface border-primary shadow-[0_0_15px_rgba(0,163,255,0.3)]' 
                  : 'bg-white/5 text-slate-500 hover:bg-white/10 border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative group w-full lg:w-[350px]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-hover:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Filter by title, author or journal..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface/50 border border-white/10 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-bold text-white focus:outline-none focus:border-primary transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredPublications.map((pub, idx) => (
                <motion.div 
                    key={pub.id} 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group relative glass p-10 md:p-14 rounded-[3.5rem] border-white/10 hover:border-primary/30 transition-all duration-500 shadow-2xl overflow-hidden"
                >
                    {/* Background Index Number */}
                    <div className="absolute top-8 right-12 text-white text-8xl font-black opacity-[0.02] select-none group-hover:opacity-[0.06] transition-opacity mono italic leading-none">
                        {String(idx + 1).padStart(2, '0')}
                    </div>

                    <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                        <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:text-surface transition-all shadow-xl">
                            {pub.type === 'Book Chapter' ? <BookOpen size={28} /> : (pub.type === 'Conference' ? <Layers size={28} /> : <Quote size={28} />)}
                        </div>
                        <div className="flex-grow space-y-5">
                            <div className="flex items-center space-x-4">
                                <span className="px-4 py-1.5 glass rounded-xl text-[9px] font-black uppercase tracking-[0.2em] text-secondary border-secondary/20">
                                    {pub.type}
                                </span>
                                <span className="text-sm font-black text-primary mono tracking-tighter">{pub.year}</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-primary transition-colors leading-tight tracking-tight max-w-3xl">
                                {pub.title}
                            </h3>
                            <p className="text-lg text-slate-300 font-semibold leading-relaxed max-w-2xl italic">
                                {pub.authors}
                            </p>
                            <div className="flex flex-wrap gap-6 items-center pt-2">
                                <div className="flex items-center space-x-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
                                    <FileText size={16} className="text-secondary" />
                                    <span className="max-w-[300px] truncate md:max-w-none">{pub.journal}</span>
                                </div>
                            </div>
                            
                            {pub.url && pub.url !== '#' && (
                                <div className="pt-6 border-t border-white/5 mt-6">
                                    <a 
                                        href={pub.url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center space-x-4 px-8 py-4 bg-primary text-surface rounded-[1.25rem] font-black text-sm hover:bg-secondary hover:shadow-[0_0_20px_rgba(255,199,0,0.3)] transition-all shadow-xl active:scale-95"
                                    >
                                        <span>Full Access</span>
                                        <ExternalLink size={18} />
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredPublications.length === 0 && (
            <div className="text-center py-20 bg-slate-900/50 rounded-[3rem] border border-dashed border-white/10">
              <p className="text-2xl font-black text-slate-600">No publications match your search.</p>
              <button onClick={() => { setSearchTerm(''); setActiveFilter('All'); }} className="mt-4 text-primary font-bold hover:underline">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Publications;
