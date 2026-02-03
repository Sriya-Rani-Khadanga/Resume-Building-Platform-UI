# Authentication System - Visual Guide & Code Examples

## 🎨 UI Components Overview

### Login Page Sections

#### Header Section
```
┌───────────────────────────────┐
│    Welcome Back               │
│  Sign in to your account      │
└───────────────────────────────┘
```

#### Email Input
```
┌───────────────────────────────┐
│ Email Address                 │
│ ✉️ [you@example.com........] │
└───────────────────────────────┘
```

#### Password Input
```
┌───────────────────────────────┐
│ Password                      │
│ 🔒 [••••••••] [👁️ toggle]   │
└───────────────────────────────┘
```

#### Sign In Button
```
┌───────────────────────────────┐
│     Sign In (Enabled)         │
└───────────────────────────────┘

┌───────────────────────────────┐
│   ⏳ Signing in... (Loading)   │
└───────────────────────────────┘
```

#### OAuth Buttons
```
┌───────────────────────────────┐
│ 🔵 Continue with Google       │
└───────────────────────────────┘

┌───────────────────────────────┐
│ 🔗 Continue with LinkedIn      │
└───────────────────────────────┘
```

---

## 🎨 Signup Page Sections

### Password Validation Indicator

#### No Input Yet
```
┌──────────────────────────────┐
│ Password requirements:       │
│ ○ At least 8 characters     │
│ ○ At least 1 uppercase      │
│ ○ At least 1 lowercase      │
│ ○ At least 1 number         │
│ ○ At least 1 special char   │
└──────────────────────────────┘
```

#### Partial Input (test)
```
┌──────────────────────────────┐
│ Password requirements:       │
│ ✓ At least 8 characters     │ ← Not met (4 chars)
│ ○ At least 1 uppercase      │
│ ○ At least 1 lowercase      │ ← Met
│ ○ At least 1 number         │
│ ○ At least 1 special char   │
└──────────────────────────────┘
```

#### Full Valid Input (TestPass@123)
```
┌──────────────────────────────┐
│ Password requirements:       │
│ ✓ At least 8 characters     │
│ ✓ At least 1 uppercase      │
│ ✓ At least 1 lowercase      │
│ ✓ At least 1 number         │
│ ✓ At least 1 special char   │
└──────────────────────────────┘
[Create Account] ← Now Enabled!
```

---

## 💻 Code Examples

### Example 1: Using useAuth Hook

```tsx
import { useAuth } from '../contexts/AuthContext';

export const DashboardHeader = () => {
  const { user, isAuthenticated, signOut } = useAuth();

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <header>
      <p>Welcome, {user?.email}!</p>
      <button onClick={signOut}>Logout</button>
    </header>
  );
};
```

### Example 2: Protected Route

```tsx
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const ProtectedComponent = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  if (isLoading) {
    return <div>Loading authentication...</div>;
  }

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return children;
};
```

### Example 3: Logout in Dashboard

```tsx
export const ProfileDashboard = ({ onLogout }) => {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    onLogout?.(); // Call parent callback
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>User: {user?.email}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};
```

### Example 4: Check if User Exists

```tsx
import { useAuth } from '../contexts/AuthContext';

export const UserInfo = () => {
  const { user } = useAuth();

  return (
    <div>
      {user ? (
        <>
          <p>Email: {user.email}</p>
          <p>User ID: {user.id}</p>
          <p>Created: {new Date(user.created_at).toLocaleDateString()}</p>
        </>
      ) : (
        <p>No user information available</p>
      )}
    </div>
  );
};
```

### Example 5: Custom Alert on Login

```tsx
import { useState } from 'react';
import { AuthPage } from './components/auth/AuthPage';
import { toast } from 'sonner'; // or your notification library

export const LoginWithNotification = () => {
  const handleAuthSuccess = (user, token) => {
    toast.success(`Welcome back, ${user.email}!`);
    
    // Navigate to dashboard
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 1000);
  };

  return <AuthPage onAuthSuccess={handleAuthSuccess} />;
};
```

---

## 🔐 Error Handling Examples

### Login Error
```
User enters: invalid@email.com and wrong_password
Clicks "Sign In"

Server response: Invalid login credentials

UI displays:
┌────────────────────────────────┐
│ ⚠️ Invalid login credentials   │
│ Please check your email and    │
│ password and try again.        │
└────────────────────────────────┘
```

### Signup Error - Email Exists
```
User enters: existing@email.com
Clicks "Create Account"

Server response: User already exists

UI displays:
┌────────────────────────────────┐
│ ⚠️ Email already registered    │
│ This email is already in use.  │
│ Try signing in instead.        │
└────────────────────────────────┘
```

### Signup Error - Weak Password
```
User enters: weak (password)
Sees validation:
┌────────────────────────────────┐
│ ○ At least 8 characters        │
│ ○ At least 1 uppercase         │
│ ✓ At least 1 lowercase         │
│ ○ At least 1 number            │
│ ○ At least 1 special char      │
└────────────────────────────────┘
[Create Account] ← Disabled
```

---

## 🔄 State Flow Diagrams

### Authentication State Flow

```
┌─────────────────┐
│ App Initializes │
└────────┬────────┘
         │
    Check Session
         │
    ┌────┴────┐
    │          │
    ▼          ▼
[Session]   [No Session]
    │          │
    ▼          ▼
[Authenticated] [Show Login/Signup]
    │
    ▼
[Redirect to Dashboard]
```

### Signup Flow with Validation

```
┌──────────────┐
│ User Signup  │
└──────┬───────┘
       │
       ▼
  Enter Email
  [Validate format]
       │
       ▼
  Enter Password
  [Check 5 rules]
       │
       ▼
  Confirm Password
  [Match check]
       │
       ▼
  All Valid?
  ├─→ NO  → Show Error
  │
  └─→ YES → Enable Button
            │
            ▼
        Click "Create"
            │
            ▼
        Send to Supabase
            │
       ┌────┴──────┐
       │            │
    Success      Error
       │            │
       ▼            ▼
  Create Session  Show Error
       │            │
       ▼            ▼
   Dashboard    Signup Form
```

---

## 📱 Mobile Responsive Design

### Mobile Login (320px width)
```
┌──────────────────────┐
│   Welcome Back       │
│ Sign in to account   │
├──────────────────────┤
│ Email Address        │
│ [you@example.com..] │
│                      │
│ Password             │
│ [••••••••] [👁️]    │
│                      │
│  [Sign In Button]    │
│                      │
│      or              │
│                      │
│ [Google Button]      │
│ [LinkedIn Button]    │
│                      │
│ Sign up? [link]      │
└──────────────────────┘
```

### Mobile Signup with Validation (320px)
```
┌──────────────────────┐
│  Create Account      │
│ Join our platform    │
├──────────────────────┤
│ Email                │
│ [test@example.com.]  │
│                      │
│ Password             │
│ [TestPass@123.] [👁️]│
│                      │
│ Requirements:        │
│ ✓ 8+ chars           │
│ ✓ Uppercase          │
│ ✓ Lowercase          │
│ ✓ Number             │
│ ✓ Special char       │
│                      │
│ Confirm              │
│ [TestPass@123.] [👁️]│
│ Passwords match ✓    │
│                      │
│ [Create Account]     │
│ (enabled)            │
│                      │
│ Sign in? [link]      │
└──────────────────────┘
```

---

## 🎨 Color Reference

| Element | Color | Tailwind Class |
|---------|-------|---|
| Primary Button | Blue | `bg-blue-600 hover:bg-blue-700` |
| Primary Button Disabled | Light Blue | `bg-blue-400` |
| Border | Gray | `border-gray-300` |
| Text Primary | Dark Gray | `text-gray-900` |
| Text Secondary | Gray | `text-gray-600` |
| Focus Ring | Blue | `focus:ring-2 focus:ring-blue-500` |
| Error Background | Light Red | `bg-red-50` |
| Error Text | Red | `text-red-700` |
| Success Indicator | Green | `text-green-500` |
| Neutral Indicator | Gray | `text-gray-300` |

---

## 🧪 Input Validation Examples

### Valid Email Examples
✅ user@example.com
✅ john.doe@company.co.uk
✅ test+tag@gmail.com

### Invalid Email Examples
❌ userexample.com (missing @)
❌ user@.com (missing domain)
❌ user@example (missing TLD)

### Valid Passwords
✅ TestPass@123
✅ MyPassword#999
✅ SecurePass!456

### Invalid Passwords
❌ test (too short, missing uppercase, number, special)
❌ TestPassword (missing number and special char)
❌ Test1234 (missing special char)
❌ test@123 (missing uppercase)

---

## 🔗 API Integration Reference

### Login Success
```tsx
// Component calls
onLoginSuccess(user, token);

// Receives:
user = {
  id: "user-uuid",
  email: "user@example.com",
  created_at: "2024-02-03T...",
  ...
}

token = "eyJhbGciOiJIUzI1NiIs..." // JWT token
```

### OAuth Success
```tsx
// Google/LinkedIn redirects to /auth/callback
// Supabase handles token exchange
// Returns same user and token as email signup
```

### Error Response
```tsx
// Signup error example
error = {
  message: "User already exists",
  status: 400,
  code: "user_already_registered"
}

// Login error example
error = {
  message: "Invalid login credentials",
  status: 401,
  code: "invalid_credentials"
}
```

---

## 📊 Component Props Reference

### AuthPage Props
```tsx
interface AuthPageProps {
  onAuthSuccess: (user: User, token: string) => void;
}
```

### Login Props
```tsx
interface LoginProps {
  onLoginSuccess: (user: User, token: string) => void;
  onSwitchToSignup: () => void;
}
```

### Signup Props
```tsx
interface SignupProps {
  onSignupSuccess: (user: User, token: string) => void;
  onSwitchToLogin: () => void;
}
```

---

## 🚀 Quick Start Code

```tsx
// In main.tsx or App wrapper
import { AuthProvider } from './contexts/AuthContext';
import App from './App';

export default (
  <AuthProvider>
    <App />
  </AuthProvider>
);

// In your component
import { AuthPage } from './components/auth/AuthPage';

<AuthPage onAuthSuccess={(user, token) => {
  console.log('Logged in:', user.email);
  navigate('/dashboard');
}} />
```

---

**Last Updated:** February 3, 2026
**Status:** ✅ Production-Ready
