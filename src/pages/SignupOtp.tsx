import React, { useState } from 'react';
import { supabase } from '../utils/supabase/client';

/**
 * SignupOtp
 *
 * Implements Email OTP (6-digit) signup + verification using Supabase JS v2.
 * Flow:
 *  1. User submits email + password -> calls `supabase.auth.signUp()`
 *     (Do NOT set `emailRedirectTo` or use signInWithOtp; rely on server-side OTP send.)
 *  2. Server sends 6-digit OTP to email (configured in Supabase Dashboard).
 *  3. User enters OTP code -> call `supabase.auth.verifyOtp({ email, token, type: 'signup' })`.
 *  4. On success, a session is established and we redirect to `/` (dashboard).
 *
 * Notes:
 * - This component is frontend-only and assumes Supabase project is configured
 *   to send numeric OTPs for signups and SMTP is working.
 * - Error messages are shown for invalid/expired codes and existing users.
 */

export default function SignupOtp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Trigger sign up which will cause Supabase to send the OTP (server-side).
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    setLoading(true);
    try {
      // IMPORTANT: do NOT pass emailRedirectTo or use signInWithOtp.
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // no redirect URL, no magic link
        },
      });

      // Debug: log the raw signUp response to help diagnose email delivery
      console.log('supabase.auth.signUp response:', { data, signUpError });

      if (signUpError) {
        // Friendly messages for common cases
        const msg = signUpError.message || 'Failed to create account.';
        if (/already exists|user exists/i.test(msg)) {
          setError('An account with this email already exists. Try logging in.');
        } else {
          setError(msg);
        }
        return;
      }

      // If signUp returns without error, the server should have sent the OTP.
      setOtpSent(true);
    } catch (err: any) {
      setError(err?.message || 'Unexpected error during signup.');
    } finally {
      setLoading(false);
    }
  };

  // Verify signup OTP (type: 'signup')
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!otp || otp.length < 4) {
      setError('Please enter the 6-digit code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'signup',
      });

      // Debug: log verifyOtp response
      console.log('supabase.auth.verifyOtp response:', { data, verifyError });

      if (verifyError) {
        const msg = verifyError.message || 'Failed to verify code.';
        if (/invalid|incorrect/i.test(msg)) {
          setError('Invalid code. Please check the 6-digit code and try again.');
        } else if (/expired/i.test(msg)) {
          setError('This code has expired. Please request a new code.');
        } else {
          setError(msg);
        }
        return;
      }

      // On success, Supabase should establish a session (data.session)
      // If session exists, redirect to dashboard/root.
      // If session is not returned, getSession() may pick it up if server set cookies.
      const session = (data as any)?.session;
      if (session) {
        // Session present — redirect to app root
        window.location.href = '/';
        return;
      }

      // As a fallback, try to fetch session and then redirect
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session) {
        window.location.href = '/';
        return;
      }

      // If no session established, inform the user but still redirect to login
      setError('Verified but no active session found. Please sign in.');
    } catch (err: any) {
      setError(err?.message || 'Unexpected error while verifying code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {!otpSent ? (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 p-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 p-2 border rounded"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-emerald-600 text-white rounded"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-sm text-slate-600">We sent a 6‑digit code to <strong>{email}</strong>. Enter it below to verify your account.</p>

            <div>
              <label className="block text-sm text-slate-700">6‑digit code</label>
              <input
                type="text"
                inputMode="numeric"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                className="w-full mt-1 p-2 border rounded"
                required
                maxLength={6}
              />
            </div>

            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="flex-1 py-2 bg-emerald-600 text-white rounded">
                {loading ? 'Verifying...' : 'Verify code'}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={async () => {
                  // Allow the user to request a new OTP by calling signUp again
                  setError(null);
                  setLoading(true);
                  try {
                    await supabase.auth.signUp({ email, password, options: {} });
                    setOtpSent(true);
                  } catch (err: any) {
                    setError(err?.message || 'Failed to resend code.');
                  } finally {
                    setLoading(false);
                  }
                }}
                className="py-2 px-3 border rounded"
              >
                Resend
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
