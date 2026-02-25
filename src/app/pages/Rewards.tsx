import React from 'react';
import { Card, Badge, Tabs } from '../design-system/components';
import { Link2, Clock, Star, Gift as GiftIcon } from 'lucide-react';
import { useDragScroll } from '../hooks/useDragScroll';
import { typography } from '../design-system/tokens';

const rewards = [
  {
    id: 1,
    title: 'Free Prenatal Kit',
    description: 'A curated wellness kit for expecting moms',
    points: 60,
    icon: '🎁',
  },
  {
    id: 2,
    title: 'Premium Content Access',
    description: 'Access to exclusive educational content for 1 month',
    points: 300,
    icon: '🎁',
  },
  {
    id: 3,
    title: 'Gift Card $10',
    description: 'Digital gift card redeemable at major retailers',
    points: 500,
    icon: '🎁',
  },
];

export const Rewards: React.FC = () => {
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
        {/* Gold/Yellow orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-120px',
          right: '-110px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.32) 0%, rgba(245, 158, 11, 0.22) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Purple orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-90px',
          left: '-100px',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(147, 51, 234, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
        
        {/* Pink orb - middle right */}
        <div style={{
          position: 'absolute',
          top: '40%',
          right: '-80px',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.28) 0%, rgba(236, 72, 153, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Blue orb - bottom left */}
        <div style={{
          position: 'absolute',
          bottom: '-110px',
          left: '-90px',
          width: '360px',
          height: '360px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(37, 99, 235, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
      </div>

      {/* Header */}
      <div className="bg-white px-6 py-4 text-center border-b border-gray-100" style={{ paddingTop: '56px', position: 'relative', zIndex: 1 }}>
        <h1 className="text-xl" style={{ fontFamily: "'Varela Round', sans-serif" }}>
          Rewards
        </h1>
      </div>

      <div className="px-6 pt-6" style={{ paddingBottom: '120px' }}>
        {/* Balance Card */}
        <Card className="p-6 bg-gradient-to-br from-[#E8F2FF] to-[#CCE0FE]">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Link2 size={16} className="text-[#0766F1]" />
              <span className="text-sm text-[#0766F1] font-medium">Your Balance</span>
            </div>
            <div className="text-6xl font-bold mb-1" style={{ fontFamily: "'Varela Round', sans-serif" }}>
              130
            </div>
            <p className="text-[#525252]">points available</p>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Card className="p-6 text-center">
            <div className="flex justify-center mb-2">
              <Star size={24} className="text-[#0766F1]" />
            </div>
            <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Varela Round', sans-serif" }}>
              1150
            </div>
            <p className="text-sm text-[#848484]">Lifetime Points</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="flex justify-center mb-2">
              <Clock size={24} className="text-[#0766F1]" />
            </div>
            <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Varela Round', sans-serif" }}>
              2
            </div>
            <p className="text-sm text-[#848484]">Pending Requests</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mt-6">
          <Tabs
            tabs={['Rewards', 'History']}
            activeTab={0}
            onTabChange={() => {}}
          />
        </div>

        {/* Rewards List */}
        <div className="mt-6 space-y-4">
          {rewards.map((reward) => (
            <Card key={reward.id} className="p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-[#E8F2FF] flex items-center justify-center text-3xl flex-shrink-0">
                  {reward.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h6 style={{ 
                    fontSize: typography.fontSize.caption,
                    fontFamily: typography.fontFamily.heading,
                    fontWeight: typography.fontWeight.medium,
                    lineHeight: typography.lineHeight.normal,
                    marginBottom: '8px',
                  }}>
                    {reward.title}
                  </h6>
                  <p className="text-sm text-[#848484] leading-relaxed">
                    {reward.description}
                  </p>
                </div>
              </div>
              
              {/* Bottom section with points and button */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <Link2 size={18} className="text-[#0766F1]" />
                  <span className="text-lg font-semibold text-[#0766F1]" style={{ fontFamily: "'Varela Round', sans-serif" }}>
                    {reward.points} points
                  </span>
                </div>
                <button className="px-6 py-2.5 bg-[#0766F1] text-white rounded-full text-sm font-medium active:bg-blue-700 transition-colors duration-150">
                  Request
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};