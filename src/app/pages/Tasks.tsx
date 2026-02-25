import React, { useState } from 'react';
import { Card, ProgressBar, Tabs } from '../design-system/components';
import { ChevronDown, HelpCircle, BookOpen } from 'lucide-react';
import { useDragScroll } from '../hooks/useDragScroll';
import { typography, colors, spacing } from '../design-system/tokens';

const tasks = [
  {
    id: 1,
    title: 'Track baby movements',
    points: 10,
    icon: HelpCircle,
    status: 'current',
  },
  {
    id: 2,
    title: 'Read pregnancy chapter for this week',
    points: 10,
    icon: BookOpen,
    status: 'current',
  },
];

export const Tasks: React.FC = () => {
  const scrollRef = useDragScroll();
  const [activeTab, setActiveTab] = useState(0);
  const tabLabels = ['Current', 'Upcoming 1', 'Done 5'];

  return (
    <>
      {/* Colorful Blur Orbs Background - Fixed Layer */}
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
        {/* Blue orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-120px',
          right: '-120px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.32) 0%, rgba(37, 99, 235, 0.22) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Purple orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-80px',
          left: '-100px',
          width: '340px',
          height: '340px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(147, 51, 234, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
        
        {/* Pink orb - middle */}
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '-70px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.26) 0%, rgba(236, 72, 153, 0.16) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Cyan orb - bottom right */}
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          right: '-90px',
          width: '360px',
          height: '360px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(14, 165, 233, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
      </div>

      <div ref={scrollRef} className="bg-[#F0F4F8]" style={{ minHeight: '100%', overflow: 'auto', height: '100vh', position: 'relative' }}>
        {/* Header */}
        <div className="bg-white px-6 py-4 text-center border-b border-gray-100" style={{ paddingTop: '56px', position: 'relative', zIndex: 1 }}>
          <h1 className="text-xl" style={{ fontFamily: "'Varela Round', sans-serif" }}>
            My Tasks
          </h1>
        </div>

        <div className="px-6 pt-6" style={{ paddingBottom: '120px' }}>
          {/* Journey Header */}
          <div className="mb-4">
            <button className="flex items-center gap-2 text-[#848484] text-sm uppercase tracking-wide mb-2">
              MY SWADDLE WELLNESS JOURNEY
              <ChevronDown size={16} />
            </button>
            <h2 style={{ 
              fontFamily: typography.fontFamily.heading,
              fontSize: typography.fontSize.subtitle,
              marginBottom: spacing.xs,
            }}>
              My Tasks
            </h2>
            <p className="text-[#848484]">Week 7 of 40</p>
          </div>

          {/* Progress Card */}
          <Card className="p-6 bg-gradient-to-br from-[#E8F2FF] to-[#CCE0FE] mb-6">
            <div className="flex justify-between items-center mb-4">
              <h6 className="text-lg font-medium" style={{ fontFamily: "'Varela Round', sans-serif" }}>
                Your Progress
              </h6>
              <span className="text-lg font-medium">5/5 tasks</span>
            </div>
            <ProgressBar value={100} max={100} className="mb-3" />
            <p className="text-[#525252] text-sm">
              Amazing! You&apos;re all caught up through week 7! 🎉
            </p>
          </Card>

          {/* Tabs */}
          <Tabs
            tabs={tabLabels}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Tasks List */}
          <div className="mt-6 space-y-4">
            {tasks.map((task) => {
              const Icon = task.icon;
              return (
                <Card key={task.id} className="p-4 active:scale-[0.98] transition-transform duration-150" onClick={() => {}}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#E8F2FF] flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-[#0766F1]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 style={{ 
                        fontSize: typography.fontSize.caption,
                        fontFamily: typography.fontFamily.heading,
                        fontWeight: typography.fontWeight.medium,
                        lineHeight: typography.lineHeight.normal,
                        marginBottom: '4px',
                      }}>
                        {task.title}
                      </h6>
                      <p className="text-sm text-[#0766F1] font-medium">
                        +{task.points} pts
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};