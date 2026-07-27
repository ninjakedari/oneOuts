import React from 'react';
import { Download } from 'lucide-react';

export const ResumeSection: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-normal font-serif text-stone-900 tracking-tight">
            Resume
          </h2>
          <p className="text-stone-500 text-sm font-sans">
            Academic history, software engineering roles, and technical honors.
          </p>
        </div>

        <a
          href="/oneOuts/NinjaResume.pdf"
          target='_blank'
          rel='noopener noreference'
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider text-orange-600 border border-orange-200 hover:bg-orange-50 transition-colors shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF Resume</span>
        </a>
      </div>

      <div className="space-y-10 font-sans">
        {/* Education */}
        <section className="space-y-4">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest border-b border-stone-200/80 pb-2">
            Education
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-baseline">
                <h4 className="text-base font-medium text-stone-900">
                  Gondwana University
                </h4>
                <span className="text-xs font-mono text-stone-500">2023 &mdash; 2026</span>
              </div>
              <p className="text-sm text-stone-600">B.Sc. in Data Science &bull; CGPA 7.97 / 10.0</p>
              <p className="text-xs text-stone-500 mt-1">
                Relevant Coursework: Distributed Systems, Computer Systems &amp; Architecture, Algorithm Analysis, Machine Learning, Operating Systems.
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        {/* <section className="space-y-4">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest border-b border-stone-200/80 pb-2">
            Experience
          </h3>
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <h4 className="text-base font-medium text-stone-900">
                  Software Engineering Intern &mdash; Vercel
                </h4>
                <span className="text-xs font-mono text-stone-500">Summer 2024</span>
              </div>
              <p className="text-sm text-stone-600">
                Built real-time telemetry pipelines for edge function isolates, decreasing cold-start latency metric emission by 18%.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <h4 className="text-base font-medium text-stone-900">
                  Undergraduate Research Assistant &mdash; Stanford HCI Group
                </h4>
                <span className="text-xs font-mono text-stone-500">2023 &mdash; 2024</span>
              </div>
              <p className="text-sm text-stone-600">
                Developed canvas rendering engines and state synchronization protocols for collaborative graph editing tools.
              </p>
            </div>
          </div>
        </section> */}

        {/* Honors */}
        {/* <section className="space-y-4">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest border-b border-stone-200/80 pb-2">
            Honors &amp; Awards
          </h3>
          <ul className="space-y-2 text-sm text-stone-600">
            <li className="flex justify-between">
              <span>Dean&apos;s Honor List (6 consecutive quarters)</span>
              <span className="text-xs font-mono text-stone-400">2022&ndash;2025</span>
            </li>
            <li className="flex justify-between">
              <span>National Merit Scholar Finalist</span>
              <span className="text-xs font-mono text-stone-400">2022</span>
            </li>
          </ul>
        </section> */}
      </div>
    </div>
  );
};
