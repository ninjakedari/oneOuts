import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  links: {
    label: string;
    url: string;
  }[];
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'rustyi2p',
    title: 'RustyI2P',
    category: 'Tooling',
    description:
      'A self-contained Rust CLI that embeds an I2P router and exposes a local HTTP bridge, enabling transparent access to .i2p hidden services with end-to-end streaming proxy support.',
    tags: ['Rust', 'Tokio', 'Warp','Reqwest', 'I2P'],
    links: [
      { label: 'View Source', url: 'https://github.com/ninjakedari/rustyI2P' },
    ],
  },
  {
    id: 'forestofrag',
    title: 'Forest Of RAG',
    category: 'AI Platform',
    description:
      'An end-to-end RAG platform featuring OCR, multimodal document understanding, semantic retrieval, and streamed citation-backed answers on serverless GPU infrastructure.',
    tags: ['Next.js', 'Python', 'Modal', 'Qwen', 'BGE-M3', 'pgvector'],
    links: [
      { label: 'View Source', url: 'https://github.com/ninjakedari/Forest-Of-RAG' },
    ],
  },
  {
    id: 'mobdoc',
    title: 'MobDoc',
    category: 'AI Infrastructure',
    description:
      'An AI-powered GitHub documentation engine that automatically generates READMEs from webhook events using asynchronous workers, multi-LLM failover, and real-time generation streaming.',
    tags: ['Express.js', 'BullMQ', 'Redis', 'MongoDB', 'Convex', 'Groq', 'Gemini'],
    links: [
      { label: 'View Source', url: 'https://github.com/ninjakedari/MobDoc' },
    ],
  },
  {
    id: 'nestdns',
    title: 'NestDNS',
    category: 'DevOps',
    description:
      'A self-hosted DNS management platform featuring Redis-backed caching, secure OAuth authentication, and Dockerized multi-service deployment for reliable DNS administration.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Google OAuth', 'JWT'],
    links: [
      { label: 'View Source', url: 'https://github.com/ninjakedari/NestDNS' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-normal font-serif text-stone-900 tracking-tight">
          Projects
        </h2>
        <p className="text-stone-500 text-sm font-sans">
          Software applications, developer tools, and open-source experiments.
        </p>
      </div>

      <div className="space-y-8">
        {PROJECTS_DATA.map((project, index) => (
          <article key={project.id} className="group">
            <div className="flex items-baseline justify-between gap-4 mb-1">
              <h3 className="text-xl md:text-2xl font-normal font-serif text-stone-900 group-hover:text-stone-700 transition-colors">
                <a href={project.links[0]?.url || '#'} className="hover:underline decoration-stone-300">
                  {project.title}
                </a>
              </h3>
              <span className="text-xs font-mono text-stone-400">
                {project.category}
              </span>
            </div>

            <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-semibold tracking-wide uppercase font-sans">
                {project.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target='_blank'
                    className="text-orange-600 hover:text-orange-700 hover:underline decoration-orange-300 transition-colors inline-flex items-center gap-1 group/link"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-orange-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-200/70 text-stone-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {index < PROJECTS_DATA.length - 1 && (
              <div className="border-b border-stone-200/80 my-8" />
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
