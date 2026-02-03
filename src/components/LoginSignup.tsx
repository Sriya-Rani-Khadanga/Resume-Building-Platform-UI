import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LoginSignupProps {
  onLogin: (user: any, token: string) => void;
  supabase: any;
  selectedPath?: string;
}

export function LoginSignup({ onLogin, supabase, selectedPath }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // OTP-only flow: always use email OTP (6-digit code)
  const [isOtpMode, setIsOtpMode] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Magic Link (email OTP) only flow. We no longer use password-based auth.
      // Prevent duplicate requests when loading.
      if (!formData.email) {
        setError('Please enter a valid email address.');
        return;
      }

      if (!otpSent) {
        if (isLogin) {
          // LOGIN with email + password (no OTP, no emails sent)
          if (!formData.password) {
            setError('Please enter your password to sign in.');
            return;
          }

          console.log('Attempting signInWithPassword for:', formData.email);
          const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password,
          });

          if (signInError) {
            // Friendly messages for common errors
            if (/invalid|password/i.test(signInError.message || '')) {
              setError('Incorrect email or password.');
            } else if (/not found|user not found/i.test(signInError.message || '')) {
              setError('No account found with that email. Please sign up.');
            } else {
              setError(signInError.message || 'Failed to sign in.');
            }
            return;
          }

          // On success, session should be present
          if (signInData && (signInData as any).session) {
            const sessionData: any = signInData as any;
            onLogin(sessionData.user, sessionData.session.access_token);
            return;
          }

          // Fallback: try to get session
          const { data: sessionData } = await supabase.auth.getSession();
          if (sessionData?.session) {
            onLogin(sessionData.session.user, sessionData.session.access_token);
            return;
          }

          setError('Signed in but no active session found.');
          return;
        }

        // SIGNUP path: create account which triggers server-side OTP send
        if (!formData.password) {
          setError('Please provide a password to create an account.');
          return;
        }

        console.log('Attempting to sign up (will send OTP) for:', formData.email);
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {},
        });

        if (signUpError) {
          // If user already exists, surface friendly message
          if (/already exists|user exists/i.test(signUpError.message || '')) {
            setError('An account with this email already exists. Please sign in or reset your password.');
          } else {
            setError(signUpError.message || 'Failed to create account.');
          }
          return;
        }

        // Server should send OTP for signup; mark OTP sent state so UI shows input
        setOtpSent(true);
        setError('');
      } else {
        // Verify OTP
        if (!otp || otp.length < 4) {
          setError('Please enter the 6-digit code sent to your email.');
          return;
        }

        // Verify signup OTP (type: 'signup') as required by OTP-only flow
        const { data, error } = await supabase.auth.verifyOtp({
          email: formData.email,
          token: otp,
          type: 'signup',
        });

        if (error) {
          setError(error.message || 'Failed to verify OTP.');
          return;
        }

        if (data && (data as any).session) {
          const sessionData: any = data as any;
          onLogin(sessionData.user, sessionData.session.access_token);
        } else {
          setError('No session found after verification.');
        }
      }
    } catch (error: any) {
      console.error('Authentication error:', error);
      setError(error?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/20 rounded-full translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full -translate-x-48 translate-y-48 blur-3xl"></div>
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            {selectedPath && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-2xl mb-4">
                <span className="text-sm">
                  {selectedPath === 'resume-building' ? '📄 Resume Building Path' : '🎓 Placement Training Path'}
                </span>
              </div>
            )}
            <h1 className="text-3xl text-slate-800 mb-2">
              {isLogin ? 'Welcome Back' : 'Join CareerBuilder'}
            </h1>
            <p className="text-slate-600">
              {isLogin 
                ? 'Transform your career journey with AI-powered guidance'
                : 'Start building your dream career today'
              }
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-2xl">
                {error}
              </div>
            )}

            {otpSent && isOtpMode && (
              <div className="mb-4 p-3 bg-emerald-100 border border-emerald-300 text-emerald-700 rounded-2xl">
                ✨ OTP sent! Check your email for the 6-digit code.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && !isOtpMode && (
                <div className="space-y-2">
                  <label className="text-slate-700">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input 
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="pl-12 h-12 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}

              {/* Show password input for both login and signup (login uses password, signup requires password to create account) */}
              {
                <div className="space-y-2">
                  <label className="text-slate-700">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input 
                      type={showPassword ? "text" : "password"}
                      placeholder={isLogin ? "Enter your password" : "Create a password"}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="pl-12 pr-12 h-12 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              }

              <div className="space-y-2">
                <label className="text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input 
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="pl-12 h-12 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
                    disabled={otpSent && isOtpMode}
                  />
                </div>
              </div>

              {isOtpMode && otpSent && (
                <div className="space-y-2">
                  <label className="text-slate-700">Enter OTP Code</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input 
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="pl-12 h-12 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
                      maxLength={6}
                    />
                  </div>
                </div>
              )}

              {/* Password removed - OTP-only authentication */}

              {/* OTP-only: no toggles between magic link/password */}

              {!isLogin && !isOtpMode && (
                <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <p className="text-sm text-emerald-700">
                    By signing up, you agree to our Terms of Service and Privacy Policy
                  </p>
                </div>
              )}

              <Button 
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {loading ? 'Processing...' : (
                  isOtpMode ? (otpSent ? 'Verify OTP' : 'Send OTP') : 'Sign In'
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-sm text-slate-500">or continue with</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="h-12 rounded-2xl border-slate-200 bg-white/70 hover:bg-white/90"
                onClick={onLogin}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              
              <Button 
                variant="outline" 
                className="h-12 rounded-2xl border-slate-200 bg-white/70 hover:bg-white/90"
                onClick={onLogin}
              >
                <svg className="w-5 h-5 mr-2" fill="#0077b5" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </Button>
            </div>

            {/* Toggle Login/Signup */}
            <div className="text-center mt-6">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"
                }
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="text-center mt-6 space-y-2">
            <p className="text-sm text-slate-500">Trusted by students from 500+ universities</p>
            <div className="flex justify-center items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Secure & Private</span>
              <span>•</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>ATS-Optimized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}