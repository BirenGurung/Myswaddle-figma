import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Input } from '../design-system/components';
import imgLogo from 'figma:asset/4a52a084956347726db59a936d158942cac87742.png';

export const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    // Mock sign in
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col">
      {/* Logo Section */}
      <div className="flex justify-center pt-12 pb-8">
        <img src={imgLogo} alt="MySwaddle Logo" className="h-16" />
      </div>

      {/* Sign In Card */}
      <div className="flex-1 px-6">
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-md mx-auto">
          <h1 className="text-3xl text-center mb-2" style={{ fontFamily: "'Varela Round', sans-serif" }}>
            Patient Portal
          </h1>
          <p className="text-center text-[#525252] mb-6">
            Sign in or create an account to access your care journey
          </p>

          {/* Tab Buttons */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsSignIn(true)}
              className={`
                flex-1 py-3 rounded-lg text-base font-medium transition-all
                ${isSignIn ? 'bg-white text-[#2D2D2D] shadow-sm' : 'bg-[#F8F9FA] text-[#848484]'}
              `}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignIn(false)}
              className={`
                flex-1 py-3 rounded-lg text-base font-medium transition-all
                ${!isSignIn ? 'bg-white text-[#2D2D2D] shadow-sm' : 'bg-[#F8F9FA] text-[#848484]'}
              `}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              variant="primary"
              size="large"
              fullWidth
              onClick={handleSubmit}
            >
              Sign In
            </Button>

            <button className="w-full text-center text-[#525252] text-sm mt-4">
              Forgot your password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};