import React from 'react';
import ThemeToggle from './ThemeToggle';

const NavBar: React.FC = () => {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'pipeline', label: 'CI/CD' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'blog', label: 'Blog' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <a href="#hero" className="font-bold text-lg">DevOps Portfolio</a>
        </div>
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
