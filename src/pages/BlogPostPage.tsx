import React from 'react';
import { useParams } from 'react-router-dom';
import { blogPosts } from '@data/blogPosts';

// This component renders a blog post by slug. For now it displays the summary only.
const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return <div className="py-20 text-center">Post not found.</div>;
  }
  return (
    <div className="py-20 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">{post.date}</p>
      <p>{post.summary}</p>
      <p className="mt-8 text-gray-500 text-sm">Full post content coming soon.</p>
    </div>
  );
};

export default BlogPostPage;