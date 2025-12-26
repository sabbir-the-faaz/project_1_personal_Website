
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, ShieldCheck, Database, Layout, Share2 } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../constants';

const ResearchDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = RESEARCH_PROJECTS.find(p => p.slug === slug);

  if (!project) return <Navigate to="/research" />;

  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <Link to="/research" className="inline-flex items-center space-x-2 text-slate-400 hover:text-primary font-bold mb-12 transition-colors">
            <ArrowLeft size={20} />
            <span>Back to Innovations</span>
        </Link>

        <header className="mb-16">
            <div className="flex items-center space-x-3 mb-6">
                <span className="px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest rounded-full">
                    {project.status}
                </span>
                <span className="text-slate-500 font-medium">• Energy Research</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
                {project.title}
            </h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-8 border-y border-white/10">
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center space-x-2">
                        <Clock size={12} />
                        <span>Timeline</span>
                    </p>
                    <p className="text-lg font-bold text-white">2023 - 2025</p>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center space-x-2">
                        <ShieldCheck size={12} />
                        <span>Institution</span>
                    </p>
                    <p className="text-lg font-bold text-white">BEPRC</p>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center space-x-2">
                        <Database size={12} />
                        <span>Focus</span>
                    </p>
                    <p className="text-lg font-bold text-white">Renewables</p>
                </div>
            </div>
        </header>

        <div className="relative h-[500px] mb-16 rounded-[3rem] overflow-hidden group">
            <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/50 to-transparent"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2 space-y-10">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Executive Summary</h2>
                    <p className="text-xl text-slate-300 leading-relaxed font-light">
                        {project.longDescription}
                    </p>
                </div>
                
                <div className="p-8 bg-card rounded-3xl border border-white/5 space-y-6">
                    <h2 className="text-2xl font-bold text-white">Key Impact</h2>
                    <ul className="space-y-4">
                        {[
                            'Significant reduction in carbon intensity for industrial applications.',
                            'Optimized load-balancing protocols for national grid stabilization.',
                            'Data-driven policy recommendations for governmental oversight.'
                        ].map((impact, i) => (
                            <li key={i} className="flex items-start space-x-3 text-slate-400">
                                <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                                <span className="text-base leading-relaxed">{impact}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="space-y-8">
                <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
                    <h3 className="text-xl font-bold text-white mb-6">Connect</h3>
                    <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                        Interested in learning more about this specific research or its underlying data?
                    </p>
                    <Link to="/contact" className="block w-full text-center py-4 bg-primary text-slate-900 font-bold rounded-2xl hover:bg-white transition-all transform hover:-translate-y-1">
                        Inquire Details
                    </Link>
                </div>

                <div className="bg-card p-8 rounded-3xl border border-white/5">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                        <Share2 size={20} className="text-slate-500" />
                        <span>Spread the Word</span>
                    </h3>
                    <div className="flex gap-4">
                        <button className="flex-1 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">LinkedIn</span>
                        </button>
                        <button className="flex-1 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Twitter</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchDetail;
