import React from 'react';
import { Project } from '@app-types/index';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded p-4 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <button
          onClick={() => onSelect(project)}
          className="text-primary hover:underline text-sm"
        >
          View Details
        </button>
        {project.repoLink && (
          <a
            href={project.repoLink}
            className="text-primary hover:underline text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
