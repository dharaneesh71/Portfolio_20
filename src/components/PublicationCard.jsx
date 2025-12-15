import React, { useState } from 'react';
import { Tag } from './ui/Tag';
import { ExternalLink, ChevronDown, Copy, Check } from 'lucide-react';

export default function PublicationCard({ publication, compact = false }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyBibtex = () => {
    navigator.clipboard.writeText(publication.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (compact) {
    return (
      <div className="bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all">
        <h3 className="text-lg font-bold text-white mb-2">
          {publication.title}
        </h3>
        <p className="text-gray-400 text-xs mb-3 font-mono">
          {publication.venue}, {publication.year}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-xl font-bold text-white flex-1 pr-4">
          {publication.title}
        </h3>
        <span className="text-sm font-mono text-gray-400 whitespace-nowrap">
          {publication.year}
        </span>
      </div>

      <p className="text-blue-300 text-sm mb-3 italic">
        {publication.authors.join(', ')}
      </p>

      <p className="text-gray-300 font-medium mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-purple-500"></span>
        {publication.venue}
      </p>

      <div className="mb-5">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-gray-400 hover:text-white text-sm flex items-center gap-1 transition-colors"
        >
          {expanded ? 'Hide' : 'Read'} Abstract
          <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
        {expanded && (
          <div className="mt-3 p-4 bg-black/20 rounded-xl border border-white/5">
            <p className="text-gray-300 text-sm leading-relaxed">
              {publication.abstract}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
        {publication.link && (
          <a
            href={publication.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-blue-600/20 text-blue-300 border border-blue-500/30 rounded-lg hover:bg-blue-600/30 transition-colors text-sm flex items-center gap-2"
          >
            <ExternalLink size={14} />
            Paper
          </a>
        )}
        <button
          onClick={copyBibtex}
          className="px-3 py-1.5 bg-white/5 text-gray-300 border border-white/10 rounded-lg hover:bg-white/10 transition-colors text-sm flex items-center gap-2"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'BibTeX'}
        </button>
      </div>
    </div>
  );
}