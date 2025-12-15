import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Tag } from './ui/Tag';
import { Github, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  const { navigate } = useRouter();

  return (
    // Glassmorphism Container
    <div className="h-full bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-blue-500/50 hover:bg-gray-900/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] flex flex-col">
      
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <span className="text-xs font-mono text-blue-300 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20 whitespace-nowrap ml-2">
          {project.year}
        </span>
      </div>
      
      <p className="text-gray-400 mb-6 line-clamp-3 flex-grow text-sm leading-relaxed">
        {project.summary}
      </p>

      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map(tech => (
            <span key={tech} className="px-2 py-1 text-xs rounded bg-white/5 text-gray-300 border border-white/5">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => navigate(`/projects/${project.id}`)}
          className="flex-1 px-4 py-2 bg-blue-600/90 hover:bg-blue-600 text-white rounded-lg transition-all text-sm font-medium shadow-lg shadow-blue-900/20"
        >
          View Details
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors"
          aria-label="GitHub"
        >
          <Github size={18} />
        </a>
      </div>
    </div>
  );
}