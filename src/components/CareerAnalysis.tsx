import React, { useState } from 'react';
import { 
  ArrowLeft, TrendingUp, Target, Award, Brain, BookOpen, 
  BarChart3, PieChart, Activity, Zap, Star, ArrowUp,
  CheckCircle, Clock, AlertTriangle, Lightbulb, Users,
  Calendar, MapPin, DollarSign, Briefcase
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
         BarChart, Bar, PieChart as RechartsPieChart, Cell, RadarChart, PolarGrid, 
         PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface CareerAnalysisProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function CareerAnalysis({ onBack }: CareerAnalysisProps) {
  const [selectedMetric, setSelectedMetric] = useState('skills');

  const skillProgressData = [
    { month: 'Jun', skills: 65, experience: 45, network: 30 },
    { month: 'Jul', skills: 72, experience: 52, network: 38 },
    { month: 'Aug', skills: 78, experience: 58, network: 45 },
    { month: 'Sep', skills: 85, experience: 65, network: 52 },
    { month: 'Oct', skills: 90, experience: 72, network: 60 },
    { month: 'Nov', skills: 95, experience: 78, network: 68 },
  ];

  const skillsData = [
    { skill: 'React', current: 85, target: 95, demand: 92 },
    { skill: 'JavaScript', current: 90, target: 95, demand: 88 },
    { skill: 'Python', current: 70, target: 85, demand: 85 },
    { skill: 'Node.js', current: 75, target: 90, demand: 82 },
    { skill: 'SQL', current: 60, target: 80, demand: 78 },
    { skill: 'AWS', current: 45, target: 75, demand: 89 }
  ];

  const careerPathData = [
    { stage: 'Current', level: 'Junior', salary: 65000, satisfaction: 75 },
    { stage: '1 Year', level: 'Mid-Level', salary: 85000, satisfaction: 85 },
    { stage: '3 Years', level: 'Senior', salary: 120000, satisfaction: 90 },
    { stage: '5 Years', level: 'Lead', salary: 150000, satisfaction: 95 }
  ];

  const industryTrends = [
    { category: 'AI/ML', growth: 45, demand: 95, color: '#8B5CF6' },
    { category: 'Cloud', growth: 38, demand: 88, color: '#06B6D4' },
    { category: 'Cybersecurity', growth: 32, demand: 85, color: '#EF4444' },
    { category: 'DevOps', growth: 28, demand: 82, color: '#10B981' },
    { category: 'Mobile', growth: 25, demand: 78, color: '#F59E0B' }
  ];

  const radarData = [
    { subject: 'Technical Skills', A: 85, fullMark: 100 },
    { subject: 'Communication', A: 75, fullMark: 100 },
    { subject: 'Leadership', A: 60, fullMark: 100 },
    { subject: 'Problem Solving', A: 90, fullMark: 100 },
    { subject: 'Teamwork', A: 80, fullMark: 100 },
    { subject: 'Innovation', A: 70, fullMark: 100 }
  ];

  const achievements = [
    {
      title: 'React Mastery',
      description: 'Achieved 85% proficiency in React development',
      date: 'Nov 2024',
      type: 'skill',
      icon: '⚛️'
    },
    {
      title: 'First Mock Interview',
      description: 'Completed initial technical interview simulation',
      date: 'Oct 2024',
      type: 'milestone',
      icon: '🎯'
    },
    {
      title: 'Networking Ninja',
      description: 'Connected with 10+ industry professionals',
      date: 'Oct 2024',
      type: 'network',
      icon: '🤝'
    },
    {
      title: 'Code Contributor',
      description: 'Made first open source contribution',
      date: 'Sep 2024',
      type: 'project',
      icon: '🚀'
    }
  ];

  const recommendations = [
    {
      id: 1,
      title: 'Master Cloud Technologies',
      description: 'Focus on AWS certifications to increase market value by 35%',
      priority: 'high',
      impact: 'High Impact',
      timeframe: '3-6 months',
      type: 'skill'
    },
    {
      id: 2,
      title: 'Build Leadership Skills',
      description: 'Take on team lead roles in projects to prepare for senior positions',
      priority: 'medium',
      impact: 'Medium Impact',
      timeframe: '6-12 months',
      type: 'experience'
    },
    {
      id: 3,
      title: 'Expand Professional Network',
      description: 'Attend tech meetups and conferences to build industry connections',
      priority: 'medium',
      impact: 'Long-term Impact',
      timeframe: 'Ongoing',
      type: 'network'
    },
    {
      id: 4,
      title: 'Complete System Design Course',
      description: 'Essential for senior developer roles and technical interviews',
      priority: 'high',
      impact: 'High Impact',
      timeframe: '2-3 months',
      type: 'skill'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-50 to-peach-50">
      <div className="p-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="outline"
              size="sm"
              className="bg-white/80 backdrop-blur-sm border-white/60 hover:bg-white/90"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <Card className="mb-8 bg-gradient-to-r from-emerald-50/50 to-blue-50/50 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                    Career Analysis
                  </h1>
                </div>
                <p className="text-slate-600 text-lg mb-6">
                  Get deep insights into your career progression, skill development, and growth opportunities with AI-powered analysis.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium text-slate-700">Performance Tracking</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Target className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-slate-700">Goal Setting</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Lightbulb className="w-4 h-4 text-violet-600" />
                    <span className="font-medium text-slate-700">AI Insights</span>
                  </div>
                </div>
              </div>
              <div className="text-6xl">📈</div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Career Score', 
              value: '87', 
              change: '+12%', 
              icon: Award, 
              color: 'emerald',
              trend: 'up'
            },
            { 
              title: 'Skills Progress', 
              value: '94%', 
              change: '+8%', 
              icon: Brain, 
              color: 'blue',
              trend: 'up'
            },
            { 
              title: 'Market Value', 
              value: '$89K', 
              change: '+15%', 
              icon: DollarSign, 
              color: 'violet',
              trend: 'up'
            },
            { 
              title: 'Goal Progress', 
              value: '76%', 
              change: '+5%', 
              icon: Target, 
              color: 'orange',
              trend: 'up'
            }
          ].map((metric, index) => (
            <Card key={index} className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl hover:shadow-2xl transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    metric.color === 'emerald' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                    metric.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                    metric.color === 'violet' ? 'bg-gradient-to-br from-violet-500 to-violet-600' :
                    'bg-gradient-to-br from-orange-500 to-orange-600'
                  }`}>
                    <metric.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
                    metric.trend === 'up' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}>
                    <ArrowUp className={`w-3 h-3 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                    <span className="text-sm font-medium">{metric.change}</span>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-800 mb-1">{metric.value}</div>
                  <div className="text-sm text-slate-600">{metric.title}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Skills Progress Chart */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                Career Progress Over Time
              </CardTitle>
              <CardDescription>Track your growth across key areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={skillProgressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                      }} 
                    />
                    <Line type="monotone" dataKey="skills" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
                    <Line type="monotone" dataKey="experience" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} />
                    <Line type="monotone" dataKey="network" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Skills</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-violet-500 rounded-full"></div>
                  <span className="text-sm text-slate-600">Network</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Assessment */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                Skills Assessment
              </CardTitle>
              <CardDescription>Your competency levels vs market demand</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {skillsData.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-800">{skill.skill}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-600">Current: {skill.current}%</span>
                        <span className="text-sm text-blue-600">Target: {skill.target}%</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <Progress value={skill.current} className="h-2" />
                          <div className="text-xs text-slate-500 mt-1">Your Level</div>
                        </div>
                        <div className="flex-1">
                          <Progress value={skill.demand} className="h-2" />
                          <div className="text-xs text-slate-500 mt-1">Market Demand</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Career Path Projection */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                Career Path Projection
              </CardTitle>
              <CardDescription>Projected growth based on current trajectory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={careerPathData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="stage" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px'
                      }} 
                    />
                    <Bar dataKey="salary" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Competency Radar */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <PieChart className="w-4 h-4 text-white" />
                </div>
                Competency Radar
              </CardTitle>
              <CardDescription>Your strengths across different areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={0} domain={[0, 100]} tick={false} />
                    <Radar name="Skills" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Recent Achievements */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                Recent Achievements
              </CardTitle>
              <CardDescription>Your latest milestones and accomplishments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-slate-50/50 to-white/50 rounded-2xl border border-slate-200/50">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800 mb-1">{achievement.title}</h4>
                      <p className="text-sm text-slate-600 mb-2">{achievement.description}</p>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                          {achievement.type}
                        </Badge>
                        <span className="text-xs text-slate-500">{achievement.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-white" />
                </div>
                AI Recommendations
              </CardTitle>
              <CardDescription>Personalized suggestions for career growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-4 bg-gradient-to-r from-slate-50/50 to-white/50 rounded-2xl border border-slate-200/50">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        rec.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800 mb-1">{rec.title}</h4>
                        <p className="text-sm text-slate-600 mb-3">{rec.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <Badge 
                            className={`${
                              rec.priority === 'high' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'
                            }`}
                          >
                            {rec.impact}
                          </Badge>
                          <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                            {rec.timeframe}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl">
                      Start Working on This
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}