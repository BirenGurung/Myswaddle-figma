import React from 'react';
import { Link, useLocation } from 'react-router';
import { CheckSquare, MessageCircle, Home, Gift, BookOpen } from 'lucide-react';
import { typography } from '../design-system/tokens';

const navItems = [
  { path: '/tasks', label: 'Tasks', icon: CheckSquare },
  { path: '/messages', label: 'Messages', icon: MessageCircle },
  { path: '/', label: 'Home', icon: Home },
  { path: '/rewards', label: 'Rewards', icon: Gift },
  { path: '/resources', label: 'Resources', icon: BookOpen },
];

export const BottomNav: React.FC = () => {
  const location = useLocation();
  
  return (
    <nav className="w-full safe-area-bottom z-50 flex-shrink-0" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.3)',
      boxShadow: '0 -4px 24px rgba(0, 0, 0, 0.12), 0 -1px 0 rgba(255, 255, 255, 0.2) inset',
      backdropFilter: 'blur(24px) saturate(180%)',
      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
    }}>
      <div className="flex justify-around items-center" style={{
        paddingTop: '8px',
        paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
      }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center relative active:scale-90"
              style={{
                padding: '8px 12px',
                minWidth: '64px',
                transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <div 
                className="flex items-center justify-center relative"
                style={{
                  width: '48px',
                  height: '32px',
                  borderRadius: '16px',
                  backgroundColor: isActive ? 'rgba(7, 102, 241, 0.15)' : 'transparent',
                  backdropFilter: isActive ? 'blur(10px)' : 'none',
                  WebkitBackdropFilter: isActive ? 'blur(10px)' : 'none',
                  border: isActive ? '1px solid rgba(7, 102, 241, 0.3)' : 'none',
                  boxShadow: isActive ? '0 2px 8px rgba(7, 102, 241, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.5) inset' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isActive ? 'scale(1)' : 'scale(0.95)',
                }}
              >
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  style={{
                    color: isActive ? '#0766F1' : '#848484',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
              </div>
              <span 
                style={{
                  fontSize: typography.fontSize.bodyTextSmall,
                  marginTop: '4px',
                  fontWeight: isActive ? '600' : '500',
                  color: isActive ? '#0766F1' : '#848484',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};