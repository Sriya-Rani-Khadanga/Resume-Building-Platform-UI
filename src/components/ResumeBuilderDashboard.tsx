import React from 'react';
import { 
  FileText, Layout, Download, Eye, Sparkles, Target, 
  Clock, TrendingUp, ChevronRight, LogOut, User, 
  Zap, BookOpen, Github, Linkedin, Upload, MessageSquare,
  CheckCircle, AlertTriangle, Star, BarChart3, Mic, 
  FolderOpen, Settings, Award, Send, FileBarChart
} from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ResumeBuilderDashboardProps {
  onNavigate: (section: string) => void;
  onLogout: () => void;
  user?: any;
  accessToken?: string;
}

export function ResumeBuilderDashboard({ onNavigate, onLogout, user }: ResumeBuilderDashboardProps) {
  const resumeCompletion = 87; // This would come from actual data
  const atsScore = 92;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-cream-50 to-peach-25 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-slate-800 mb-2 font-semibold">Resume Builder</h1>
            <p className="text-slate-600">Create, optimize, and export professional resumes with AI</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="h-11 px-4 rounded-2xl border-slate-200/40 bg-white/60 backdrop-blur-md hover:bg-white/80 flex items-center gap-2 transition-all duration-200"
            >
              <User className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline text-slate-700 text-sm font-medium">Profile</span>
            </Button>
            <Button
              variant="outline"
              onClick={onLogout}
              className="h-11 px-4 rounded-2xl border-slate-200/40 bg-white/60 backdrop-blur-md hover:bg-white/80 flex items-center gap-2 transition-all duration-200"
            >
              <LogOut className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline text-slate-700 text-sm font-medium">Logout</span>
            </Button>
          </div>
        </div>

        {/* Profile Summary Card */}
        <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
          <CardContent className="p-8">
            <div className="flex items-center gap-8">
              <Avatar className="w-24 h-24 ring-4 ring-olive-200 ring-offset-4 ring-offset-white/50">
                <AvatarImage src="/api/placeholder/96/96" alt="Profile" />
                <AvatarFallback className="bg-gradient-to-br from-olive-100 to-olive-200 text-olive-700 text-2xl font-semibold">
                  {user?.user_metadata?.name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h2 className="text-2xl text-slate-800 mb-1 font-semibold">
                    {user?.user_metadata?.name || 'Welcome Back'}
                  </h2>
                  <p className="text-slate-600">Software Developer • San Francisco, CA</p>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-700 font-medium">Resume Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="text-sm text-slate-700 font-medium">ATS Score: {atsScore}/100</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-olive-600" />
                    <span className="text-sm text-slate-700 font-medium">Premium</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 font-medium">Profile Completion</span>
                    <span className="text-sm text-slate-800 font-semibold">{resumeCompletion}%</span>
                  </div>
                  <div className="relative">
                    <Progress 
                      value={resumeCompletion} 
                      className="h-2 bg-slate-100/60 rounded-full overflow-hidden" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-olive-400/20 to-olive-500/20 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <div className="text-center space-y-3">
                <div className="text-4xl text-olive-600 font-bold">{resumeCompletion}%</div>
                <div className="text-sm text-slate-500 font-medium">Complete</div>
                <Badge className="bg-gradient-to-r from-olive-100 to-olive-200 text-olive-700 border-0 px-3 py-1 font-medium">
                  Premium Plan
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Dashboard - Premium Features Grid */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl text-slate-800 mb-6 font-semibold">Resume Builder Dashboard</h3>
            
            {/* Clean 2x2 Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              
              {/* Build Resume - Main Feature (Visually Dominant) */}
              <Button
                onClick={() => onNavigate('resume-builder')}
                className="h-32 bg-gradient-to-br from-white/80 to-white/60 hover:from-white/90 hover:to-white/80 backdrop-blur-xl shadow-2xl border border-white/70 rounded-3xl text-slate-800 flex flex-col items-center justify-center gap-4 group transition-all duration-300 transform hover:scale-[1.02] hover:shadow-3xl"
                variant="outline"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-olive-500 to-olive-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-semibold text-lg">Build Resume</div>
                  <div className="text-sm text-slate-600">Core editor with templates & AI</div>
                </div>
              </Button>
              
              {/* Resume Insights */}
              <Button
                onClick={() => onNavigate('ai-resume-analysis')}
                className="h-32 bg-gradient-to-br from-white/75 to-white/55 hover:from-white/85 hover:to-white/70 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl text-slate-800 flex flex-col items-center justify-center gap-4 group transition-all duration-300 transform hover:scale-[1.02]"
                variant="outline"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FileBarChart className="w-5 h-5 text-white" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-semibold">Resume Insights</div>
                  <div className="text-xs text-slate-600">ATS score & optimization</div>
                </div>
              </Button>
              
              {/* Smart Uploads */}
              <Button
                onClick={() => onNavigate('smart-uploads')}
                className="h-32 bg-gradient-to-br from-white/75 to-white/55 hover:from-white/85 hover:to-white/70 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl text-slate-800 flex flex-col items-center justify-center gap-4 group transition-all duration-300 transform hover:scale-[1.02]"
                variant="outline"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-semibold">Smart Uploads</div>
                  <div className="text-xs text-slate-600">AI enhances your documents</div>
                </div>
              </Button>
              
              {/* Saved Resumes */}
              <Button
                onClick={() => onNavigate('saved-resumes')}
                className="h-32 bg-gradient-to-br from-white/75 to-white/55 hover:from-white/85 hover:to-white/70 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl text-slate-800 flex flex-col items-center justify-center gap-4 group transition-all duration-300 transform hover:scale-[1.02]"
                variant="outline"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FolderOpen className="w-5 h-5 text-white" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-semibold">Saved Resumes</div>
                  <div className="text-xs text-slate-600">Version history & access</div>
                </div>
              </Button>
            </div>
          </div>

          {/* Premium Analytics & Insights Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* AI Insights Panel */}
            <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
              <CardHeader className="pb-4 bg-gradient-to-r from-olive-50/50 to-olive-100/30">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-olive-500 to-olive-600 rounded-xl flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold">AI Resume Insights</span>
                </CardTitle>
                <CardDescription className="text-slate-600">Real-time optimization recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* ATS Score Card */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-olive-50 to-olive-100 rounded-2xl border border-olive-200/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-olive-500 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">ATS Compatibility</div>
                      <div className="text-sm text-slate-600">Excellent Match</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-olive-600">{atsScore}/100</div>
                </div>
                
                {/* Suggestions */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-orange-50/80 rounded-xl border border-orange-200/50">
                    <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-orange-800">Add Industry Keywords</div>
                      <div className="text-xs text-orange-600">Include "React", "TypeScript" for better visibility</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-blue-50/80 rounded-xl border border-blue-200/50">
                    <Zap className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-blue-800">Quantify Impact</div>
                      <div className="text-xs text-blue-600">Add metrics: "Increased performance by 40%"</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-emerald-50/80 rounded-xl border border-emerald-200/50">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-emerald-800">Perfect Structure</div>
                      <div className="text-xs text-emerald-600">Clean formatting and strong action verbs</div>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-olive-500 to-olive-600 hover:from-olive-600 hover:to-olive-700 text-white rounded-2xl h-11 font-medium"
                  onClick={() => onNavigate('ai-resume-analysis')}
                >
                  View Detailed Analysis
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Live Preview & Export Panel */}
            <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
              <CardHeader className="pb-4 bg-gradient-to-r from-slate-50/50 to-slate-100/30">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold">Live Preview</span>
                </CardTitle>
                <CardDescription className="text-slate-600">Real-time resume visualization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Mini Preview */}
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border-2 border-slate-200/50 p-5 shadow-inner">
                  <div className="space-y-3">
                    <div className="text-center border-b border-slate-200 pb-3">
                      <h3 className="font-bold text-slate-800">{user?.user_metadata?.name || 'John Doe'}</h3>
                      <p className="text-sm text-slate-600">Software Developer</p>
                      <p className="text-xs text-slate-500">john.doe@email.com • (555) 123-4567</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-slate-800 text-sm mb-2">Experience</h4>
                      <div className="space-y-2">
                        <div>
                          <div className="text-sm font-medium text-slate-700">Senior Developer</div>
                          <div className="text-xs text-slate-500">TechCorp Inc • 2021-Present</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-700">Full Stack Developer</div>
                          <div className="text-xs text-slate-500">StartupXYZ • 2019-2021</div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-slate-800 text-sm mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-1 bg-olive-100 text-olive-700 rounded-lg text-xs font-medium">React</span>
                        <span className="px-2 py-1 bg-olive-100 text-olive-700 rounded-lg text-xs font-medium">Node.js</span>
                        <span className="px-2 py-1 bg-olive-100 text-olive-700 rounded-lg text-xs font-medium">Python</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="h-11 text-sm bg-white/60 border-slate-200/50 rounded-2xl font-medium"
                    onClick={() => onNavigate('live-preview')}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Full Preview
                  </Button>
                  <Button 
                    onClick={() => onNavigate('download-export')}
                    className="h-11 text-sm bg-gradient-to-r from-olive-500 to-olive-600 hover:from-olive-600 hover:to-olive-700 text-white rounded-2xl font-medium"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer - Quick Actions & Portfolio Links */}
        <Card className="bg-white/60 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Professional Tools</div>
                  <div className="text-sm text-slate-600">Connect and enhance your profile</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-10 w-10 p-0 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-10 w-10 p-0 text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all duration-200"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-10 w-10 p-0 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all duration-200"
                  title="Upload Achievements"
                >
                  <Award className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-10 w-10 p-0 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-200"
                  title="Send Feedback"
                >
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}