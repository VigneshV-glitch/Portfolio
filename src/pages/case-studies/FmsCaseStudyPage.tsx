import React from 'react';
import { PROJECTS } from '../../data/portfolioData';
import { CaseStudyTemplate } from '../../components/CaseStudyTemplate';

interface CaseStudyProps {
  onOpenContact: () => void;
}

export const FmsCaseStudyPage: React.FC<CaseStudyProps> = ({ onOpenContact }) => {
  const project = PROJECTS.find((p) => p.slug === 'fms')!;
  return <CaseStudyTemplate project={project} onOpenContact={onOpenContact} />;
};
