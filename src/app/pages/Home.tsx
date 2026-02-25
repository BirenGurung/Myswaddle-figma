import React from 'react';
import { Card, Badge, Avatar } from '../design-system/components';
import { CheckCircle, Star, Clock, ChevronRight, Globe, Bell } from 'lucide-react';
import { Link } from 'react-router';
import { colors, typography, spacing, borderRadius } from '../design-system/tokens';
import imgLogo from 'figma:asset/4a52a084956347726db59a936d158942cac87742.png';
import { useDragScroll } from '../hooks/useDragScroll';

// SAMPLE DATA - Replace with API calls in Flutter
const tasks = [
  {
    id: 1,
    title: 'Start Folic Acid / Prenatal Vitamins',
  },
  {
    id: 2,
    title: 'Confirming the due date and checking for multiples',
  },
  {
    id: 3,
    title: 'Medical and family history screening.',
  },
];

export const Home: React.FC = () => {
  const scrollRef = useDragScroll();
  
  return (
    <div ref={scrollRef} style={{ 
      backgroundColor: '#F5F7FA', 
      minHeight: '100%', 
      overflow: 'auto', 
      height: '100vh',
      position: 'relative',
    }}>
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
        {/* Blue/Purple orb - top right */}
        <div style={{
          position: 'absolute',
          top: '-150px',
          right: '-100px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(91, 156, 255, 0.35) 0%, rgba(7, 102, 241, 0.25) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }} />
        
        {/* Pink/Magenta orb - top left */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-150px',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.3) 0%, rgba(198, 84, 216, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(70px)',
        }} />
        
        {/* Purple orb - middle */}
        <div style={{
          position: 'absolute',
          top: '30%',
          right: '-80px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.25) 0%, rgba(139, 92, 246, 0.15) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(90px)',
        }} />
        
        {/* Blue orb - bottom left */}
        <div style={{
          position: 'absolute',
          bottom: '-120px',
          left: '-100px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.3) 0%, rgba(59, 130, 246, 0.2) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(85px)',
        }} />
        
        {/* Pink orb - bottom right */}
        <div style={{
          position: 'absolute',
          bottom: '-80px',
          right: '-120px',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.28) 0%, rgba(219, 39, 119, 0.18) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(75px)',
        }} />
      </div>

      {/* Header with Gradient */}
      <div style={{ 
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        paddingLeft: spacing.xl,
        paddingRight: spacing.xl,
        paddingTop: '56px',
        paddingBottom: spacing.xl,
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="flex items-center justify-between" style={{ marginBottom: spacing.xl }}>
          {/* Logo */}
          <div className="flex items-center" style={{ gap: spacing.sm }}>
            <img src={imgLogo} alt="MySwaddle" style={{ height: spacing['4xl'] }} />
          </div>
          
          {/* Right Icons */}
          <div className="flex items-center" style={{ gap: spacing.md }}>
            <button className="rounded-full flex items-center justify-center active:scale-90 transition-transform duration-150" style={{
              width: spacing['3xl'],
              height: spacing['3xl'],
              backgroundColor: colors.background.secondary,
              borderRadius: borderRadius.full,
            }}>
              <Globe size={20} style={{ color: colors.neutral.gray700 }} />
            </button>
            <button className="rounded-full flex items-center justify-center relative active:scale-90 transition-transform duration-150" style={{
              width: spacing['3xl'],
              height: spacing['3xl'],
              backgroundColor: colors.background.secondary,
              borderRadius: borderRadius.full,
            }}>
              <Bell size={20} style={{ color: colors.neutral.gray700 }} />
              <div className="absolute top-1 right-1 rounded-full" style={{
                width: spacing.sm,
                height: spacing.sm,
                backgroundColor: colors.error.main,
                borderRadius: borderRadius.full,
              }}></div>
            </button>
            <Link to="/profile" className="active:scale-90 transition-transform duration-150 inline-block">
              <Avatar initials="SM" size="small" />
            </Link>
          </div>
        </div>

        {/* Greeting */}
        <div style={{ marginBottom: spacing.lg }}>
          <p style={{ 
            fontSize: typography.fontSize.body,
            color: colors.neutral.gray700,
            marginBottom: spacing.xs,
          }}>Good morning 👋</p>
          <h1 style={{ 
            fontFamily: typography.fontFamily.heading,
            fontSize: typography.fontSize.h1,
          }}>
            Surna
          </h1>
        </div>
      </div>

      <div className="px-6 pt-4" style={{ 
        paddingLeft: spacing.xl,
        paddingRight: spacing.xl,
        paddingTop: spacing.lg,
        paddingBottom: '120px',
      }}>
        {/* My Swaddle Wellness Journey Card */}
        <Card className="mb-6" style={{ 
          padding: spacing.xl,
          marginBottom: spacing.lg,
          background: 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFF 100%)',
          border: '1px solid rgba(7, 102, 241, 0.08)',
        }}>
          <h2 style={{ 
            fontFamily: typography.fontFamily.heading,
            fontSize: typography.fontSize.subtitle,
            marginBottom: spacing.md,
            color: colors.neutral.black,
          }}>
            My Swaddle Wellness Journey
          </h2>
          
          <div className="flex items-start" style={{ 
            gap: spacing.lg,
          }}>
            {/* Circular Progress */}
            <div className="relative flex-shrink-0" style={{ 
              filter: 'drop-shadow(0 4px 12px rgba(198, 84, 216, 0.15))',
            }}>
              <svg width="100" height="100" viewBox="0 0 100 100" className="transform -rotate-90">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={colors.neutral.gray100}
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${70 * 2.51} ${100 * 2.51}`}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={colors.accent.magenta} />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Baby emoji in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontSize: typography.fontSize.h1 }}>🍼</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h6 style={{ 
                fontFamily: typography.fontFamily.heading,
                fontSize: typography.fontSize.h3,
                marginBottom: spacing.xs,
              }}>
                Week 7
              </h6>
              <p style={{ 
                fontSize: typography.fontSize.caption,
                color: colors.neutral.gray700,
                marginBottom: spacing.xs,
              }}>
                Baby is the size of a raspberry
              </p>
              <p style={{ 
                fontSize: typography.fontSize.caption,
                color: colors.neutral.gray700,
                marginBottom: spacing.sm,
              }}>
                70% of weekly tasks done
              </p>
              <Badge variant="error" style={{ 
                backgroundColor: colors.error.light,
                color: colors.accent.magenta,
              }}>
                1st Trimester
              </Badge>
            </div>
          </div>
        </Card>

        {/* Stats Row - Three Separate Cards */}
        <div className="grid grid-cols-3" style={{ 
          gap: spacing.md,
          marginBottom: spacing.xl,
        }}>
          <Card style={{ padding: spacing.md }}>
            <div className="text-center">
              <div className="rounded-full flex items-center justify-center mx-auto" style={{
                width: spacing['3xl'],
                height: spacing['3xl'],
                backgroundColor: colors.success.light,
                borderRadius: borderRadius.full,
                marginBottom: spacing.sm,
              }}>
                <CheckCircle size={20} style={{ color: colors.success.main }} />
              </div>
              <div style={{ 
                fontFamily: typography.fontFamily.heading,
                fontSize: typography.fontSize.h2,
                fontWeight: typography.fontWeight.bold,
                color: colors.primary.main,
                marginBottom: spacing.xs,
              }}>
                12
              </div>
              <p style={{ 
                fontSize: typography.fontSize.bodyTextSmall,
                color: colors.neutral.gray700,
              }}>Tasks Done</p>
            </div>
          </Card>

          <Card style={{ padding: spacing.md }}>
            <div className="text-center">
              <div className="rounded-full flex items-center justify-center mx-auto" style={{
                width: spacing['3xl'],
                height: spacing['3xl'],
                backgroundColor: colors.warning.light,
                borderRadius: borderRadius.full,
                marginBottom: spacing.sm,
              }}>
                <Star size={20} style={{ color: colors.warning.main }} />
              </div>
              <div style={{ 
                fontFamily: typography.fontFamily.heading,
                fontSize: typography.fontSize.h2,
                fontWeight: typography.fontWeight.bold,
                color: colors.primary.main,
                marginBottom: spacing.xs,
              }}>
                340
              </div>
              <p style={{ 
                fontSize: typography.fontSize.bodyTextSmall,
                color: colors.neutral.gray700,
              }}>Points</p>
            </div>
          </Card>

          <Card style={{ padding: spacing.md }}>
            <div className="text-center">
              <div className="rounded-full flex items-center justify-center mx-auto" style={{
                width: spacing['3xl'],
                height: spacing['3xl'],
                backgroundColor: colors.info.light,
                borderRadius: borderRadius.full,
                marginBottom: spacing.sm,
              }}>
                <Clock size={20} style={{ color: colors.info.main }} />
              </div>
              <div style={{ 
                fontFamily: typography.fontFamily.heading,
                fontSize: typography.fontSize.h2,
                fontWeight: typography.fontWeight.bold,
                color: colors.primary.main,
                marginBottom: spacing.xs,
              }}>
                33
              </div>
              <p style={{ 
                fontSize: typography.fontSize.bodyTextSmall,
                color: colors.neutral.gray700,
              }}>Weeks Left</p>
            </div>
          </Card>
        </div>

        {/* My Tasks Section */}
        <div style={{ marginBottom: spacing.xl }}>
          <div className="flex items-center justify-between" style={{ marginBottom: spacing.lg }}>
            <h6 style={{ 
              fontFamily: typography.fontFamily.heading,
              fontSize: typography.fontSize.subtitle,
            }}>
              My Tasks
            </h6>
            <Link to="/tasks" className="flex items-center" style={{ 
              gap: spacing.xs,
              color: colors.primary.main,
              fontSize: typography.fontSize.body,
              fontWeight: typography.fontWeight.medium,
            }}>
              View All
              <ChevronRight size={20} />
            </Link>
          </div>

          <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
            {tasks.map((task) => (
              <Card key={task.id} className="cursor-pointer active:scale-[0.98] transition-transform duration-150" onClick={() => {}} style={{ 
                padding: spacing.lg,
              }}>
                <div className="flex items-center justify-between">
                  <p className="flex-1 pr-4" style={{ 
                    fontSize: typography.fontSize.body,
                    color: colors.neutral.black,
                  }}>
                    {task.title}
                  </p>
                  <ChevronRight size={20} className="flex-shrink-0" style={{ color: colors.neutral.gray500 }} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};