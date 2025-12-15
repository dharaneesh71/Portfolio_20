import React, { useState, useMemo } from 'react';
import { projectsData } from '../data';
import ProjectCard from '../components/ProjectCard';
import { Search } from 'lucide-react';

export default function Projects() {
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const allTech = useMemo(() => {
    const techSet = new Set();
    projectsData.forEach(p => p.tech.forEach(t => techSet.add(t)));
    return Array.from(techSet).sort();
  }, []);

  const allYears = useMemo(() => {
    const years = Array.from(new Set(projectsData.map(p => p.year))).sort((a, b) => b - a);
    return years;
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter(project => {
      const matchesSearch = search === '' || 
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.summary.toLowerCase().includes(search.toLowerCase()) ||
        project.tech.some(t => t.toLowerCase().includes(search.toLowerCase()));
      
      const matchesTech = selectedTech === '' || project.tech.includes(selectedTech);
      const matchesYear = selectedYear === '' || project.year.toString() === selectedYear;

      return matchesSearch && matchesTech && matchesYear;
    });
  }, [search, selectedTech, selectedYear]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Projects</h1>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Technologies</option>
              {allTech.map(tech => (
                <option key={tech} value={tech}>{tech}</option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Years</option>
              {allYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>

            {(search || selectedTech || selectedYear) && (
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedTech('');
                  setSelectedYear('');
                }}
                className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Showing {filteredProjects.length} of {projectsData.length} projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}