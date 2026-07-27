import React from 'react';

export type TabType = 'research' | 'projects' | 'shelf' | 'resume';

interface NavLinksProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const NavLinks: React.FC<NavLinksProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: TabType; label: string }[] = [
    // { id: 'research', label: 'Research' },
    { id: 'projects', label: 'Projects' },
    { id: 'shelf', label: 'Shelf' },
    { id: 'resume', label: 'Resume' },
  ];

  return (
    <nav className="mb-12 border-b border-stone-300/60 pb-3 flex items-center gap-8 text-sm font-sans">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative pb-3 transition-colors font-medium cursor-pointer ${
              isActive
                ? 'text-stone-900 font-semibold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            {tab.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-stone-900 rounded-full transition-all" />
            )}
          </button>
        );
      })}
    </nav>
  );
};
