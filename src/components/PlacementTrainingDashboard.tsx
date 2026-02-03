import React, { useState, useEffect } from 'react';
import { 
  Target, Star, TrendingUp, LogOut, User, Bell, Search, Filter,
  Sparkles, Brain, Compass, Calendar, Briefcase, BookOpen, 
  Award, Flame, Zap, CheckCircle, MessageSquare, Users, Code, Mic, 
  Trophy, Heart, Coins, ArrowRight, Rocket, Play, Lock, Gift,
  Timer, ChevronUp, ChevronDown, Medal, Crown, Gamepad2, Send,
  Clock, MapPin, Phone, Video, Mail, BadgeCheck, UserCheck
} from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface PlacementTrainingDashboardProps {
  onNavigate: (section: string) => void;
  onLogout: () => void;
  user?: any;
  accessToken?: string;
}

export function PlacementTrainingDashboard({ onNavigate, onLogout, user }: PlacementTrainingDashboardProps) {
  const [currentStreak, setCurrentStreak] = useState(7);
  const [totalXP, setTotalXP] = useState(2450);
  const [superCoins, setSuperCoins] = useState(150);
  const [showMentorPanel, setShowMentorPanel] = useState(true);
  const [selectedMentorCategory, setSelectedMentorCategory] = useState('all');
  const [mentorSearchQuery, setMentorSearchQuery] = useState('');

  // Skill progress data
  const skillProgress = {
    aptitude: 95,
    coding: 88,
    softSkills: 75,
    communication: 92
  };

  // Calculate overall career readiness
  const overallReadiness = Math.round(
    (skillProgress.aptitude + skillProgress.coding + skillProgress.softSkills + skillProgress.communication) / 4
  );

  // Mentor data
  const mentors = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      designation: 'Career Placement Officer',
      category: 'placement',
      domain: 'technical',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616c639db8b?w=150&h=150&fit=crop&crop=face',
      isOnline: true,
      rating: 4.9,
      sessions: 230,
      expertise: ['Technical Interviews', 'Resume Review'],
      nextAvailable: '2:00 PM Today'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      designation: 'Senior Software Engineer at Google',
      category: 'professional',
      domain: 'technical',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isOnline: false,
      rating: 4.8,
      sessions: 156,
      expertise: ['System Design', 'Coding Interviews'],
      nextAvailable: 'Tomorrow 10:00 AM'
    },
    {
      id: '3',
      name: 'Anita Desai',
      designation: 'Communication Specialist',
      category: 'placement',
      domain: 'communication',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      isOnline: true,
      rating: 4.9,
      sessions: 189,
      expertise: ['Public Speaking', 'Interview Skills'],
      nextAvailable: '4:30 PM Today'
    },
    {
      id: '4',
      name: 'Arjun Patel',
      designation: 'Final Year Student - IIT Bombay',
      category: 'student',
      domain: 'aptitude',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isOnline: true,
      rating: 4.7,
      sessions: 94,
      expertise: ['Aptitude Tests', 'Study Tips'],
      nextAvailable: '6:00 PM Today'
    }
  ];

  // Leaderboard data
  const leaderboardData = [
    { rank: 1, name: 'Rahul Verma', xp: 4250, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face', streak: 45 },
    { rank: 2, name: 'Priya Kapoor', xp: 3890, avatar: 'https://images.unsplash.com/photo-1494790108755-2616c639db8b?w=50&h=50&fit=crop&crop=face', streak: 38 },
    { rank: 3, name: 'Arjun Singh', xp: 3420, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face', streak: 32 },
    { rank: 4, name: 'You', xp: totalXP, avatar: user?.user_metadata?.avatar_url, streak: currentStreak, isCurrentUser: true }
  ];

  // Filter mentors
  const filteredMentors = mentors.filter(mentor => {
    const matchesCategory = selectedMentorCategory === 'all' || mentor.category === selectedMentorCategory;
    const matchesSearch = mentor.name.toLowerCase().includes(mentorSearchQuery.toLowerCase()) ||
                         mentor.designation.toLowerCase().includes(mentorSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Unified Semicircular Progress Chart Component
  const UnifiedProgressChart = () => {
    const skills = [
      { label: 'Aptitude', value: skillProgress.aptitude, color: '#f59e0b', gradientFrom: '#fbbf24', gradientTo: '#f59e0b', bgColor: '#fef3c7' },
      { label: 'Coding', value: skillProgress.coding, color: '#3b82f6', gradientFrom: '#60a5fa', gradientTo: '#3b82f6', bgColor: '#dbeafe' },
      { label: 'Soft Skills', value: skillProgress.softSkills, color: '#ec4899', gradientFrom: '#f472b6', gradientTo: '#ec4899', bgColor: '#fce7f3' },
      { label: 'Communication', value: skillProgress.communication, color: '#7c8471', gradientFrom: '#94a582', gradientTo: '#7c8471', bgColor: '#f0f4e8' }
    ];

    const width = 320;
    const height = 190;
    const centerX = width / 2;
    const centerY = height - 20;
    const maxRadius = 145;
    const minRadius = 55;
    const strokeWidth = 18;
    
    return (
      <div className="relative flex flex-col items-center py-4">
        {/* SVG Chart Container with subtle background glow */}
        <div className="relative">
          {/* Decorative background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-olive-50/30 via-transparent to-transparent blur-2xl rounded-full"></div>
          
          <svg width={width} height={height} className="overflow-visible relative z-10">
            <defs>
              {/* Gradient definitions for each skill */}
              {skills.map((skill, index) => (
                <linearGradient key={`gradient-${index}`} id={`skillGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={skill.gradientFrom} />
                  <stop offset="100%" stopColor={skill.gradientTo} />
                </linearGradient>
              ))}
            </defs>
            
            {skills.map((skill, index) => {
              const radius = minRadius + ((maxRadius - minRadius) / (skills.length - 1)) * (skills.length - 1 - index);
              const circumference = Math.PI * radius;
              const strokeDashoffset = circumference - (skill.value / 100) * circumference;
              
              return (
                <g key={skill.label}>
                  {/* Background arc with subtle shadow */}
                  <path
                    d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
                    fill="none"
                    stroke={skill.bgColor}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  {/* Progress arc with gradient and glow */}
                  <path
                    d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${centerX + radius} ${centerY}`}
                    fill="none"
                    stroke={`url(#skillGradient-${index})`}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-1500 ease-out"
                    style={{ 
                      filter: `drop-shadow(0 0 6px ${skill.color}50) drop-shadow(0 2px 8px ${skill.color}30)`,
                      opacity: 0.95
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        
        {/* Score Display - Below the Chart */}
        <div className="flex flex-col items-center mt-4 space-y-3">
          <div className="relative">
            {/* Decorative circle behind percentage */}
            <div className="absolute inset-0 bg-gradient-to-br from-olive-100 to-olive-200 rounded-full blur-xl opacity-40 scale-150"></div>
            <div className="relative flex flex-col items-center">
              <div className="text-5xl font-bold bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-1">
                {overallReadiness}%
              </div>
              <div className="text-xs tracking-wider uppercase text-slate-500 font-medium mb-2">Career Readiness</div>
            </div>
          </div>
          
          <Badge className="bg-gradient-to-r from-olive-500 to-olive-600 text-white border-0 px-4 py-1.5 shadow-lg shadow-olive-500/30">
            <Star className="w-3 h-3 mr-1.5" />
            {overallReadiness >= 90 ? 'Expert Level' : overallReadiness >= 75 ? 'Proficient' : 'Intermediate'}
          </Badge>
        </div>
        
        {/* Elegant Legend with refined styling */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-6 w-full px-2">
          {skills.map((skill, index) => (
            <div key={skill.label} className="flex items-center gap-2.5 group cursor-default">
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow-sm transition-transform duration-200 group-hover:scale-125" 
                style={{ 
                  background: `linear-gradient(135deg, ${skill.gradientFrom}, ${skill.gradientTo})`,
                  boxShadow: `0 0 8px ${skill.color}40`
                }}
              ></div>
              <span className="text-xs text-slate-700 truncate flex-1 font-medium">{skill.label}</span>
              <span className="text-xs font-semibold text-slate-800 tabular-nums">{skill.value}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50">
      <div className="max-w-[1600px] mx-auto p-6">
        
        {/* Elegant Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl text-slate-800 mb-2">Career Training Hub</h1>
            <p className="text-slate-600">Learn. Compete. Level Up — Your Placement Journey is a Game of Growth.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/40">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-slate-700">{currentStreak} streak</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/40">
              <Coins className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-slate-700">{superCoins}</span>
            </div>
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.user_metadata?.avatar_url} />
              <AvatarFallback>{user?.email?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
            </Avatar>
            <Button onClick={onLogout} variant="ghost" size="sm">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* Left Sidebar - Progress Analytics */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            
            {/* Unified Progress Chart */}
            <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-lg text-slate-800">Skill Mastery</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center py-4">
                <UnifiedProgressChart />
              </CardContent>
            </Card>

            {/* Gamified Leaderboard */}
            <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboardData.map((user) => (
                  <div 
                    key={user.rank} 
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                      user.isCurrentUser 
                        ? 'bg-olive-50 border border-olive-200' 
                        : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {user.rank === 1 && <Crown className="w-4 h-4 text-yellow-500" />}
                      {user.rank === 2 && <Medal className="w-4 h-4 text-gray-400" />}
                      {user.rank === 3 && <Medal className="w-4 h-4 text-amber-600" />}
                      <span className="text-sm font-medium text-slate-700">#{user.rank}</span>
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-slate-800">{user.name}</div>
                      <div className="text-xs text-slate-600">{user.xp} XP</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Center Content - Main Dashboard */}
          <div className="col-span-12 lg:col-span-6 space-y-8">

            {/* Advanced Career Tools */}
            <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50/50 to-violet-50/50">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-violet-600 rounded-xl flex items-center justify-center">
                    <Rocket className="w-4 h-4 text-white" />
                  </div>
                  Advanced Career Tools
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <Card 
                    className="bg-gradient-to-br from-blue-50/50 to-blue-100/50 border border-blue-200/50 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                    onClick={() => onNavigate('internship-portal')}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Briefcase className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                            Internship Portal
                          </h3>
                          <p className="text-xs text-slate-600">
                            500+ opportunities with AI matching
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card 
                    className="bg-gradient-to-br from-violet-50/50 to-violet-100/50 border border-violet-200/50 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                    onClick={() => onNavigate('interview-scheduler')}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-violet-600 transition-colors">
                            Interview Scheduler
                          </h3>
                          <p className="text-xs text-slate-600">
                            AI mock interviews & feedback
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 transition-colors" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card 
                    className="bg-gradient-to-br from-emerald-50/50 to-emerald-100/50 border border-emerald-200/50 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                    onClick={() => onNavigate('career-analysis')}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-emerald-600 transition-colors">
                            Career Analysis
                          </h3>
                          <p className="text-xs text-slate-600">
                            Performance tracking & predictions
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card 
                    className="bg-gradient-to-br from-orange-50/50 to-orange-100/50 border border-orange-200/50 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                    onClick={() => onNavigate('skills-management')}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-orange-600 transition-colors">
                            Skills Management
                          </h3>
                          <p className="text-xs text-slate-600">
                            Practice & track skill progress
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-colors" />
                      </div>
                    </CardContent>
                  </Card>

                </div>
              </CardContent>
            </Card>

            {/* Progress Tower */}
            <div className="relative">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">Career Advancement Tower</h2>
                <p className="text-slate-600">You're climbing the career ladder — keep going up!</p>
              </div>

              <div className="space-y-4">
                
                {/* Floor 6 - Career Ready */}
                <Card 
                  className="bg-gradient-to-br from-emerald-50/80 to-emerald-100/60 backdrop-blur-xl border border-emerald-200/60 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Career Ready</h3>
                          <Progress value={25} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl">
                        Start
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Floor 5 - Interview Prep */}
                <Card 
                  className="bg-gradient-to-br from-violet-50/80 to-violet-100/60 backdrop-blur-xl border border-violet-200/60 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                          <MessageSquare className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Interview Prep</h3>
                          <Progress value={60} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Button size="sm" className="bg-violet-500 hover:bg-violet-600 text-white rounded-xl">
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Floor 4 - Soft Skills */}
                <Card 
                  className="bg-gradient-to-br from-pink-50/80 to-pink-100/60 backdrop-blur-xl border border-pink-200/60 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Soft Skills</h3>
                          <Progress value={80} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl">
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Floor 3 - Communication */}
                <Card 
                  className="bg-gradient-to-br from-olive-50/80 to-olive-100/60 backdrop-blur-xl border border-olive-200/60 rounded-2xl shadow-lg ring-2 ring-olive-300/50 cursor-pointer"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-olive-500 to-olive-600 rounded-xl flex items-center justify-center relative">
                          <Mic className="w-6 h-6 text-white" />
                          <CheckCircle className="w-4 h-4 text-green-400 absolute -top-1 -right-1" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Communication</h3>
                          <Progress value={100} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">+50 XP</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Floor 2 - Coding */}
                <Card 
                  className="bg-gradient-to-br from-blue-50/80 to-blue-100/60 backdrop-blur-xl border border-blue-200/60 rounded-2xl shadow-lg ring-2 ring-blue-300/50 cursor-pointer"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center relative">
                          <Code className="w-6 h-6 text-white" />
                          <CheckCircle className="w-4 h-4 text-green-400 absolute -top-1 -right-1" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Coding</h3>
                          <Progress value={100} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">+75 XP</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Floor 1 - Aptitude */}
                <Card 
                  className="bg-gradient-to-br from-amber-50/80 to-amber-100/60 backdrop-blur-xl border border-amber-200/60 rounded-2xl shadow-lg ring-2 ring-amber-300/50 cursor-pointer"
                  onClick={() => onNavigate('training-modules')}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center relative">
                          <Brain className="w-6 h-6 text-white" />
                          <CheckCircle className="w-4 h-4 text-green-400 absolute -top-1 -right-1" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Aptitude</h3>
                          <Progress value={100} className="h-1.5 w-32 mt-2" />
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">+100 XP</Badge>
                    </div>
                  </CardContent>
                </Card>

              </div>
            </div>

          </div>

          {/* Right Sidebar - Mentor Panel */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            
            <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-olive-600" />
                    Find Mentors
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowMentorPanel(!showMentorPanel)}
                  >
                    {showMentorPanel ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </div>
              </CardHeader>
              
              {showMentorPanel && (
                <CardContent className="pt-0 space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Search mentors..."
                      value={mentorSearchQuery}
                      onChange={(e) => setMentorSearchQuery(e.target.value)}
                      className="pl-10 rounded-xl"
                    />
                  </div>
                  
                  <Select value={selectedMentorCategory} onValueChange={setSelectedMentorCategory}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="placement">🎓 Placement Dept</SelectItem>
                      <SelectItem value="professional">💼 Professionals</SelectItem>
                      <SelectItem value="student">🧒 Student Seniors</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              )}
            </Card>

            {/* Mentor Cards */}
            {showMentorPanel && (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {filteredMentors.map((mentor) => (
                  <Card 
                    key={mentor.id} 
                    className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl hover:shadow-xl hover:border-olive-200 transition-all duration-200"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={mentor.avatar} />
                            <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                            mentor.isOnline ? 'bg-green-400' : 'bg-slate-300'
                          }`}></div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-slate-800 text-sm">{mentor.name}</h4>
                          <p className="text-xs text-slate-600 truncate">{mentor.designation}</p>
                          <div className="flex items-center gap-1 my-2">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs text-slate-600">{mentor.rating}</span>
                          </div>
                          
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="flex-1 text-xs h-7 rounded-lg">
                              <Send className="w-3 h-3 mr-1" />
                              Message
                            </Button>
                            <Button size="sm" className="flex-1 text-xs h-7 rounded-lg bg-olive-500 hover:bg-olive-600 text-white">
                              <Video className="w-3 h-3 mr-1" />
                              Book
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}