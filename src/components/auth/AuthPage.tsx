import React, { useState } from 'react';
import { Login } from './Login';
import { Signup } from './Signup';

interface AuthPageProps {
  onAuthSuccess: (user: any, token: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  const handleLoginSuccess = (user: any, token: string) => {
    onAuthSuccess(user, token);
  };

  const handleSignupSuccess = (user: any, token: string) => {
    onAuthSuccess(user, token);
  };

  return (
    <>
      {mode === 'login' ? (
        <Login 
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={() => setMode('signup')}
        />
      ) : (
        <Signup
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={() => setMode('login')}
        />
      )}
    </>
  );
};
