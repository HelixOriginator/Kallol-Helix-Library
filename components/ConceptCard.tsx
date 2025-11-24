import React from 'react';
import { Concept, Category } from '../types';
import { BookOpen, Shield, Cpu, Scale, Brain, Globe, Anchor, Heart, Feather } from 'lucide-react';

interface ConceptCardProps {
  concept: Concept;
}

const getCategoryIcon = (category: Category) => {
  switch (category) {
    case Category.GOVERNANCE: return <Shield className="w-4 h-4" />;
    case Category.TECHNOLOGY: return <Cpu className="w-4 h-4" />;
    case Category.PHILOSOPHY: return <Scale className="w-4 h-4" />;
    case Category.SPIRITUALITY: return <Brain className="w-4 h-4" />; // Metaphorical
    case Category.HISTORY: return <Anchor className="w-4 h-4" />;
    case Category.EDUCATION: return <BookOpen className="w-4 h-4" />;
    case Category.BUSINESS: return <Globe className="w-4 h-4" />;
    case Category.SCIENCE: return <Heart className="w-4 h-4" />;
    case Category.ARTS: return <Feather className="w-4 h-4" />;
    default: return <BookOpen className="w-4 h-4" />;
  }
};

const getCategoryColor = (category: Category) => {
  switch (category) {
    case Category.GOVERNANCE: return 'bg-blue-900/40 text-blue-300 border-blue-700/50';
    case Category.TECHNOLOGY: return 'bg-cyan-900/40 text-cyan-300 border-cyan-700/50';
    case Category.PHILOSOPHY: return 'bg-purple-900/40 text-purple-300 border-purple-700/50';
    case Category.SPIRITUALITY: return 'bg-amber-900/40 text-amber-300 border-amber-700/50';
    case Category.HISTORY: return 'bg-stone-800 text-stone-300 border-stone-600';
    default: return 'bg-slate-800 text-slate-300 border-slate-600';
  }
};

const ConceptCard: React.FC<ConceptCardProps> = ({ concept }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-amber-900/20 backdrop-blur-sm">
      <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-lg border-l border-b text-xs font-medium flex items-center gap-2 ${getCategoryColor(concept.category)}`}>
        {getCategoryIcon(concept.category)}
        {concept.category}
      </div>
      
      <div className="mt-4 mb-3">
        <h3 className="text-xl font-bold text-slate-100 font-serif tracking-wide group-hover:text-amber-400 transition-colors">
          {concept.term}
        </h3>
        {concept.fullName && (
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
            {concept.fullName}
          </p>
        )}
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-4">
        {concept.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {concept.tags.map((tag, idx) => (
          <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ConceptCard;