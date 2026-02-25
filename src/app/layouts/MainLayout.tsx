import React from 'react';
import { Outlet } from 'react-router';
import { BottomNav } from '../components/BottomNav';
import { PageTransition } from '../components/PageTransition';

export const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-full relative">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden relative" style={{ zIndex: 1 }}>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </div>
      
      {/* Bottom Navigation with Glassmorphism - positioned at bottom of frame */}
      <div style={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        zIndex: 100,
        pointerEvents: 'auto'
      }}>
        <BottomNav />
      </div>
    </div>
  );
};