import React from 'react';
import { Card, Avatar, ProgressBar, Badge } from '../design-system/components';
import { Mail, Phone, MapPin, ChevronRight, Globe, Edit, Settings } from 'lucide-react';
import { useDragScroll } from '../hooks/useDragScroll';

export const Profile: React.FC = () => {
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
        {/* Pink orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-110px',
          right: '-100px',
          width: '360px',
          height: '360px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(219, 39, 119, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Blue orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-120px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.28) 0%, rgba(59, 130, 246, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Purple orb - middle */}
        <div style={{
          position: 'absolute',
          top: '35%',
          right: '-90px',
          width: '330px',
          height: '330px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.26) 0%, rgba(147, 51, 234, 0.16) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
        
        {/* Cyan orb - bottom */}
        <div style={{
          position: 'absolute',
          bottom: '-130px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(14, 165, 233, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(90px)',
        }} />
      </div>

      {/* Header */}
      <div className="bg-white px-6 py-4 text-center border-b border-gray-100" style={{ paddingTop: '56px', position: 'relative', zIndex: 1 }}>
        <h1 className="text-xl" style={{ fontFamily: "'Varela Round', sans-serif" }}>
          Profile
        </h1>
      </div>

      {/* Profile Info Card */}
      <div className="px-6 pt-6" style={{ paddingBottom: '120px' }}>
        <Card className="p-6">
          <div className="flex flex-col items-center">
            <Avatar initials="SM" size="large" />
            <h2 className="mt-4 text-xl" style={{ fontFamily: "'Varela Round', sans-serif" }}>
              Surna Maharjan
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C6.13 2 3 5.13 3 9c0 4.17 4.42 8.92 6.24 10.11.4.26.92.26 1.32 0C12.58 17.92 17 13.17 17 9c0-3.87-3.13-7-7-7z" fill="#0766F1"/>
                <circle cx="10" cy="9" r="2" fill="white"/>
              </svg>
              <span className="text-[#0766F1] text-base font-medium">Week 7</span>
            </div>
          </div>
        </Card>

        {/* Pregnancy Progress Card */}
        <Card className="mt-4 p-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-[#525252]">Due Date</span>
            <span className="text-sm text-[#525252]">Time Remaining</span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-base font-medium">10/09/2026</span>
            <span className="text-base font-medium text-[#0766F1]">33 weeks</span>
          </div>
          <ProgressBar value={18} max={100} />
          <p className="text-sm text-[#848484] text-center mt-2">
            18% of your journey complete
          </p>
        </Card>

        {/* Contact Information */}
        <Card className="mt-4 p-6">
          <h6 className="text-lg font-medium mb-4" style={{ fontFamily: "'Varela Round', sans-serif" }}>
            Contact Information
          </h6>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <Mail size={20} className="text-[#525252]" />
              </div>
              <span className="text-base">luniva@vitafyhealth.com</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <Phone size={20} className="text-[#525252]" />
              </div>
              <span className="text-base">(425) 326-7256</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <MapPin size={20} className="text-[#525252]" />
              </div>
              <span className="text-base">Bloomington, IL</span>
            </div>
          </div>
        </Card>

        {/* Language Setting */}
        <Card className="mt-4 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <Globe size={20} className="text-[#525252]" />
              </div>
              <span className="text-base font-medium">Language</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="flex items-center gap-1">
                <Globe size={14} />
                English
              </Badge>
            </div>
          </div>
        </Card>

        {/* Edit Profile */}
        <Card className="mt-4 p-6 cursor-pointer active:scale-[0.98] transition-transform duration-150" onClick={() => {}}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <Edit size={20} className="text-[#525252]" />
              </div>
              <span className="text-base font-medium">Edit Profile</span>
            </div>
            <ChevronRight size={20} className="text-[#848484]" />
          </div>
        </Card>

        {/* Settings */}
        <Card className="mt-4 p-6 cursor-pointer active:scale-[0.98] transition-transform duration-150" onClick={() => {}}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center">
                <Settings size={20} className="text-[#525252]" />
              </div>
              <span className="text-base font-medium">Settings</span>
            </div>
            <ChevronRight size={20} className="text-[#848484]" />
          </div>
        </Card>
      </div>
    </div>
  );
};