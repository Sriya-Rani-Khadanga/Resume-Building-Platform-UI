# Code Changes - Line-by-Line Reference

## File 1: src/components/auth/Signup.tsx

### Change: Remove emailRedirectTo from signup

**Location**: Line 60-66

**Before**:
```tsx
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
```

**After**:
```tsx
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });
```

**Why**: Removing `emailRedirectTo` prevents Supabase from sending email confirmation (magic link). Users are auto-confirmed immediately.

---

## File 2: src/components/auth/Login.tsx

### Change 1: Add imports for forgot password

**Location**: Line 1-4

**Before**:
```tsx
import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2, Chrome, Linkedin } from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { Alert, AlertDescription } from '../ui/alert';
```

**After**:
```tsx
import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2, Chrome, Linkedin, ArrowLeft } from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { Alert, AlertDescription } from '../ui/alert';
```

**Why**: Added `ArrowLeft` icon for forgot password view back button.

---

### Change 2: Add ForgotPasswordView component

**Location**: Before Login component (Lines ~5-100)

**New Code Added**:
```tsx
const ForgotPasswordView: React.FC<{
  email: string;
  onBack: () => void;
}> = ({ email: initialEmail, onBack }) => {
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/reset-callback`,
      });

      if (resetError) {
        setError(resetError.message || 'Failed to send reset email');
      } else {
        setSuccess('Password reset email sent! Check your inbox for the reset link.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Login
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h1>
        <p className="text-gray-600 mb-8">Enter your email to receive a password reset link</p>

        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertDescription className="text-red-700">{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <AlertDescription className="text-green-700">{success}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSendReset} className="space-y-4">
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Sending...' : 'Send Reset Email'}
          </button>
        </form>
      </div>
    </div>
  );
};
```

**Why**: New component to handle password reset email sending.

---

### Change 3: Add state for forgot password view

**Location**: After component props (Line ~105)

**Before**:
```tsx
export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOAuthLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
```

**After**:
```tsx
export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOAuthLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
```

**Why**: Track whether to show forgot password view or login view.

---

### Change 4: Add "Forgot Password?" button to password label

**Location**: Around Line 220-225 in password field

**Before**:
```tsx
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
```

**After**:
```tsx
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
```

**Why**: Add "Forgot Password?" link next to password label for easy access.

---

### Change 5: Wrap return JSX in conditional render

**Location**: At return statement (Line ~175)

**Before**:
```tsx
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">Welcome Back</h1>
        ...
```

**After**:
```tsx
  return (
    <>
      {showForgotPassword ? (
        <ForgotPasswordView
          email={email}
          onBack={() => setShowForgotPassword(false)}
        />
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
          <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
            {/* Header */}
            <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">Welcome Back</h1>
            ...
            </div>
          </div>
      )}
    </>
  );
};
```

**Why**: Show ForgotPasswordView when `showForgotPassword` is true, otherwise show login form.

---

## File 3: src/pages/ResetCallback.tsx (NEW FILE)

**Full File Content**: [See ResetCallback.tsx](src/pages/ResetCallback.tsx)

**Key Features**:
- Verifies recovery session from Supabase
- Password validation (same 5 rules as signup)
- Password confirmation matching
- Calls `supabase.auth.updateUser({ password: newPassword })`
- Success message with redirect
- Error handling with recovery options

---

## File 4: src/App.tsx

### Change 1: Add ResetCallback import

**Location**: Line 23 (after other imports)

**Before**:
```tsx
import { Toaster } from './components/ui/sonner';
import { supabase } from './utils/supabase/client';
import AuthCallback from './pages/AuthCallback';
import SignupOtp from './pages/SignupOtp';
```

**After**:
```tsx
import { Toaster } from './components/ui/sonner';
import { supabase } from './utils/supabase/client';
import AuthCallback from './pages/AuthCallback';
import { ResetCallback } from './pages/ResetCallback';
import SignupOtp from './pages/SignupOtp';
```

**Why**: Import the new ResetCallback component.

---

### Change 2: Add reset callback route

**Location**: Around Line 130-145 (after AuthCallback route)

**Before**:
```tsx
  // Special-case the auth callback path. Vite dev server serves index.html
  // for SPA routes, so when the magic link lands on /auth/callback we render
  // the callback page which will finalize login and redirect to '/'.
  if (typeof window !== 'undefined' && window.location.pathname === '/auth/callback') {
    return renderWithToaster(<AuthCallback />);
  }

  // Expose a /signup route to render the OTP signup flow directly
  if (typeof window !== 'undefined' && window.location.pathname === '/signup') {
    return renderWithToaster(<SignupOtp />);
  }
```

**After**:
```tsx
  // Special-case the auth callback path. Vite dev server serves index.html
  // for SPA routes, so when the OAuth redirect lands on /auth/callback we render
  // the callback page which will finalize login and redirect to '/'.
  if (typeof window !== 'undefined' && window.location.pathname === '/auth/callback') {
    return renderWithToaster(<AuthCallback />);
  }

  // Special-case the password reset callback path. When user clicks the reset link
  // from email, it lands on /auth/reset-callback to update the password.
  if (typeof window !== 'undefined' && window.location.pathname === '/auth/reset-callback') {
    return renderWithToaster(<ResetCallback />);
  }

  // Expose a /signup route to render the OTP signup flow directly
  if (typeof window !== 'undefined' && window.location.pathname === '/signup') {
    return renderWithToaster(<SignupOtp />);
  }
```

**Why**: Handle the `/auth/reset-callback` route that Supabase reset emails link to.

---

## File 5: src/utils/supabase/client.ts

### Change: Remove console.log security leak

**Location**: Line ~8 (after key definition)

**Before**:
```tsx
const PUBLIC_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxZHdrYXRrZnRxamJ3eHZnbHVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2OTU4NDUsImV4cCI6MjA4NTI3MTg0NX0.LU989B5NQPOUsDM35Tn14JGho5qQFzaGas';

// Log the final Supabase URL so you can confirm in the browser console
console.log('Supabase URL used by client:', SUPABASE_URL);

export const supabase = createClient(SUPABASE_URL, PUBLIC_ANON_KEY, {
```

**After**:
```tsx
const PUBLIC_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxZHdrYXRrZnRxamJ3eHZnbHVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2OTU4NDUsImV4cCI6MjA4NTI3MTg0NX0.LU989B5NQPOUsDM35Tn14JGho5qQFzaGas';

export const supabase = createClient(SUPABASE_URL, PUBLIC_ANON_KEY, {
```

**Why**: Prevent project URL from being exposed in browser console logs.

---

## Summary of Changes

| File | Type | Changes | Impact |
|------|------|---------|--------|
| Signup.tsx | Modified | 1 section (6 lines) | Remove email confirmation requirement |
| Login.tsx | Modified | 5 sections (~150 lines) | Add password reset feature |
| ResetCallback.tsx | New | ~290 lines | Handle password reset link clicks |
| App.tsx | Modified | 2 sections (8 lines) | Add reset route |
| client.ts | Modified | 1 line removed | Remove security leak |

**Total Lines Changed**: ~360 lines  
**Files Modified**: 4  
**Files Created**: 2 (ResetCallback.tsx + documentation)  
**Breaking Changes**: 0 (backward compatible)

---

## Testing the Changes

### 1. Test Signup Without Email Confirmation
```
1. Sign up with email + password
2. ✅ Immediately logged in (no email confirmation needed)
3. ✅ Supabase shows user as "Confirmed"
```

### 2. Test Forgot Password Feature
```
1. Click "Forgot Password?" on login
2. Enter email
3. ✅ Reset email sent
4. Click email link
5. ✅ ResetCallback page loads
6. Enter new password
7. ✅ Password updated
8. ✅ Redirected to login
9. Login with new password ✅
```

### 3. Test No Console Logs
```
1. Open browser DevTools (F12)
2. Go to Console tab
3. ✅ No "Supabase URL" log message
```

---

## Rollback Instructions

If you need to revert changes:

**For Signup.tsx**: Add back `options: { emailRedirectTo: ... }`

**For Login.tsx**: Remove ForgotPasswordView component and state

**For ResetCallback.tsx**: Delete file

**For App.tsx**: Remove ResetCallback import and route check

**For client.ts**: Add back the console.log statement
