import React from 'react';
import { useRouter, Link } from '../context/RouterContext';
import { projectsData } from '../data';
import { Badge } from '../components/ui/Badge';
import { Github } from 'lucide-react';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { route } = useRouter();
  const projectId = route.split('/').pop();
  const project = projectsData.find(p => p.id === projectId);

  if (!project) {
    return <NotFound />;
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* BREADCRUMBS */}
        <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          <Link to="/projects" className="hover:text-blue-600 dark:hover:text-blue-400">Projects</Link>
          <span className="mx-2">/</span>
          <span>{project.title}</span>
        </div>

        {/* HEADER */}
        <div className="mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{project.title}</h1>
            <span className="text-lg text-gray-500 dark:text-gray-400">{project.year}</span>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">{project.summary}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map(tech => (
              <Badge key={tech} variant="primary">{tech}</Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <Github size={18} />
              View on GitHub
            </a>
          </div>
        </div>

        {/* --- CONTENT SECTIONS --- */}
        <div className="space-y-8">
          
          {/* Problem Section */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Problem</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project.problem}</p>
          </section>

          {/* Solution Section */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Solution</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project.solution}</p>
          </section>

          {/* Impact & Results Section */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Impact & Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.impact.map((impact, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                    ✓
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">{impact}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Lessons Learned Section */}
          {project.lessons && (
            <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Lessons Learned</h2>
              <ul className="space-y-2">
                {project.lessons.map((lesson, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* My Role Section */}
          <section className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">My Role</h3>
            <p className="text-gray-700 dark:text-gray-300">{project.role}</p>
          </section>

        </div>
      </div>
    </div>
  );
}