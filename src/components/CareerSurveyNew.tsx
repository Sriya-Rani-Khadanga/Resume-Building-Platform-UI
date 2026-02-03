import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Target, Heart, Zap, Users, Brain, Award, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface CareerSurveyNewProps {
  onBack: () => void;
  user: any;
  accessToken: string;
}

export function CareerSurveyNew({ onBack, user, accessToken }: CareerSurveyNewProps) {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [responses, setResponses] = useState<{[key: number]: any}>({});
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [savedAnalysis, setSavedAnalysis] = useState(null);
  const totalQuestions = 8;

  const questions = [
    {
      id: 1,
      title: "What are your core strengths?",
      subtitle: "Select all that apply to you",
      type: "multiple",
      icon: Zap,
      options: [
        { id: 'leadership', label: 'Leadership & Management', icon: Users },
        { id: 'technical', label: 'Technical Problem Solving', icon: Brain },
        { id: 'creative', label: 'Creative & Design Thinking', icon: Heart },
        { id: 'analytical', label: 'Data Analysis & Research', icon: Target },
        { id: 'communication', label: 'Communication & Presentation', icon: Users },
        { id: 'entrepreneurial', label: 'Entrepreneurial Mindset', icon: Award }
      ]
    },
    {
      id: 2,
      title: "What motivates you most at work?",
      subtitle: "Choose your top motivation",
      type: "single",
      icon: Heart,
      options: [
        { id: 'impact', label: 'Making a positive impact on society' },
        { id: 'growth', label: 'Personal and professional growth' },
        { id: 'creativity', label: 'Creative expression and innovation' },
        { id: 'stability', label: 'Job security and stability' },
        { id: 'challenge', label: 'Intellectual challenges and problem-solving' },
        { id: 'money', label: 'Financial success and compensation' }
      ]
    },
    {
      id: 3,
      title: "What's your ideal work environment?",
      subtitle: "Select your preferred setting",
      type: "single",
      icon: Target,
      options: [
        { id: 'startup', label: 'Fast-paced startup environment' },
        { id: 'corporate', label: 'Structured corporate setting' },
        { id: 'remote', label: 'Remote/flexible work arrangement' },
        { id: 'nonprofit', label: 'Mission-driven nonprofit organization' },
        { id: 'freelance', label: 'Independent/freelance work' },
        { id: 'academic', label: 'Academic or research institution' }
      ]
    },
    {
      id: 4,
      title: "How do you prefer to work with others?",
      subtitle: "Choose your collaboration style",
      type: "single",
      icon: Users,
      options: [
        { id: 'team_leader', label: 'Lead teams and guide others' },
        { id: 'collaborative', label: 'Work closely in small teams' },
        { id: 'independent', label: 'Work independently with minimal oversight' },
        { id: 'mentoring', label: 'Mentor and teach others' },
        { id: 'support', label: 'Support others and follow guidance' }
      ]
    },
    {
      id: 5,
      title: "What type of tasks energize you?",
      subtitle: "Select your preferred activities",
      type: "multiple",
      icon: Zap,
      options: [
        { id: 'problem_solving', label: 'Solving complex problems' },
        { id: 'creating', label: 'Creating and building new things' },
        { id: 'analyzing', label: 'Analyzing data and patterns' },
        { id: 'communicating', label: 'Presenting and communicating ideas' },
        { id: 'organizing', label: 'Organizing and planning projects' },
        { id: 'helping', label: 'Helping and supporting others' }
      ]
    },
    {
      id: 6,
      title: "What industries interest you?",
      subtitle: "Select up to 3 industries",
      type: "multiple",
      icon: Target,
      options: [
        { id: 'technology', label: 'Technology & Software' },
        { id: 'healthcare', label: 'Healthcare & Medicine' },
        { id: 'finance', label: 'Finance & Banking' },
        { id: 'education', label: 'Education & Training' },
        { id: 'marketing', label: 'Marketing & Advertising' },
        { id: 'nonprofit', label: 'Non-profit & Social Impact' },
        { id: 'consulting', label: 'Consulting & Strategy' },
        { id: 'media', label: 'Media & Entertainment' }
      ]
    },
    {
      id: 7,
      title: "What's your experience level?",
      subtitle: "Choose your current stage",
      type: "single",
      icon: Award,
      options: [
        { id: 'student', label: 'Student (currently studying)' },
        { id: 'entry', label: 'Entry-level (0-2 years experience)' },
        { id: 'mid', label: 'Mid-level (3-5 years experience)' },
        { id: 'senior', label: 'Senior-level (5+ years experience)' },
        { id: 'career_change', label: 'Career changer (transitioning fields)' }
      ]
    },
    {
      id: 8,
      title: "Describe your career goals",
      subtitle: "Tell us about your aspirations in your own words",
      type: "text",
      icon: Target,
      placeholder: "I want to become a... because I am passionate about... In 5 years, I see myself..."
    }
  ];

  const handleOptionSelect = (questionId: number, optionId: string, isMultiple: boolean = false) => {
    setResponses(prev => {
      if (isMultiple) {
        const currentSelections = prev[questionId] || [];
        const isSelected = currentSelections.includes(optionId);
        if (isSelected) {
          return {
            ...prev,
            [questionId]: currentSelections.filter((id: string) => id !== optionId)
          };
        } else {
          return {
            ...prev,
            [questionId]: [...currentSelections, optionId]
          };
        }
      } else {
        return {
          ...prev,
          [questionId]: optionId
        };
      }
    });
  };

  const handleTextResponse = (questionId: number, text: string) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: text
    }));
  };

  const generateAnalysis = () => {
    const strengthsResponse = responses[1] || [];
    const motivationResponse = responses[2];
    const environmentResponse = responses[3];
    const workStyleResponse = responses[4];
    const tasksResponse = responses[5] || [];
    const industriesResponse = responses[6] || [];
    const experienceResponse = responses[7];
    const goalsResponse = responses[8] || '';

    // AI-powered analysis based on responses
    let careerMatches = [];
    let personalityProfile = {};
    let recommendations = [];

    // Analyze strengths and tasks to determine career paths
    if (strengthsResponse.includes('technical') && tasksResponse.includes('problem_solving')) {
      if (industriesResponse.includes('technology')) {
        careerMatches.push({
          title: 'Software Engineer',
          match: 95,
          description: 'Perfect fit for your technical problem-solving skills',
          growthPath: 'Senior Developer → Tech Lead → Engineering Manager'
        });
      }
      if (industriesResponse.includes('finance')) {
        careerMatches.push({
          title: 'Quantitative Analyst',
          match: 88,
          description: 'Combine technical skills with financial analysis',
          growthPath: 'Junior Quant → Senior Analyst → Portfolio Manager'
        });
      }
    }

    if (strengthsResponse.includes('creative') && tasksResponse.includes('creating')) {
      if (industriesResponse.includes('technology')) {
        careerMatches.push({
          title: 'UX/UI Designer',
          match: 92,
          description: 'Use creativity to solve user experience challenges',
          growthPath: 'Junior Designer → Senior Designer → Design Lead'
        });
      }
      if (industriesResponse.includes('marketing')) {
        careerMatches.push({
          title: 'Creative Director',
          match: 89,
          description: 'Lead creative campaigns and brand strategies',
          growthPath: 'Designer → Art Director → Creative Director'
        });
      }
    }

    if (strengthsResponse.includes('leadership') && workStyleResponse === 'team_leader') {
      careerMatches.push({
        title: 'Product Manager',
        match: 90,
        description: 'Lead cross-functional teams to build products',
        growthPath: 'Associate PM → Product Manager → VP of Product'
      });
    }

    if (strengthsResponse.includes('analytical') && tasksResponse.includes('analyzing')) {
      if (industriesResponse.includes('technology')) {
        careerMatches.push({
          title: 'Data Scientist',
          match: 94,
          description: 'Turn data into actionable insights',
          growthPath: 'Data Analyst → Data Scientist → Head of Data'
        });
      }
      if (industriesResponse.includes('consulting')) {
        careerMatches.push({
          title: 'Management Consultant',
          match: 86,
          description: 'Analyze business problems and provide solutions',
          growthPath: 'Analyst → Consultant → Principal'
        });
      }
    }

    // Fallback careers if no specific matches
    if (careerMatches.length === 0) {
      careerMatches = [
        {
          title: 'Business Analyst',
          match: 75,
          description: 'Bridge technical and business requirements',
          growthPath: 'Junior Analyst → Senior Analyst → Manager'
        },
        {
          title: 'Project Coordinator',
          match: 70,
          description: 'Organize and manage project deliverables',
          growthPath: 'Coordinator → Project Manager → Program Manager'
        }
      ];
    }

    // Generate personality profile
    const profileTraits = [];
    if (strengthsResponse.includes('leadership')) profileTraits.push('Natural Leader');
    if (strengthsResponse.includes('creative')) profileTraits.push('Creative Thinker');
    if (strengthsResponse.includes('analytical')) profileTraits.push('Data-Driven');
    if (strengthsResponse.includes('technical')) profileTraits.push('Problem Solver');
    if (motivationResponse === 'impact') profileTraits.push('Mission-Driven');
    if (environmentResponse === 'startup') profileTraits.push('Innovation-Focused');

    personalityProfile = {
      traits: profileTraits,
      workStyle: workStyleResponse === 'team_leader' ? 'Collaborative Leader' : 
                 workStyleResponse === 'independent' ? 'Independent Contributor' : 'Team Player',
      motivation: motivationResponse === 'impact' ? 'Making a difference' :
                  motivationResponse === 'growth' ? 'Continuous learning' :
                  motivationResponse === 'creativity' ? 'Creative expression' : 'Professional achievement'
    };

    // Generate recommendations
    recommendations = [
      'Focus on building technical skills through online courses and certifications',
      'Seek mentorship opportunities in your area of interest',
      'Build a portfolio showcasing your problem-solving abilities',
      'Network with professionals in your target industries',
      'Consider internships or entry-level positions to gain experience'
    ];

    if (experienceResponse === 'student') {
      recommendations.unshift('Take on leadership roles in student organizations');
      recommendations.push('Apply for summer internships to gain practical experience');
    } else if (experienceResponse === 'career_change') {
      recommendations.unshift('Identify transferable skills from your current field');
      recommendations.push('Consider taking courses to bridge skill gaps');
    }

    return {
      careerMatches: careerMatches.slice(0, 3),
      personalityProfile,
      recommendations: recommendations.slice(0, 5),
      responses
    };
  };

  const motivationalCards = [
    {
      icon: Target,
      title: "Discover Your Path",
      description: "Uncover career opportunities aligned with your personality"
    },
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Get personalized recommendations based on your responses"
    },
    {
      icon: Award,
      title: "Unlock Potential",
      description: "Find roles where you'll thrive and make an impact"
    }
  ];

  const renderQuestion = () => {
    const question = questions.find(q => q.id === currentQuestion);
    if (!question) return null;

    const Icon = question.icon;

    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto">
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl text-slate-800">{question.title}</h2>
          <p className="text-lg text-slate-600">{question.subtitle}</p>
        </div>

        {question.type === 'multiple' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option) => {
              const OptionIcon = option.icon;
              const isSelected = (responses[question.id] || []).includes(option.id);
              
              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(question.id, option.id, true)}
                  className={`p-6 rounded-2xl border transition-all duration-300 text-left group hover:shadow-lg ${
                    isSelected 
                      ? 'bg-emerald-50 border-emerald-300 shadow-md' 
                      : 'bg-white/70 hover:bg-white/90 border-white/50 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {OptionIcon && (
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isSelected 
                          ? 'bg-emerald-200' 
                          : 'bg-emerald-100 group-hover:bg-emerald-200'
                      }`}>
                        <OptionIcon className="w-6 h-6 text-emerald-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="text-slate-800 text-lg">{option.label}</div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                        <ChevronRight className="w-4 h-4 text-white transform rotate-45" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {question.type === 'single' && (
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = responses[question.id] === option.id;
              
              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(question.id, option.id, false)}
                  className={`w-full p-4 rounded-2xl border transition-all duration-300 text-left hover:shadow-lg ${
                    isSelected 
                      ? 'bg-emerald-50 border-emerald-300 shadow-md' 
                      : 'bg-white/70 hover:bg-white/90 border-white/50 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-slate-800">{option.label}</div>
                    {isSelected && (
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                        <ChevronRight className="w-4 h-4 text-white transform rotate-45" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {question.type === 'text' && (
          <div className="max-w-2xl mx-auto">
            <Textarea
              placeholder={question.placeholder}
              value={responses[question.id] || ''}
              onChange={(e) => handleTextResponse(question.id, e.target.value)}
              className="min-h-40 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
            />
          </div>
        )}
      </div>
    );
  };

  if (showResults) {
    const analysis = generateAnalysis();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl text-slate-800">Your Career Analysis</h1>
            <p className="text-xl text-slate-600">AI-powered insights based on your responses</p>
          </div>

          {/* Personality Profile */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
            <h2 className="text-2xl text-slate-800 mb-6">Your Professional Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg text-slate-800 mb-3">Core Traits</h3>
                <div className="space-y-2">
                  {analysis.personalityProfile.traits.map((trait, index) => (
                    <span key={index} className="block px-3 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-sm">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg text-slate-800 mb-3">Work Style</h3>
                <div className="px-4 py-3 bg-orange-100 text-orange-700 rounded-xl">
                  {analysis.personalityProfile.workStyle}
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg text-slate-800 mb-3">Primary Motivation</h3>
                <div className="px-4 py-3 bg-purple-100 text-purple-700 rounded-xl">
                  {analysis.personalityProfile.motivation}
                </div>
              </div>
            </div>
          </div>

          {/* Career Matches */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
            <h2 className="text-2xl text-slate-800 mb-6">Top Career Matches</h2>
            <div className="space-y-6">
              {analysis.careerMatches.map((career, index) => (
                <div key={index} className="bg-slate-50 rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl text-slate-800 mb-2">{career.title}</h3>
                      <p className="text-slate-600 mb-3">{career.description}</p>
                      <div className="text-sm text-slate-500">
                        <strong>Career Path:</strong> {career.growthPath}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl text-emerald-600 mb-1">{career.match}%</div>
                      <div className="text-sm text-slate-500">Match</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
                      View Jobs
                    </Button>
                    <Button variant="outline" className="rounded-xl">
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50">
            <h2 className="text-2xl text-slate-800 mb-6">Personalized Recommendations</h2>
            <div className="space-y-4">
              {analysis.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-slate-700">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <Button 
              variant="outline"
              onClick={onBack}
              className="px-8 py-4 rounded-2xl text-lg h-auto border-slate-200"
            >
              Back to Dashboard
            </Button>
            <Button 
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-4 rounded-2xl text-lg h-auto"
              onClick={onBack}
            >
              Explore Job Matches
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <div className="text-center text-sm text-slate-500">
            🎉 You earned 100 Supercoins for completing the survey!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Progress Header */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={onBack}
                className="h-10 w-10 rounded-2xl border-slate-200 p-0 flex items-center justify-center"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-3xl text-slate-800">Career Discovery Survey</h1>
            </div>
            <div className="text-slate-600">Question {currentQuestion} of {totalQuestions}</div>
          </div>
          
          <Progress value={(currentQuestion / totalQuestions) * 100} className="h-3" />
        </div>

        {/* Motivational Cards - Show only on first question */}
        {currentQuestion === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {motivationalCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/50 text-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg text-slate-800 mb-2">{card.title}</h3>
                  <p className="text-sm text-slate-600">{card.description}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Question Content */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
          {renderQuestion()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(1, currentQuestion - 1))}
            disabled={currentQuestion === 1}
            className="h-12 px-6 rounded-2xl border-slate-200 disabled:opacity-50"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={() => {
              if (currentQuestion === totalQuestions) {
                setShowResults(true);
              } else {
                setCurrentQuestion(currentQuestion + 1);
              }
            }}
            disabled={!responses[currentQuestion]}
            className="h-12 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === totalQuestions ? 'Complete Survey' : 'Next Question'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}