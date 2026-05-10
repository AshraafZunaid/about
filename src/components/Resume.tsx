import React from 'react';
import resumeMarkdown from '@data/resume.md?raw';

type ResumeBlock =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullet'; text: string };

const parseResume = (markdown: string): ResumeBlock[] =>
  markdown
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const heading = line.match(/^(#{1,3})\s+(.*)$/);
      if (heading) {
        return {
          type: 'heading',
          level: heading[1].length,
          text: heading[2],
        };
      }

      if (line.startsWith('- ')) {
        return {
          type: 'bullet',
          text: line.slice(2),
        };
      }

      return {
        type: 'paragraph',
        text: line,
      };
    });

const renderInline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });

const Resume: React.FC = () => {
  const blocks = parseResume(resumeMarkdown);

  return (
    <div className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center">Resume</h2>
        <article className="space-y-4 text-gray-800 dark:text-gray-200">
          {blocks.map((block, index) => {
            if (block.type === 'heading') {
              const baseClass = 'font-semibold text-gray-950 dark:text-white';
              if (block.level === 1) {
                return (
                  <h3 key={index} className={`${baseClass} text-3xl`}>
                    {renderInline(block.text)}
                  </h3>
                );
              }

              if (block.level === 2) {
                return (
                  <h4 key={index} className={`${baseClass} text-2xl pt-6 border-t border-gray-200 dark:border-gray-800 first:border-t-0 first:pt-0`}>
                    {renderInline(block.text)}
                  </h4>
                );
              }

              return (
                <h5 key={index} className={`${baseClass} text-lg pt-3`}>
                  {renderInline(block.text)}
                </h5>
              );
            }

            if (block.type === 'bullet') {
              return (
                <p key={index} className="pl-5 text-sm md:text-base leading-relaxed relative before:content-[''] before:absolute before:left-0 before:top-3 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary">
                  {renderInline(block.text)}
                </p>
              );
            }

            return (
              <p key={index} className="text-sm md:text-base leading-relaxed">
                {renderInline(block.text)}
              </p>
            );
          })}
        </article>
      </div>
    </div>
  );
};

export default Resume;
