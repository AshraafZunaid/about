import React from 'react';
import { blogPosts } from '@data/blogPosts';

const Blog: React.FC = () => {
  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">Blog & Notes</h2>
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-4 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <h3 className="text-xl font-semibold mb-1">{post.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{post.date}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{post.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;