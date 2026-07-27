import React from 'react';
import { ArrowUpRight} from 'lucide-react';

export interface ResearchProject {
  id: string;
  title: string;
  year: string;
  venue?: string;
  description: string;
  links: {
    label: string;
    url: string;
    icon?: 'paper' | 'code' | 'external';
  }[];
}

const RESEARCH_DATA: ResearchProject[] = [
  {
    id: 'res-1',
    title: 'research',
    year: '2025',
    venue: 'meow',
    description:
      'meow',
    links: [
      { label: 'PDF Paper', url: '#', icon: 'paper' },
      { label: 'GitHub Repository', url: '#', icon: 'code' },
      { label: 'Interactive Demo', url: '#', icon: 'external' },
    ],
  },
];

export const ResearchSection: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-normal font-serif text-stone-900 tracking-tight">
          Research
        </h2>
        <p className="text-stone-500 text-sm font-sans">
          Selected papers, technical reports, and exploratory systems research.
        </p>
      </div>

      <div className="space-y-8">
        {RESEARCH_DATA.map((project, index) => (
          <article
            key={project.id}
            className="group transition-all duration-200"
          >
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <h3 className="text-xl md:text-2xl font-normal font-serif text-stone-900 group-hover:text-stone-700 transition-colors leading-snug">
                <a href={project.links[0]?.url || '#'} className="hover:underline decoration-stone-300">
                  {project.title}
                </a>
              </h3>
              <span className="text-xs font-mono text-stone-400 shrink-0">
                {project.year}
              </span>
            </div>

            {project.venue && (
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">
                {project.venue}
              </p>
            )}

            <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Small Orange Links */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tracking-wide uppercase font-sans">
              {project.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  className="text-orange-600 hover:text-orange-700 hover:underline decoration-orange-300 transition-colors inline-flex items-center gap-1 group/link"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-orange-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>

            {/* Thin Divider Line */}
            {index < RESEARCH_DATA.length - 1 && (
              <div className="border-b border-stone-200/80 my-8" />
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
