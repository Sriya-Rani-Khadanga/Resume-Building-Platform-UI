import React from 'react';
import { CheckCircle2, AlertCircle, TrendingUp, Target, Sparkles, Brain, Zap, Award, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface AISuggestionsNewProps {
  onBack: () => void;
}

export function AISuggestionsNew({ onBack }: AISuggestionsNewProps) {
  const resumeScore = 85;
  
  const suggestions = [
    {
      type: 'strength',
      icon: CheckCircle2,
      title: 'Strong Technical Skills',
      description: 'Your technical skills section is comprehensive and well-organized.',
      action: 'Keep building on these skills',
      color: 'emerald'
    },
    {
      type: 'strength',
      icon: CheckCircle2,
      title: 'Quantified Achievements',
      description: 'Great job including specific metrics and numbers in your experience.',
      action: 'Add more quantified results',
      color: 'emerald'
    },
    {
      type: 'improvement',
      icon: AlertCircle,
      title: 'Add Industry Keywords',
      description: 'Include more industry-specific keywords to improve ATS compatibility.',
      action: 'Enhance with keywords',
      color: 'orange'
    },
    {
      type: 'improvement',
      icon: AlertCircle,
      title: 'Professional Summary',
      description: 'Your summary could be more compelling and specific to your target role.',
      action: 'Improve summary',
      color: 'orange'
    }
  ];

  const insights = [
    {
      icon: Target,
      title: 'ATS Compatibility',
      score: 92,
      description: 'Your resume is highly optimized for applicant tracking systems.',
      color: 'emerald'
    },
    {
      icon: TrendingUp,
      title: 'Market Relevance',
      score: 78,
      description: 'Skills and experience align well with current market demands.',
      color: 'blue'
    },
    {
      icon: Award,
      title: 'Competitiveness',
      score: 85,
      description: 'Strong positioning compared to similar profiles in your field.',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="h-12 w-12 rounded-2xl border-slate-200 p-0 flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div>
              <h1 className="text-4xl text-slate-800">AI Resume Analysis</h1>
              <p className="text-lg text-slate-600">Get personalized insights to improve your resume</p>
            </div>
          </div>
        </div>

        {/* Resume Score Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl text-slate-800 mb-2">Resume Score</h2>
              <p className="text-slate-600">Based on AI analysis of 1M+ successful resumes</p>
            </div>
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    stroke="#10b981" 
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - resumeScore / 100)}`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl text-emerald-600">{resumeScore}</span>
                </div>
              </div>
              <div className="text-sm text-slate-500">Great Score!</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight) => {
              const Icon = insight.icon;
              return (
                <div key={insight.title} className="bg-slate-50 rounded-2xl p-6">
                  <div className={`w-12 h-12 bg-${insight.color}-100 rounded-2xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 text-${insight.color}-600`} />
                  </div>
                  <h3 className="text-lg text-slate-800 mb-2">{insight.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Progress value={insight.score} className="flex-1 h-2" />
                    <span className="text-sm text-slate-600">{insight.score}%</span>
                  </div>
                  <p className="text-sm text-slate-600">{insight.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-slate-800">AI Suggestions</h2>
              <p className="text-slate-600">Personalized recommendations to boost your resume</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {suggestions.map((suggestion, index) => {
              const Icon = suggestion.icon;
              const isStrength = suggestion.type === 'strength';
              
              return (
                <div key={index} className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isStrength ? 'bg-emerald-100' : 'bg-orange-100'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isStrength ? 'text-emerald-600' : 'text-orange-600'
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg text-slate-800 mb-2">{suggestion.title}</h3>
                    <p className="text-slate-600 mb-4">{suggestion.description}</p>
                    <Button 
                      size="sm" 
                      className={`rounded-xl ${
                        isStrength 
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                          : 'bg-orange-600 hover:bg-orange-700 text-white'
                      }`}
                    >
                      {suggestion.action}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Button className="h-auto p-6 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-2xl flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Brain className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">AI Rewrite</div>
              <div className="text-sm opacity-90">Improve your content with AI</div>
            </div>
          </Button>

          <Button className="h-auto p-6 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-2xl flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Zap className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">Keyword Optimizer</div>
              <div className="text-sm opacity-90">Boost ATS compatibility</div>
            </div>
          </Button>

          <Button className="h-auto p-6 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-2xl flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Target className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">Role Matcher</div>
              <div className="text-sm opacity-90">Tailor for specific jobs</div>
            </div>
          </Button>
        </div>

        {/* Improvement Roadmap */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
          <h2 className="text-2xl text-slate-800 mb-6">Improvement Roadmap</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm">1</div>
              <div className="flex-1">
                <h3 className="text-slate-800">Add 3-5 industry keywords to your experience section</h3>
                <p className="text-sm text-slate-600">Expected score increase: +5 points</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl border border-orange-200">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm">2</div>
              <div className="flex-1">
                <h3 className="text-slate-800">Rewrite professional summary with target role focus</h3>
                <p className="text-sm text-slate-600">Expected score increase: +7 points</p>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-orange-300"></div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center text-white text-sm">3</div>
              <div className="flex-1">
                <h3 className="text-slate-800">Add one more quantified achievement</h3>
                <p className="text-sm text-slate-600">Expected score increase: +3 points</p>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}