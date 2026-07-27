import React, { useState } from "react";
import { Mail, Check} from "lucide-react";

interface LeftColumnProps {
  onOpenContact?: () => void;
}

export const LeftColumn: React.FC<LeftColumnProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const email = "ninjakedari@gmail.com";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onOpenContact) onOpenContact();
  };

  return (
    <aside className="w-full md:w-87.5 shrink-0 md:sticky md:top-12 md:self-start space-y-8 pr-0 md:pr-6 pb-8 md:pb-0">
      {/* Profile Picture */}
      <div className="relative group w-20 h-20 rounded-md overflow-hidden bg-stone-200 border border-stone-300/80 shadow-sm transition-transform duration-300 hover:scale-[1.02]">
        {!imgError ? (
          <img
            src="/oneOuts/profile.jpg"
            alt="Profile portrait"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-stone-300 flex items-center justify-center text-stone-700 font-bold text-lg font-serif">
            AC
          </div>
        )}
      </div>

      {/* Name & Subtitle */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 font-sans">
          Ninja Kedari
        </h1>
        <p className="text-sm font-medium text-stone-500 tracking-wide uppercase font-sans">
          student &amp; developer
        </p>
      </div>

      {/* Intro Paragraph */}
      <div className="text-stone-700 leading-relaxed text-sm space-y-4 font-sans">
        <p>
          Curious about how computers co-operate at scale. 
        </p>
{/* There's a certain
          elegance in understanding not only how a system works, but why it came
          to be, the trade-offs it embodies, and the path it took to get there. */}

        <p>
          My work has taken me across the stack from building backend services
          with <strong className="font-semibold text-stone-900">Node.js </strong>
          and <strong className="font-semibold text-stone-900">TypeScript</strong>
          , to designing systems with{" "}
          <strong className="font-semibold text-stone-900">PostgreSQL</strong>
          ,{" "}
          <strong className="font-semibold text-stone-900">MongoDB</strong>, and{" "}
          <strong className="font-semibold text-stone-900">Redis</strong>, to
          writing networking software in Rust, and deploying applications with{" "}
          <strong className="font-semibold text-stone-900">Docker</strong>.
        </p>
        <p>Much of my spare time is spent reading technical books, wandering through documentation, and disappearing down the occasional rabbit hole. Whether it's an article, a conversation, or a chapter in a book, curiosity has a habit of leading me somewhere new.</p>
      </div>

      {/* Social / Say Hello Link */}
      <div className="pt-4 border-t border-stone-300/60 space-y-3">
        <button
          onClick={handleCopyEmail}
          className="text-sm font-medium text-stone-900 hover:text-blue-600 flex items-center gap-2 transition-colors group cursor-pointer"
        >
          <Mail className="w-4 h-4 text-stone-500 group-hover:text-blue-600 transition-colors" />
          <span className="underline underline-offset-4 decoration-stone-300 group-hover:decoration-blue-600">
            Say hello!
          </span>
          {copied ? (
            <span className="ml-2 text-xs text-emerald-600 font-normal flex items-center gap-1 animate-fade-in">
              <Check className="w-3 h-3" /> Copied!
            </span>
          ) : (
            <span className="text-xs text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">
              (click to copy)
            </span>
          )}
        </button>

        <div className="flex items-center gap-4 text-xs text-stone-500 pt-1">
          <a
            href="https://github.com/ninjakedari"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-900 transition-colors"
          >
            GitHub
          </a>
          <span>&middot;</span>
          <a
            href="https://x.com/couchCribber"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-900 transition-colors"
          >
            Twitter
          </a>
          <span>&middot;</span>
          <a
            href="https://www.linkedin.com/in/ninjakedari/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-900 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </aside>
  );
};
