import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2, Chrome, Linkedin, Check, X } from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { Alert, AlertDescription } from '../ui/alert';

interface SignupProps {
  onSignupSuccess: (user: any, token: string) => void;
  onSwitchToLogin: () => void;
}

export const Signup: React.FC<SignupProps> = ({ onSignupSuccess, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOAuthLoading] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Password validation rules
  const passwordRules = [
    { label: 'At least 8 characters', check: password.length >= 8 },
    { label: 'At least 1 uppercase letter', check: /[A-Z]/.test(password) },
    { label: 'At least 1 lowercase letter', check: /[a-z]/.test(password) },
    { label: 'At least 1 number', check: /\d/.test(password) },
    { label: 'At least 1 special character', check: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
  ];

  const allRulesMet = passwordRules.every(rule => rule.check);
  const passwordsMatch = password === confirmPassword && password.length > 0;

  // Email + Password Signup
  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate inputs
      if (!email.trim()) {
        setError('Please enter an email address');
        setLoading(false);
        return;
      }

      if (!allRulesMet) {
        setError('Password does not meet all requirements');
        setLoading(false);
        return;
      }

      if (!passwordsMatch) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      // Sign up with Supabase (no emailRedirectTo to avoid email confirmation requirement)
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message || 'Signup failed. Please try again.');
        setLoading(false);
        return;
      }

      if (data.session) {
        // Immediately signed in after signup
        onSignupSuccess(data.user, data.session.access_token);
      } else if (data.user) {
        // User created - Supabase should auto-confirm with default settings
        setError('Account created! Please sign in with your credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

  // OAuth Signup (Google or LinkedIn)
  const handleOAuthSignup = async (provider: 'google' | 'linkedin') => {
    setError('');
    setOAuthLoading(provider);

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (oauthError) {
        setError(oauthError.message || `${provider} signup failed`);
      }
    } catch (err: any) {
      setError(err.message || `An error occurred during ${provider} signup`);
    } finally {
      setOAuthLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">Create Account</h1>
        <p className="text-center text-gray-600 mb-8">Join our placement platform</p>

        {/* Error Alert */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertDescription className="text-red-700">{error}</AlertDescription>
          </Alert>
        )}

        {/* Email + Password Form */}
        <form onSubmit={handleEmailSignup} className="space-y-4 mb-6">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Password Requirements */}
          {password && (
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p className="text-sm font-medium text-gray-700">Password requirements:</p>
              {passwordRules.map((rule, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  {rule.check ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <X className="h-4 w-4 text-gray-300" />
                  )}
                  <span className={rule.check ? 'text-green-600' : 'text-gray-600'}>{rule.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Confirm Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {confirmPassword && !passwordsMatch && (
              <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
            )}
            {passwordsMatch && (
              <p className="text-xs text-green-500 mt-1">Passwords match ✓</p>
            )}
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            disabled={loading || !allRulesMet || !passwordsMatch}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2 mt-6"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-sm text-gray-500">or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-3 mb-6">
          {/* Google Button */}
          <button
            onClick={() => handleOAuthSignup('google')}
            disabled={oauthLoading === 'google'}
            className="w-full border-2 border-gray-300 hover:border-gray-400 disabled:border-gray-200 bg-white hover:bg-gray-50 disabled:bg-gray-50 text-gray-700 font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
          >
            {oauthLoading === 'google' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Chrome className="h-5 w-5" />
            )}
            {oauthLoading === 'google' ? 'Connecting...' : 'Sign up with Google'}
          </button>

          {/* LinkedIn Button */}
          <button
            onClick={() => handleOAuthSignup('linkedin')}
            disabled={oauthLoading === 'linkedin'}
            className="w-full border-2 border-gray-300 hover:border-gray-400 disabled:border-gray-200 bg-white hover:bg-gray-50 disabled:bg-gray-50 text-gray-700 font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
          >
            {oauthLoading === 'linkedin' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Linkedin className="h-5 w-5" />
            )}
            {oauthLoading === 'linkedin' ? 'Connecting...' : 'Sign up with LinkedIn'}
          </button>
        </div>

        {/* Login Link */}
        <p className="text-center text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};
