import React from 'react';
import { 
  FileText, Target, Star, TrendingUp, ChevronRight, LogOut, User, 
  Sparkles, Brain, Compass, Crown, Calendar, Briefcase
} from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface ProfileDashboardProps {
  onNavigate: (section: string) => void;
  onLogout: () => void;
  user?: any;
  accessToken?: string;
}

export function ProfileDashboard({ onNavigate, onLogout, user }: ProfileDashboardProps) {
  const features = [
    // Resume Builder Features - Only main entry point
    {
      id: 'resume-builder',
      title: 'AI Resume Builder',
      description: 'Create ATS-friendly resumes with AI assistance',
      icon: FileText,
      gradient: 'from-emerald-500 to-emerald-600',
      hoverGradient: 'from-emerald-600 to-emerald-700',
      category: 'Resume Builder',
      isMain: true
    },

    // Career & Job Features
    {
      id: 'career-survey',
      title: 'Career Discovery',
      description: 'Find your ideal career path with AI guidance',
      icon: Compass,
      gradient: 'from-orange-500 to-orange-600',
      hoverGradient: 'from-orange-600 to-orange-700',
      category: 'Career',
      isMain: true
    },
    {
      id: 'job-matches',
      title: 'Smart Job Matching',
      description: 'AI-powered job recommendations',
      icon: Target,
      gradient: 'from-green-500 to-green-600',
      hoverGradient: 'from-green-600 to-green-700',
      category: 'Career',
      isMain: true
    },
    {
      id: 'ai-suggestions',
      title: 'AI Career Coach',
      description: 'Personalized career advice & insights',
      icon: Brain,
      gradient: 'from-violet-500 to-violet-600',
      hoverGradient: 'from-violet-600 to-violet-700',
      category: 'Career'
    },
    {
      id: 'credits-rewards',
      title: 'Supercoins & Rewards',
      description: 'Earn rewards for career progress',
      icon: Crown,
      gradient: 'from-yellow-500 to-yellow-600',
      hoverGradient: 'from-yellow-600 to-yellow-700',
      category: 'Career'
    },


  ];

  const mainFeatures = features.filter(f => f.isMain);
  const careerFeatures = features.filter(f => f.category === 'Career' && !f.isMain);

  const FeatureCard = ({ feature, size = 'normal' }) => {
    const Icon = feature.icon;
    const isLarge = size === 'large';
    
    return (
      <Button
        onClick={() => onNavigate(feature.id)}
        className={`${isLarge ? 'h-auto p-8' : 'h-auto p-6'} bg-gradient-to-br ${feature.gradient} hover:${feature.hoverGradient} text-white rounded-3xl shadow-xl border-0 flex flex-col items-center gap-4 group transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}
      >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
        
        <div className={`${isLarge ? 'w-20 h-20' : 'w-16 h-16'} bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors relative z-10`}>
          <Icon className={`${isLarge ? 'w-10 h-10' : 'w-8 h-8'}`} />
        </div>
        
        <div className="text-center relative z-10">
          <div className={`${isLarge ? 'text-xl' : 'text-lg'} mb-1`}>{feature.title}</div>
          <div className={`${isLarge ? 'text-base' : 'text-sm'} opacity-90`}>{feature.description}</div>
        </div>
        
        {isLarge && (
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform relative z-10" />
        )}
        
        {/* Sparkle Effect */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-4 h-4 text-white/60" />
        </div>
      </Button>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header with Logout */}
        <div className="flex items-center justify-between">
          <div className="text-center flex-1 space-y-4">
            <h1 className="text-4xl text-slate-800">Welcome back, {user?.user_metadata?.name || 'Professional'}!</h1>
            <p className="text-lg text-slate-600">Your comprehensive career building toolkit awaits ✨</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="h-12 px-4 rounded-2xl border-slate-200 hover:bg-slate-50 flex items-center gap-2"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </Button>
            <Button
              variant="outline"
              onClick={onLogout}
              className="h-12 px-4 rounded-2xl border-slate-200 hover:bg-slate-50 flex items-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>

        {/* Profile Strength Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl text-slate-800 mb-2">Career Profile Strength</h2>
              <p className="text-slate-600">Complete your profile to unlock premium features</p>
            </div>
            <div className="text-right">
              <div className="text-3xl text-emerald-600 mb-1">87%</div>
              <div className="text-sm text-slate-500">Complete</div>
            </div>
          </div>
          
          <Progress value={87} className="h-3 mb-6" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-emerald-800">Resume</div>
                <div className="text-xs text-emerald-600">Completed</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-2xl border border-orange-200">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-orange-800">Career Survey</div>
                <div className="text-xs text-orange-600">80% Complete</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-2xl border border-purple-200">
              <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-purple-800">Job Applications</div>
                <div className="text-xs text-purple-600">3 Active</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Features - Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mainFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} size="large" />
          ))}
        </div>



        {/* Career Features */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-slate-800">Career Development</h2>
              <p className="text-slate-600">Discover and advance your career</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {careerFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>



        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg border border-white/50 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-2xl text-slate-800 mb-1">95</div>
            <div className="text-sm text-slate-600">Resume Score</div>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg border border-white/50 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-2xl text-slate-800 mb-1">247</div>
            <div className="text-sm text-slate-600">Profile Views</div>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg border border-white/50 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl text-slate-800 mb-1">34</div>
            <div className="text-sm text-slate-600">Job Matches</div>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg border border-white/50 text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Crown className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-2xl text-slate-800 mb-1">2,450</div>
            <div className="text-sm text-slate-600">Supercoins</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl text-slate-800 mb-6">Recent Activity</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-50 to-emerald-25 rounded-2xl border border-emerald-200">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-800">Resume updated with new template</div>
                <div className="text-sm text-slate-600">Used AI suggestions to optimize content</div>
              </div>
              <Badge className="bg-emerald-100 text-emerald-700">New</Badge>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-50 to-orange-25 rounded-2xl border border-orange-200">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-800">Earned 250 Supercoins</div>
                <div className="text-sm text-slate-600">Completed career survey milestone</div>
              </div>
              <div className="text-sm text-slate-500">2 hours ago</div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-25 rounded-2xl border border-blue-200">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-800">Interview scheduled</div>
                <div className="text-sm text-slate-600">TechCorp Inc. - Software Engineer position</div>
              </div>
              <div className="text-sm text-slate-500">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}