import React, { useState } from "react";
import Head from "next/head";
import { LeftColumn } from './LeftColumn';
import { RightColumn } from './RightColumn';
import { SayHelloModal } from './SayHelloModal';

export const Layout: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Head>
        <title>Ninja Kedari &mdash; student &amp; developer</title>
        <meta
          name="description"
          content="Personal portfolio of Ninja Kedari, CS student and developer . Exploring systems, HCI, and web performance."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
    <div className="fixed top-0 left-0 w-full h-1 bg-orange-500 z-50" />
      <div className="min-h-screen  bg-[#f8f5ed]   text-stone-900 selection:bg-orange-200 selection:text-orange-950 font-sans">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-16 lg:py-18">
          <div className="flex flex-col md:flex-row gap-12 md:gap-16 lg:gap-24 items-start">
            {/* LEFT COLUMN: ~350px fixed width */}
            <LeftColumn onOpenContact={() => setIsContactOpen(true)} />

            {/* RIGHT COLUMN: Navigation & Dynamic Sections */}
            <RightColumn />
          </div>
        </div>

        {/* Footer info */}
        <footer className="max-w-6xl mx-auto px-6 pb-12 pt-8 border-t border-stone-300/40 text-xs text-stone-400 font-sans flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Ninja Kedari. All rights reserved.</p>
          <p className="flex items-center gap-1 font-serif italic text-stone-500">
            {/* Designed with simplicity &amp; whitespace. */}
          </p>
        </footer>

        {/* Interactive Modal */}
        <SayHelloModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </>
    
  );
};
