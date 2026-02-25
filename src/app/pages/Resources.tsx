import React from 'react';
import { Card } from '../design-system/components';
import { BookOpen, Video, FileText, Headphones } from 'lucide-react';
import { useDragScroll } from '../hooks/useDragScroll';
import { typography, spacing } from '../design-system/tokens';

const resources = [
  {
    id: 1,
    title: 'Pregnancy Week by Week',
    description: 'Comprehensive guide to each week of pregnancy',
    icon: BookOpen,
    color: '#0766F1',
    type: 'Article',
  },
  {
    id: 2,
    title: 'Nutrition During Pregnancy',
    description: 'Essential nutrients and meal planning tips',
    icon: Apple,
    color: '#10B981',
    type: 'Guide',
  },
  {
    id: 3,
    title: 'Prenatal Yoga Videos',
    description: 'Safe exercises for every trimester',
    icon: Video,
    color: '#F59E0B',
    type: 'Video',
  },
  {
    id: 4,
    title: 'Birth Plan Templates',
    description: 'Create your personalized birth plan',
    icon: FileText,
    color: '#C654D8',
    type: 'Template',
  },
  {
    id: 5,
    title: 'Meditation & Relaxation',
    description: 'Guided meditations for expectant mothers',
    icon: Headphones,
    color: '#0766F1',
    type: 'Audio',
  },
];

function Apple(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
      <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
  );
}

export const Resources: React.FC = () => {
  const scrollRef = useDragScroll();
  
  return (
    <div ref={scrollRef} className="bg-[#F0F4F8]" style={{ minHeight: '100%', overflow: 'auto', height: '100vh', position: 'relative' }}>
      {/* Colorful Blur Orbs Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        {/* Teal orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-110px',
          right: '-100px',
          width: '370px',
          height: '370px',
          background: 'radial-gradient(circle, rgba(20, 184, 166, 0.3) 0%, rgba(13, 148, 136, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Blue orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-110px',
          width: '360px',
          height: '360px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(37, 99, 235, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Green orb - middle left */}
        <div style={{
          position: 'absolute',
          top: '35%',
          left: '-90px',
          width: '330px',
          height: '330px',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.26) 0%, rgba(22, 163, 74, 0.16) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
        
        {/* Purple orb - bottom right */}
        <div style={{
          position: 'absolute',
          bottom: '-120px',
          right: '-100px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(147, 51, 234, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
      </div>

      {/* Header */}
      <div className="bg-white px-6 py-4 text-center border-b border-gray-100" style={{ paddingTop: '56px', position: 'relative', zIndex: 1 }}>
        <h1 className="text-xl" style={{ fontFamily: "'Varela Round', sans-serif" }}>
          Resources
        </h1>
      </div>

      <div className="px-6 pt-6" style={{ paddingBottom: '120px' }}>
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search resources..."
            className="w-full bg-white rounded-xl px-4 py-3 text-base border border-gray-200 outline-none focus:border-[#0766F1]"
          />
        </div>

        {/* Featured Section */}
        <Card className="p-6 bg-gradient-to-br from-[#E8F2FF] to-[#CCE0FE] mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center flex-shrink-0">
              <BookOpen size={24} className="text-[#0766F1]" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-[#0766F1] font-medium mb-1">FEATURED</div>
              <h6 className="text-lg font-medium mb-1" style={{ fontFamily: "'Varela Round', sans-serif" }}>
                Week 7 Essential Reading
              </h6>
              <p className="text-sm text-[#525252]">
                Learn about your baby&apos;s development this week
              </p>
            </div>
          </div>
        </Card>

        {/* Resources List */}
        <h6 style={{ 
          fontFamily: typography.fontFamily.heading,
          fontSize: typography.fontSize.subtitle,
          marginBottom: spacing.lg,
        }}>
          All Resources
        </h6>
        <div className="space-y-3">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <Card key={resource.id} className="p-4 cursor-pointer active:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${resource.color}15` }}
                  >
                    <Icon size={20} style={{ color: resource.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h6 style={{ 
                        fontSize: typography.fontSize.caption,
                        fontFamily: typography.fontFamily.heading,
                        fontWeight: typography.fontWeight.medium,
                        lineHeight: typography.lineHeight.normal,
                      }}>{resource.title}</h6>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#F0F0F0] text-[#525252]">
                        {resource.type}
                      </span>
                    </div>
                    <p className="text-sm text-[#848484]">{resource.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};