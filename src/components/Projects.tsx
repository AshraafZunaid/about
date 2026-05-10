import React, { useState } from 'react';
import { projects } from '@data/projects';
import { Project } from '@app-types/index';
import ProjectCard from './ProjectCard';

const getCategories = () => {
  const categories = new Set<string>();
  projects.forEach((p) => p.tags.forEach((tag) => categories.add(tag)));
  return Array.from(categories);
};

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = getCategories();

  const filteredProjects = selectedCategory
    ? projects.filter((p) => p.tags.includes(selectedCategory))
    : projects;

  const handleSelect = (project: Project) => {
    alert(project.caseStudy || 'No case study available yet.');
  };

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-4 text-center">Projects</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1 border rounded text-sm ${
              selectedCategory === null
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 border rounded text-sm ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={handleSelect} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
