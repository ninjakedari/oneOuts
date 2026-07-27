import React, { useState } from 'react';
import { ProjectsSection } from './ProjectsSection';
import { ShelfSection } from './ShelfSection';
import { ResumeSection } from './ResumeSection';
import { NavLinks, type TabType } from './NavLinks';

export const RightColumn: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('projects');

  return (
    <main className="flex-1 min-w-0">
      {/* Navigation links */}
      <NavLinks activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Dynamic Content based on selected tab */}
      <div className="transition-opacity duration-200">
        {/* {activeTab === 'research' && <ResearchSection />} */}
        {activeTab === 'projects' && <ProjectsSection />}
        {activeTab === 'shelf' && <ShelfSection />}
        {activeTab === 'resume' && <ResumeSection />}
      </div>
    </main>
  );
};
