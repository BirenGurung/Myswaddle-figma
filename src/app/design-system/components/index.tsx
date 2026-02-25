import React from 'react';

// Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  onClick,
  disabled = false,
  className = '',
}) => {
  const baseStyles = 'rounded-lg font-medium transition-all duration-150 flex items-center justify-center active:scale-[0.97]';
  
  const variantStyles = {
    primary: 'bg-gradient-to-r from-[#0766F1] to-[#5B9CFF] text-white active:opacity-80 shadow-sm',
    secondary: 'bg-[#F8F9FA] text-[#2D2D2D] border border-[rgba(179,179,179,0.5)] active:bg-gray-200',
    outline: 'bg-transparent border-2 border-[#0766F1] text-[#0766F1] active:bg-blue-50',
    text: 'bg-transparent text-[#0766F1] active:bg-blue-50',
  };
  
  const sizeStyles = {
    small: 'px-4 py-2 text-sm h-9',
    medium: 'px-5 py-3 text-base h-12',
    large: 'px-6 py-4 text-lg h-14',
  };
  
  const widthStyle = fullWidth ? 'w-full' : '';
  const disabledStyle = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${disabledStyle} ${className}`}
    >
      {children}
    </button>
  );
};

// Input Component
interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  label,
  error,
  icon,
  fullWidth = true,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="text-sm text-[#525252]">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            bg-[#F8F9FA] rounded-lg px-4 py-3 text-base text-[#2D2D2D]
            border border-[rgba(179,179,179,0.5)]
            focus:border-[#0766F1] focus:outline-none
            placeholder:text-[#848484]
            ${icon ? 'pl-12' : ''}
            ${error ? 'border-[#B3251E]' : ''}
            ${fullWidth ? 'w-full' : ''}
            ${className}
          `}
        />
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0766F1]">
            {icon}
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-[#B3251E]">{error}</p>
      )}
    </div>
  );
};

// Card Component
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, style }) => {
  return (
    <div
      onClick={onClick}
      style={{
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(255, 255, 255, 0.2) inset',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        ...style,
      }}
      className={`rounded-2xl ${onClick ? 'cursor-pointer active:scale-[0.97]' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

// Avatar Component
interface AvatarProps {
  initials: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  size = 'medium',
  className = '',
}) => {
  const sizeStyles = {
    small: 'w-10 h-10 text-sm',
    medium: 'w-16 h-16 text-xl',
    large: 'w-24 h-24 text-3xl',
  };
  
  return (
    <div
      className={`
        rounded-full bg-[#E8F2FF] flex items-center justify-center
        font-bold text-[#0766F1]
        ${sizeStyles[size]} ${className}
      `}
    >
      {initials}
    </div>
  );
};

// Badge Component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'error' | 'warning';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-[#F0F0F0] text-[#525252]',
    primary: 'bg-[#E8F2FF] text-[#0766F1]',
    success: 'bg-[#D1FAE5] text-[#10B981]',
    error: 'bg-[#FEE2E2] text-[#B3251E]',
    warning: 'bg-[#FEF3C7] text-[#F59E0B]',
  };
  
  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full
        text-sm font-medium
        ${variantStyles[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
};

// Progress Bar Component
interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = '#0766F1',
  className = '',
}) => {
  const percentage = (value / max) * 100;
  
  return (
    <div className={`w-full bg-[#F0F4F8] rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${percentage}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
};

// Tab Component
interface TabProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
  className?: string;
}

export const Tabs: React.FC<TabProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = '',
}) => {
  return (
    <div className={`flex gap-2 bg-[#F8F9FA] rounded-lg p-1 ${className}`}>
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => onTabChange(index)}
          className={`
            flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
            active:scale-95
            ${
              activeTab === index
                ? 'bg-[#E8F2FF] text-[#0766F1] shadow-sm border border-[#0766F1]/20'
                : 'text-[#848484] hover:text-[#525252]'
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

// Icon Button Component
interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'primary';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  onClick,
  variant = 'default',
  size = 'medium',
  className = '',
}) => {
  const sizeStyles = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12',
  };
  
  const variantStyles = {
    default: 'bg-[#F8F9FA] text-[#525252] active:bg-gray-200',
    primary: 'bg-[#0766F1] text-white active:bg-blue-700',
  };
  
  return (
    <button
      onClick={onClick}
      className={`
        rounded-full flex items-center justify-center
        transition-all duration-200 active:scale-90
        ${sizeStyles[size]} ${variantStyles[variant]} ${className}
      `}
    >
      {children}
    </button>
  );
};