import React, { useState, useMemo } from 'react';
import { publicationsData } from '../data';
import PublicationCard from '../components/PublicationCard';

export default function Publications() {
  const [selectedVenue, setSelectedVenue] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const allVenues = useMemo(() => {
    return Array.from(new Set(publicationsData.map(p => p.venue))).sort();
  }, []);

  const allTags = useMemo(() => {
    const tags = new Set();
    publicationsData.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, []);

  const filteredPublications = useMemo(() => {
    return publicationsData.filter(pub => {
      const matchesVenue = selectedVenue === '' || pub.venue === selectedVenue;
      const matchesTag = selectedTag === '' || pub.tags.includes(selectedTag);
      return matchesVenue && matchesTag;
    });
  }, [selectedVenue, selectedTag]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Publications</h1>

        <div className="mb-8 flex flex-wrap gap-4">
          <select
            value={selectedVenue}
            onChange={(e) => setSelectedVenue(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Venues</option>
            {allVenues.map(venue => (
              <option key={venue} value={venue}>{venue}</option>
            ))}
          </select>

          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Tags</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>

          {(selectedVenue || selectedTag) && (
            <button
              onClick={() => {
                setSelectedVenue('');
                setSelectedTag('');
              }}
            	className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Showing {filteredPublications.length} of {publicationsData.length} publications
  	  </p>

      	<div className="space-y-6">
        	{filteredPublications.map(pub => (
          	<PublicationCard key={pub.id} publication={pub} />
        	))}
      	</div>

      	{filteredPublications.length === 0 && (
        	<div className="text-center py-12">
          	<p className="text-gray-500 dark:text-gray-400">No publications found matching your criteria.</p>
        	</div>
      	)}
    	</div>
  	</div>
  );
}