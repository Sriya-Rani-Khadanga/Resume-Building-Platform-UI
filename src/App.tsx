import React, { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AuthPage } from './components/auth/AuthPage';
import { ProfileDashboard } from './components/ProfileDashboard';
import { ResumeBuilderDashboard } from './components/ResumeBuilderDashboard';
import { ResumeBuilderSteps } from './components/ResumeBuilderSteps';
import { SmartUploads } from './components/SmartUploads';
import { SavedResumes } from './components/SavedResumes';
import { AIResumeAnalysis } from './components/AIResumeAnalysis';
import { CoverLetterGenerator } from './components/CoverLetterGenerator';
import { CareerSurveyNew } from './components/CareerSurveyNew';
import { JobsRewardsInterview } from './components/JobsRewardsInterview';
import { AISuggestionsNew } from './components/AISuggestionsNew';
import { PlacementTrainingDashboard } from './components/PlacementTrainingDashboard';
import { TrainingModules } from './components/TrainingModules';
import { InternshipPortal } from './components/InternshipPortal';
import { InterviewScheduler } from './components/InterviewScheduler';
import { CareerAnalysis } from './components/CareerAnalysis';
import { SkillsManagement } from './components/SkillsManagement';
import { Toaster } from './components/ui/sonner';
import { supabase } from './utils/supabase/client';
import AuthCallback from './pages/AuthCallback';
import { ResetCallback } from './pages/ResetCallback';
import SignupOtp from './pages/SignupOtp';

export default function App() {
  const [currentView, setCurrentView] = useState('welcome'); // welcome, path-selection, login, dashboard, or specific section
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [selectedPath, setSelectedPath] = useState(null); // 'resume-building' or 'placement-training'

  // Render layout with Toaster
  const renderWithToaster = (component: React.ReactNode) => (
    <>
      {component}
      <Toaster position="top-center" richColors />
    </>
  );

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUser(session.user);
        setAccessToken(session.access_token);
        setIsAuthenticated(true);
        // Check if user has a preferred path stored
        const storedPath = localStorage.getItem('selectedPath');
        if (storedPath) {
          setSelectedPath(storedPath);
          setCurrentView(storedPath === 'placement-training' ? 'placement-training-dashboard' : 'dashboard');
        } else {
          setCurrentView('dashboard');
        }
      }
    };
    
    checkSession();
    
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setUser(session.user);
        setAccessToken(session.access_token);
        setIsAuthenticated(true);
        const storedPath = localStorage.getItem('selectedPath');
        if (storedPath) {
          setSelectedPath(storedPath);
          setCurrentView(storedPath === 'placement-training' ? 'placement-training-dashboard' : 'dashboard');
        } else {
          setCurrentView('dashboard');
        }
      } else {
        setUser(null);
        setAccessToken(null);
        setIsAuthenticated(false);
        setSelectedPath(null);
        setCurrentView('welcome');
        localStorage.removeItem('selectedPath');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = (userData, token) => {
    setUser(userData);
    setAccessToken(token);
    setIsAuthenticated(true);
    // Navigate based on selected path
    if (selectedPath === 'resume-building') {
      setCurrentView('dashboard'); // Will show ResumeBuilderDashboard due to selectedPath
    } else if (selectedPath === 'placement-training') {
      setCurrentView('placement-training-dashboard');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handlePathSelection = (path: string) => {
    setSelectedPath(path);
    localStorage.setItem('selectedPath', path);
    setCurrentView('login');
  };

  const handleNavigation = (section: string) => {
    setCurrentView(section);
  };

  const handleBack = () => {
    if (selectedPath === 'placement-training') {
      setCurrentView('placement-training-dashboard');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setAccessToken(null);
    setIsAuthenticated(false);
    setSelectedPath(null);
    setCurrentView('welcome');
  };

  // Welcome Screen
  if (currentView === 'welcome') {
    return renderWithToaster(<WelcomeScreen onPathSelect={handlePathSelection} />);
  }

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

  // Login/Signup Screen
  if (currentView === 'login' && !isAuthenticated) {
    return renderWithToaster(<AuthPage onAuthSuccess={handleLogin} />);
  }

  // Main Application Views
  let component;
  
  switch (currentView) {
    case 'dashboard':
      // Use ResumeBuilderDashboard for resume-building path, ProfileDashboard for general use
      if (selectedPath === 'resume-building') {
        component = <ResumeBuilderDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      } else {
        component = <ProfileDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      }
      break;
    
    case 'placement-training-dashboard':
      component = <PlacementTrainingDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      break;
    
    // Resume Builder Features (only for resume-building path)
    case 'resume-builder':
      component = <ResumeBuilderSteps onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    case 'smart-uploads':
      component = <SmartUploads onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    case 'saved-resumes':
      component = <SavedResumes onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    case 'ai-resume-analysis':
      component = <AIResumeAnalysis onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    case 'cover-letter':
      component = <CoverLetterGenerator onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    case 'templates':
    case 'live-preview':
    case 'ai-content':
    case 'version-history':
    case 'download-export':
      component = <ResumeBuilderSteps onBack={handleBack} user={user} accessToken={accessToken} />;
      break;
    
    // Career Features (available for both paths)
    case 'career-survey':
      component = <CareerSurveyNew onBack={() => selectedPath === 'placement-training' ? setCurrentView('placement-training-dashboard') : handleBack()} user={user} accessToken={accessToken} />;
      break;
    case 'job-matches':
      component = <JobsRewardsInterview onBack={() => selectedPath === 'placement-training' ? setCurrentView('placement-training-dashboard') : handleBack()} />;
      break;
    case 'ai-suggestions':
      component = <AISuggestionsNew onBack={() => selectedPath === 'placement-training' ? setCurrentView('placement-training-dashboard') : handleBack()} />;
      break;
    case 'credits-rewards':
      component = <JobsRewardsInterview onBack={() => selectedPath === 'placement-training' ? setCurrentView('placement-training-dashboard') : handleBack()} />;
      break;
    
    // Training Features (only for placement-training path)
    case 'training-modules':
      component = <TrainingModules onBack={() => setCurrentView('placement-training-dashboard')} user={user} accessToken={accessToken} />;
      break;
    case 'internship-portal':
      component = <InternshipPortal onBack={() => setCurrentView('placement-training-dashboard')} user={user} accessToken={accessToken} />;
      break;
    case 'interview-scheduler':
      component = <InterviewScheduler onBack={() => setCurrentView('placement-training-dashboard')} user={user} accessToken={accessToken} />;
      break;
    case 'career-analysis':
      component = <CareerAnalysis onBack={() => setCurrentView('placement-training-dashboard')} user={user} accessToken={accessToken} />;
      break;
    case 'skills-management':
      component = <SkillsManagement onBack={() => setCurrentView('placement-training-dashboard')} user={user} accessToken={accessToken} />;
      break;
    
    default:
      // Default based on selected path
      if (selectedPath === 'placement-training') {
        component = <PlacementTrainingDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      } else if (selectedPath === 'resume-building') {
        component = <ResumeBuilderDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      } else {
        component = <ProfileDashboard onNavigate={handleNavigation} onLogout={handleLogout} user={user} accessToken={accessToken} />;
      }
  }
  
  return renderWithToaster(component);
}