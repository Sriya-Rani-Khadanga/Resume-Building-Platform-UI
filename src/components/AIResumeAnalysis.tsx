import React, { useState, useRef, useCallback } from 'react';
import { 
  ArrowLeft, Upload, FileText, Brain, Zap, Target, BarChart3, 
  CheckCircle, AlertTriangle, TrendingUp, Lightbulb, RefreshCw,
  Download, Share2, Star, Trophy, ChevronRight, Plus,
  BookOpen, Sparkles, FileSearch, RotateCcw, Users, Briefcase,
  MapPin, DollarSign, Clock, Building, Award, Gauge, TrendingDown
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface AIResumeAnalysisProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

interface AnalysisResult {
  fileName: string;
  overallScore: number;
  atsScore: number;
  readabilityScore: number;
  impactScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords: string[];
  missingKeywords: string[];
}

interface SurveyResult {
  workStyle: string;
  careerGoals: string;
  skillLevel: string;
  industry: string;
  workEnvironment: string;
  salary: string;
  location: string;
  experience: string;
}

interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  atsCompatibility: number;
  description: string;
  requirements: string[];
  benefits: string[];
  type: string;
  posted: string;
  matchReasons: string[];
}

export function AIResumeAnalysis({ onBack, user, accessToken }: AIResumeAnalysisProps) {
  const [activeTab, setActiveTab] = useState('upload');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [selectedJobRole, setSelectedJobRole] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  
  // Career Survey State
  const [surveyResult, setSurveyResult] = useState<SurveyResult | null>(null);
  const [currentSurveyStep, setCurrentSurveyStep] = useState(0);
  const [surveyAnswers, setSurveyAnswers] = useState<Record<string, string>>({});
  const [isSurveyComplete, setIsSurveyComplete] = useState(false);
  
  // Job Matching State
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [isGeneratingMatches, setIsGeneratingMatches] = useState(false);
  const [matchingType, setMatchingType] = useState<'resume' | 'survey' | 'combined'>('resume');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock analysis data
  const mockAnalysisResult: AnalysisResult = {
    fileName: 'John_Doe_Resume.pdf',
    overallScore: 87,
    atsScore: 92,
    readabilityScore: 85,
    impactScore: 83,
    strengths: [
      'Strong technical skills clearly highlighted',
      'Quantified achievements with specific metrics',
      'Clean, professional formatting and layout',
      'Relevant keywords for target role included'
    ],
    weaknesses: [
      'Missing soft skills demonstration',
      'Limited industry-specific certifications',
      'Could improve action verb variety',
      'Summary section needs more impact'
    ],
    suggestions: [
      'Add specific project outcomes and ROI metrics',
      'Include relevant certifications for your field',
      'Strengthen your professional summary with unique value proposition',
      'Add volunteer work or side projects to show passion'
    ],
    keywords: [
      'JavaScript', 'React', 'Node.js', 'AWS', 'Python', 'SQL', 
      'Agile', 'Scrum', 'Git', 'Docker'
    ],
    missingKeywords: [
      'Machine Learning', 'Cloud Architecture', 'DevOps', 
      'Kubernetes', 'Microservices', 'CI/CD'
    ]
  };

  const jobRoles = [
    'Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer',
    'Marketing Manager', 'Sales Representative', 'Business Analyst', 'DevOps Engineer',
    'Project Manager', 'Consultant', 'Financial Analyst', 'Operations Manager'
  ];

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Retail',
    'Manufacturing', 'Consulting', 'Media', 'Non-profit', 'Government'
  ];

  // Career Survey Questions
  const surveyQuestions = [
    {
      id: 'workStyle',
      question: 'What work style suits you best?',
      options: ['Independent work', 'Team collaboration', 'Mix of both', 'Leadership roles']
    },
    {
      id: 'careerGoals',
      question: 'What are your primary career goals?',
      options: ['Technical expertise', 'Management track', 'Entrepreneurship', 'Work-life balance']
    },
    {
      id: 'skillLevel',
      question: 'How would you rate your current skill level?',
      options: ['Entry level', 'Mid-level', 'Senior level', 'Expert level']
    },
    {
      id: 'industry',
      question: 'Which industry interests you most?',
      options: ['Technology', 'Healthcare', 'Finance', 'Education', 'Creative/Media', 'Other']
    },
    {
      id: 'workEnvironment',
      question: 'Preferred work environment?',
      options: ['Remote', 'Office-based', 'Hybrid', 'Travel/field work']
    },
    {
      id: 'salary',
      question: 'Expected salary range?',
      options: ['$40k-60k', '$60k-80k', '$80k-120k', '$120k+']
    },
    {
      id: 'location',
      question: 'Location preference?',
      options: ['Major cities', 'Smaller cities', 'Remote worldwide', 'Specific region']
    },
    {
      id: 'experience',
      question: 'Years of professional experience?',
      options: ['0-2 years', '2-5 years', '5-10 years', '10+ years']
    }
  ];

  // Mock Job Matches based on different combinations
  const generateJobMatches = (type: 'resume' | 'survey' | 'combined'): JobMatch[] => {
    const baseJobs = [
      {
        id: '1',
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        salary: '$120,000 - $160,000',
        description: 'Build scalable web applications using React and TypeScript',
        requirements: ['React', 'TypeScript', 'Node.js', '5+ years experience'],
        benefits: ['Health insurance', 'Stock options', 'Remote work', '401k matching'],
        type: 'Full-time',
        posted: '2 days ago'
      },
      {
        id: '2', 
        title: 'Product Manager',
        company: 'Innovation Labs',
        location: 'New York, NY',
        salary: '$110,000 - $140,000',
        description: 'Lead product strategy and roadmap for B2B SaaS platform',
        requirements: ['Product management', 'Analytics', 'Agile', '3+ years experience'],
        benefits: ['Health insurance', 'Flexible PTO', 'Learning budget', 'Remote work'],
        type: 'Full-time',
        posted: '1 day ago'
      },
      {
        id: '3',
        title: 'UX Designer',
        company: 'Creative Studio',
        location: 'Remote',
        salary: '$80,000 - $110,000',
        description: 'Design user experiences for mobile and web applications',
        requirements: ['Figma', 'User research', 'Prototyping', '2+ years experience'],
        benefits: ['Health insurance', 'Remote work', 'Professional development', 'Equipment allowance'],
        type: 'Full-time',
        posted: '3 days ago'
      }
    ];

    return baseJobs.map((job, index) => {
      let matchScore = 75;
      let atsCompatibility = analysisResult?.atsScore || 85;
      let matchReasons = ['Skills alignment', 'Experience level match'];

      if (type === 'resume' && analysisResult) {
        matchScore = analysisResult.atsScore > 90 ? 95 : analysisResult.atsScore + 10;
        matchReasons = [
          `Resume ATS score: ${analysisResult.atsScore}%`,
          'Keywords match job requirements',
          'Experience level appropriate'
        ];
      } else if (type === 'survey' && surveyResult) {
        matchScore = 85 + (index * 5);
        matchReasons = [
          `Work style: ${surveyResult.workStyle}`,
          `Career goals: ${surveyResult.careerGoals}`,
          'Location preference match'
        ];
      } else if (type === 'combined' && analysisResult && surveyResult) {
        matchScore = Math.min(98, (analysisResult.atsScore + 85) / 2 + 10);
        atsCompatibility = analysisResult.atsScore;
        matchReasons = [
          `Resume ATS score: ${analysisResult.atsScore}%`,
          `Career goals: ${surveyResult.careerGoals}`,
          `Work style: ${surveyResult.workStyle}`,
          'Perfect skill + preference alignment'
        ];
      }

      return {
        ...job,
        matchScore: Math.min(99, matchScore),
        atsCompatibility,
        matchReasons
      };
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error('File size must be less than 10MB');
        return;
      }
      
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Please upload a PDF or Word document');
        return;
      }

      setUploadedFile(file);
      toast.success(`${file.name} uploaded successfully!`);
    }
  };

  const startAnalysis = useCallback(() => {
    if (!uploadedFile) {
      toast.error('Please upload a resume first');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setActiveTab('analysis');

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Complete analysis after 2 seconds
    setTimeout(() => {
      clearInterval(progressInterval);
      setAnalysisProgress(100);
      setAnalysisResult({
        ...mockAnalysisResult,
        fileName: uploadedFile.name
      });
      setIsAnalyzing(false);
      toast.success('Resume analysis completed!');
    }, 2000);
  }, [uploadedFile]);

  const resetAnalysis = () => {
    setUploadedFile(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
    setActiveTab('upload');
  };

  const downloadReport = () => {
    if (!analysisResult) return;
    toast.success('Downloading detailed analysis report...');
  };

  const shareAnalysis = () => {
    if (!analysisResult) return;
    toast.success('Analysis link copied to clipboard!');
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'from-emerald-500 to-emerald-600';
    if (score >= 80) return 'from-blue-500 to-blue-600';
    if (score >= 70) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  // Survey Functions
  const handleSurveyAnswer = (questionId: string, answer: string) => {
    setSurveyAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextSurveyStep = () => {
    if (currentSurveyStep < surveyQuestions.length - 1) {
      setCurrentSurveyStep(prev => prev + 1);
    } else {
      completeSurvey();
    }
  };

  const prevSurveyStep = () => {
    if (currentSurveyStep > 0) {
      setCurrentSurveyStep(prev => prev - 1);
    }
  };

  const completeSurvey = () => {
    const result: SurveyResult = {
      workStyle: surveyAnswers.workStyle || '',
      careerGoals: surveyAnswers.careerGoals || '',
      skillLevel: surveyAnswers.skillLevel || '',
      industry: surveyAnswers.industry || '',
      workEnvironment: surveyAnswers.workEnvironment || '',
      salary: surveyAnswers.salary || '',
      location: surveyAnswers.location || '',
      experience: surveyAnswers.experience || ''
    };
    
    setSurveyResult(result);
    setIsSurveyComplete(true);
    toast.success('Career survey completed!');
  };

  const resetSurvey = () => {
    setSurveyResult(null);
    setCurrentSurveyStep(0);
    setSurveyAnswers({});
    setIsSurveyComplete(false);
  };

  // Job Matching Functions
  const generateMatches = (type: 'resume' | 'survey' | 'combined') => {
    setIsGeneratingMatches(true);
    setMatchingType(type);
    
    setTimeout(() => {
      const matches = generateJobMatches(type);
      setJobMatches(matches);
      setIsGeneratingMatches(false);
      setActiveTab('job-matching');
      toast.success(`Found ${matches.length} job matches!`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-cream-50 to-peach-25 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50 bg-white/70 backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl text-slate-800">AI Resume Analysis</h1>
              <p className="text-slate-600">Get comprehensive AI-powered feedback on your resume</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-violet-100 to-violet-200 text-violet-700 border-0 px-3 py-1.5">
              <Brain className="w-4 h-4 mr-1" />
              AI Powered
            </Badge>
            {analysisResult && (
              <Badge className="bg-gradient-to-r from-olive-100 to-olive-200 text-olive-700 border-0 px-3 py-1.5">
                Score: {analysisResult.overallScore}%
              </Badge>
            )}
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-md rounded-2xl p-1 shadow-lg border border-white/50">
            <TabsTrigger value="upload" className="rounded-xl">Upload Resume</TabsTrigger>
            <TabsTrigger value="analysis" className="rounded-xl">AI Analysis</TabsTrigger>
            <TabsTrigger value="recommendations" className="rounded-xl">Recommendations</TabsTrigger>
            <TabsTrigger value="career-survey" className="rounded-xl">Career Survey</TabsTrigger>
            <TabsTrigger value="job-matching" className="rounded-xl">Job Matching</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6">
            <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Upload className="w-4 h-4 text-white" />
                  </div>
                  Upload Your Resume
                </CardTitle>
                <CardDescription>Upload your resume for comprehensive AI analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Upload Area */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 rounded-3xl p-12 text-center cursor-pointer hover:border-violet-400 hover:bg-violet-50/50 transition-all duration-300"
                >
                  {uploadedFile ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                        <FileText className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2">{uploadedFile.name}</h3>
                        <p className="text-sm text-slate-600">{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFile(null);
                        }}
                        className="rounded-2xl"
                      >
                        Remove File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-16 h-16 text-slate-400 mx-auto" />
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2">Drop your resume here or click to upload</h3>
                        <p className="text-sm text-slate-600 mb-4">Supports PDF, DOC, DOCX files up to 10MB</p>
                      </div>
                      <Button className="bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl">
                        Choose File
                      </Button>
                    </div>
                  )}
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {/* Analysis Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Target Job Role</Label>
                    <Select value={selectedJobRole} onValueChange={setSelectedJobRole}>
                      <SelectTrigger className="rounded-2xl border-slate-200">
                        <SelectValue placeholder="Select job role" />
                      </SelectTrigger>
                      <SelectContent>
                        {jobRoles.map(role => (
                          <SelectItem key={role} value={role}>{role}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Industry</Label>
                    <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                      <SelectTrigger className="rounded-2xl border-slate-200">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map(industry => (
                          <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Start Analysis Button */}
                <Button 
                  onClick={startAnalysis}
                  disabled={!uploadedFile || isAnalyzing}
                  className="w-full h-14 bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      <Brain className="w-5 h-5 mr-2" />
                      Start AI Analysis
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            {isAnalyzing ? (
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardContent className="p-12">
                  <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-violet-600 rounded-full flex items-center justify-center mx-auto">
                      <Brain className="w-10 h-10 text-white animate-pulse" />
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-semibold text-slate-800">Analyzing Your Resume...</h3>
                      <p className="text-slate-600">Our AI is examining your resume for optimization opportunities</p>
                      
                      <div className="max-w-md mx-auto space-y-3">
                        <Progress value={analysisProgress} className="h-3 rounded-full" />
                        <p className="text-sm text-slate-600">{Math.round(analysisProgress)}% Complete</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : analysisResult ? (
              <div className="space-y-6">
                
                {/* Score Overview */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                            <BarChart3 className="w-4 h-4 text-white" />
                          </div>
                          Analysis Results
                        </CardTitle>
                        <CardDescription>Overall performance score for {analysisResult.fileName}</CardDescription>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Button onClick={downloadReport} size="sm" className="rounded-2xl">
                          <Download className="w-4 h-4 mr-2" />
                          Download Report
                        </Button>
                        <Button onClick={resetAnalysis} variant="outline" size="sm" className="rounded-2xl">
                          <RotateCcw className="w-4 h-4 mr-2" />
                          New Analysis
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    
                    {/* Overall Score */}
                    <div className="text-center space-y-4">
                      <div className="relative w-32 h-32 mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-100 to-violet-200 rounded-full"></div>
                        <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-violet-600">{analysisResult.overallScore}</div>
                            <div className="text-sm text-slate-600">Overall</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Score Breakdown */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center space-y-2">
                        <div className={`w-16 h-16 bg-gradient-to-br ${getScoreColor(analysisResult.atsScore)} rounded-2xl flex items-center justify-center mx-auto`}>
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-xl font-bold text-slate-800">{analysisResult.atsScore}%</div>
                          <div className="text-sm text-slate-600">ATS Score</div>
                        </div>
                      </div>
                      
                      <div className="text-center space-y-2">
                        <div className={`w-16 h-16 bg-gradient-to-br ${getScoreColor(analysisResult.readabilityScore)} rounded-2xl flex items-center justify-center mx-auto`}>
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-xl font-bold text-slate-800">{analysisResult.readabilityScore}%</div>
                          <div className="text-sm text-slate-600">Readability</div>
                        </div>
                      </div>
                      
                      <div className="text-center space-y-2">
                        <div className={`w-16 h-16 bg-gradient-to-br ${getScoreColor(analysisResult.impactScore)} rounded-2xl flex items-center justify-center mx-auto`}>
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-xl font-bold text-slate-800">{analysisResult.impactScore}%</div>
                          <div className="text-sm text-slate-600">Impact</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardContent className="p-12 text-center">
                  <Brain className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">No Analysis Yet</h3>
                  <p className="text-slate-600 mb-6">Upload a resume to get started with AI analysis</p>
                  <Button 
                    onClick={() => setActiveTab('upload')}
                    className="bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl"
                  >
                    Upload Resume
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            {analysisResult ? (
              <div className="space-y-6">
                
                {/* Strengths */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <Trophy className="w-4 h-4 text-white" />
                      </div>
                      Strengths
                    </CardTitle>
                    <CardDescription>What your resume does well</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {analysisResult.strengths.map((strength, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-emerald-50 rounded-2xl">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-slate-800">{strength}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Areas for Improvement */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                        <AlertTriangle className="w-4 h-4 text-white" />
                      </div>
                      Areas for Improvement
                    </CardTitle>
                    <CardDescription>Opportunities to enhance your resume</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {analysisResult.weaknesses.map((weakness, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-2xl">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-slate-800">{weakness}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* AI Suggestions */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      AI Recommendations
                    </CardTitle>
                    <CardDescription>Specific actions to improve your resume</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {analysisResult.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-violet-50 rounded-2xl">
                        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-medium text-white">{index + 1}</span>
                        </div>
                        <p className="text-sm text-slate-800">{suggestion}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Keywords Analysis */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <Target className="w-4 h-4 text-white" />
                      </div>
                      Keywords Analysis
                    </CardTitle>
                    <CardDescription>Optimize your resume for ATS systems</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-slate-800 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          Found Keywords
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.keywords.map((keyword, index) => (
                            <Badge key={index} className="bg-emerald-100 text-emerald-700 border-0">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-slate-800 mb-3 flex items-center gap-2">
                          <Plus className="w-4 h-4 text-orange-500" />
                          Missing Keywords
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.missingKeywords.map((keyword, index) => (
                            <Badge key={index} className="bg-orange-100 text-orange-700 border-0">
                              + {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardContent className="p-12 text-center">
                  <Lightbulb className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">No Recommendations Available</h3>
                  <p className="text-slate-600 mb-6">Analyze your resume first to get personalized recommendations</p>
                  <Button 
                    onClick={() => setActiveTab('upload')}
                    className="bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl"
                  >
                    Start Analysis
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Career Survey Tab */}
          <TabsContent value="career-survey" className="space-y-6">
            {!isSurveyComplete ? (
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    Career Preference Survey
                  </CardTitle>
                  <CardDescription>
                    Complete this survey to get personalized job matches based on your career preferences
                  </CardDescription>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-slate-600">
                      Question {currentSurveyStep + 1} of {surveyQuestions.length}
                    </span>
                    <Progress 
                      value={((currentSurveyStep + 1) / surveyQuestions.length) * 100} 
                      className="w-32 h-2" 
                    />
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {surveyQuestions[currentSurveyStep] && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-800">
                        {surveyQuestions[currentSurveyStep].question}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {surveyQuestions[currentSurveyStep].options.map((option, index) => (
                          <Button
                            key={index}
                            variant={surveyAnswers[surveyQuestions[currentSurveyStep].id] === option ? "default" : "outline"}
                            onClick={() => handleSurveyAnswer(surveyQuestions[currentSurveyStep].id, option)}
                            className="h-auto p-4 text-left justify-start rounded-2xl"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 ${
                                surveyAnswers[surveyQuestions[currentSurveyStep].id] === option 
                                  ? 'bg-violet-500 border-violet-500' 
                                  : 'border-slate-300'
                              }`}>
                                {surveyAnswers[surveyQuestions[currentSurveyStep].id] === option && (
                                  <CheckCircle className="w-4 h-4 text-white" />
                                )}
                              </div>
                              <span>{option}</span>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-4">
                    <Button
                      variant="outline"
                      onClick={prevSurveyStep}
                      disabled={currentSurveyStep === 0}
                      className="rounded-2xl"
                    >
                      Previous
                    </Button>
                    
                    <Button
                      onClick={nextSurveyStep}
                      disabled={!surveyAnswers[surveyQuestions[currentSurveyStep]?.id]}
                      className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl"
                    >
                      {currentSurveyStep === surveyQuestions.length - 1 ? 'Complete Survey' : 'Next'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Survey Results */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      Survey Complete!
                    </CardTitle>
                    <CardDescription>Here's your career preference profile</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {surveyResult && Object.entries(surveyResult).map(([key, value]) => (
                        <div key={key} className="bg-slate-50 rounded-2xl p-3">
                          <div className="font-medium text-slate-800 capitalize mb-1">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-sm text-slate-600">{value}</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-3 pt-4">
                      <Button
                        onClick={() => generateMatches('survey')}
                        disabled={isGeneratingMatches}
                        className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl"
                      >
                        {isGeneratingMatches ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Finding Matches...
                          </>
                        ) : (
                          <>
                            <Target className="w-4 h-4 mr-2" />
                            Find Jobs Based on Survey
                          </>
                        )}
                      </Button>
                      
                      {analysisResult && (
                        <Button
                          onClick={() => generateMatches('combined')}
                          disabled={isGeneratingMatches}
                          className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Combined Resume + Survey Match
                        </Button>
                      )}
                      
                      <Button
                        variant="outline"
                        onClick={resetSurvey}
                        className="rounded-2xl"
                      >
                        Retake Survey
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* ATS Score Integration */}
                {analysisResult && (
                  <Card className="bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-3xl">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Gauge className="w-6 h-6 text-violet-600" />
                          <div>
                            <h3 className="font-semibold text-slate-800">Resume ATS Score: {analysisResult.atsScore}%</h3>
                            <p className="text-sm text-slate-600">
                              Combined with your survey, we can find {analysisResult.atsScore > 90 ? 'premium' : 'targeted'} job matches
                            </p>
                          </div>
                        </div>
                        <Badge className={`${analysisResult.atsScore > 90 ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'} border-0`}>
                          {analysisResult.atsScore > 90 ? 'Excellent' : 'Good'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>

          {/* Job Matching Tab */}
          <TabsContent value="job-matching" className="space-y-6">
            {jobMatches.length === 0 ? (
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardContent className="p-12 text-center">
                  <Briefcase className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">No Job Matches Yet</h3>
                  <p className="text-slate-600 mb-6">Complete your resume analysis and/or career survey to get personalized job matches</p>
                  
                  <div className="flex items-center justify-center gap-3">
                    {analysisResult && (
                      <Button 
                        onClick={() => generateMatches('resume')}
                        disabled={isGeneratingMatches}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Match Based on Resume
                      </Button>
                    )}
                    
                    {isSurveyComplete && (
                      <Button 
                        onClick={() => generateMatches('survey')}
                        disabled={isGeneratingMatches}
                        className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl"
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Match Based on Survey
                      </Button>
                    )}
                    
                    {analysisResult && isSurveyComplete && (
                      <Button 
                        onClick={() => generateMatches('combined')}
                        disabled={isGeneratingMatches}
                        className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Combined Matching
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Matching Summary */}
                <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                            <Target className="w-4 h-4 text-white" />
                          </div>
                          Job Matches Found
                        </CardTitle>
                        <CardDescription>
                          {matchingType === 'resume' && 'Based on your resume analysis'}
                          {matchingType === 'survey' && 'Based on your career survey'}
                          {matchingType === 'combined' && 'Based on resume + career preferences'}
                          {analysisResult && ` • ATS Score: ${analysisResult.atsScore}%`}
                        </CardDescription>
                      </div>
                      
                      <Badge className="bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 border-0 px-3 py-1.5">
                        {jobMatches.length} matches found
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>

                {/* Job Cards */}
                <div className="grid grid-cols-1 gap-6">
                  {jobMatches.map((job) => (
                    <Card key={job.id} className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-slate-800">{job.title}</h3>
                              <Badge className={`${job.matchScore > 90 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'} border-0`}>
                                {job.matchScore}% match
                              </Badge>
                            </div>
                            
                            <div className="space-y-1 text-sm text-slate-600">
                              <div className="flex items-center gap-2">
                                <Building className="w-4 h-4" />
                                {job.company}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </div>
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4" />
                                {job.salary}
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {job.posted}
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right space-y-2">
                            <div className="flex items-center gap-2">
                              <Gauge className="w-4 h-4 text-violet-500" />
                              <span className="text-sm font-medium text-slate-800">
                                ATS: {job.atsCompatibility}%
                              </span>
                            </div>
                            <Badge className="bg-slate-100 text-slate-700 border-0">
                              {job.type}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm text-slate-700 mb-4">{job.description}</p>
                        
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-slate-800 mb-2">Why this matches you:</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.matchReasons.map((reason, index) => (
                                <Badge key={index} className="bg-violet-100 text-violet-700 border-0 text-xs">
                                  {reason}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium text-slate-800 mb-2">Requirements:</h4>
                              <ul className="text-sm text-slate-600 space-y-1">
                                {job.requirements.slice(0, 3).map((req, index) => (
                                  <li key={index} className="flex items-center gap-2">
                                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                                    {req}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="font-medium text-slate-800 mb-2">Benefits:</h4>
                              <ul className="text-sm text-slate-600 space-y-1">
                                {job.benefits.slice(0, 3).map((benefit, index) => (
                                  <li key={index} className="flex items-center gap-2">
                                    <Star className="w-3 h-3 text-yellow-500" />
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-200">
                          <Button className="bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl">
                            Apply Now
                          </Button>
                          <Button variant="outline" className="rounded-2xl">
                            Save Job
                          </Button>
                          <Button variant="ghost" className="rounded-2xl">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}