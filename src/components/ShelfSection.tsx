import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ShelfCategory {
  category: string;
  items: {
    title: string;
    authorOrCreator: string;
    note: string;
    link?: string;
  }[];
}

const SHELF_DATA: ShelfCategory[] = [
  // {
  //   category: 'Books & Essays',
  //   items: [
  //     {
  //       title: 'Designing Data-Intensive Applications',
  //       authorOrCreator: 'Martin Kleppmann',
  //       note: 'An indispensable masterwork on distributed architecture, consensus, and system reliability.',
  //       link: '#',
  //     },
  //   ],
  // },
];

export const ShelfSection: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-normal font-serif text-stone-900 tracking-tight">
          Shelf
        </h2>
        <p className="text-stone-500 text-sm font-sans">
         Hi! Thanks for exploring my site. I am still making a list of books I love. Please visit soon!
        </p>
      </div>

      <div className="space-y-12">
        {SHELF_DATA.map((cat, idx) => (
          <section key={idx} className="space-y-6">
            <h3 className="text-sm font-medium text-stone-400 uppercase tracking-widest border-b border-stone-200/80 pb-2">
              {cat.category}
            </h3>

            <div className="space-y-6">
              {cat.items.map((item, itemIdx) => (
                <div key={itemIdx} className="group">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-lg font-serif font-normal text-stone-900 group-hover:text-stone-700 transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-xs font-sans text-stone-500 italic">
                      by {item.authorOrCreator}
                    </span>
                  </div>
                  <p className="text-stone-600 font-sans text-sm mt-1 leading-relaxed">
                    {item.note}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-orange-600 hover:text-orange-700 mt-2 transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
