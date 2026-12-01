import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import { CaseStudyTemplate } from '../components/CaseStudyTemplate';

interface CaseStudyPageProps {
  onOpenContact: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ onOpenContact }) => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-36 pb-20 flex flex-col items-center justify-center text-center px-5 bg-[#050507]">
        <h2 className="text-3xl font-semibold text-[#F5F5F7] mb-3">Case Study Not Found</h2>
        <p className="text-[#A1A1A6] mb-6 text-sm">The requested case study path does not exist.</p>
        <Link
          to="/work"
          className="px-6 py-2.5 bg-[#0A84FF] text-white rounded-full text-sm font-medium hover:bg-[#409CFF] transition-colors"
        >
          Back to Work
        </Link>
      </div>
    );
  }

  return <CaseStudyTemplate project={project} onOpenContact={onOpenContact} />;
};
