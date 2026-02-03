import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Upload, FileText, Award, GraduationCap, FolderOpen, Download, 
  ArrowLeft, Mic, MicOff, Play, Pause, Square, Sparkles, 
  CheckCircle, AlertTriangle, TrendingUp, Zap, Target, BarChart3,
  Link, Github, Linkedin, Globe, FileSearch, RefreshCw, Trash2,
  Archive, Copy, Edit3, ExternalLink, Brain, Lightbulb, Star,
  Clock, User, Building, Calendar, MapPin, Send, Eye, Settings
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface SmartUploadsProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  status: 'processing' | 'completed' | 'error';
  aiScore?: number;
  extractedData?: any;
  recommendations?: string[];
}

export function SmartUploads({ onBack, user, accessToken }: SmartUploadsProps) {
  const [activeTab, setActiveTab] = useState('upload');
  
  // Check if this is accessed from "Saved Resumes" button by checking URL or props
  const isSavedResumesView = window.location.href.includes('saved-resumes') || 
    (typeof window !== 'undefined' && window.location.pathname.includes('saved-resumes'));
  
  // Set default tab based on context
  useEffect(() => {
    if (isSavedResumesView) {
      setActiveTab('manage');
    }
  }, [isSavedResumesView]);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([
    {
      id: '1',
      name: 'Senior_Developer_Resume.pdf',
      type: 'resume',
      size: 2.4,
      uploadedAt: new Date(Date.now() - 86400000),
      status: 'completed',
      aiScore: 87,
      extractedData: {
        experience: 5,
        skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
        education: 'B.S. Computer Science'
      },
      recommendations: [
        'Add quantified achievements to experience section',
        'Include industry-specific keywords',
        'Optimize for ATS compatibility'
      ]
    },
    {
      id: '2',
      name: 'AWS_Certification.pdf',
      type: 'certificate',
      size: 1.2,
      uploadedAt: new Date(Date.now() - 172800000),
      status: 'completed',
      aiScore: 95,
      extractedData: {
        certification: 'AWS Solutions Architect',
        issueDate: '2023',
        skills: ['AWS', 'Cloud Architecture', 'DevOps']
      }
    },
    {
      id: '3',
      name: 'Resume_Software_Engineer_V2.pdf',
      type: 'resume',
      size: 2.1,
      uploadedAt: new Date(Date.now() - 259200000),
      status: 'completed',
      aiScore: 91,
      extractedData: {
        template: 'Modern Professional',
        lastModified: '2024-01-15',
        sections: ['Contact', 'Summary', 'Experience', 'Skills', 'Education']
      },
      recommendations: [
        'Excellent ATS compatibility',
        'Strong action verbs used throughout',
        'Could benefit from more quantified achievements'
      ]
    },
    {
      id: '4',
      name: 'Resume_Product_Manager.pdf',
      type: 'resume',
      size: 2.3,
      uploadedAt: new Date(Date.now() - 432000000),
      status: 'completed',
      aiScore: 89,
      extractedData: {
        template: 'Executive Clean',
        lastModified: '2024-01-10',
        sections: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Projects']
      },
      recommendations: [
        'Great formatting and structure',
        'Add more industry keywords',
        'Consider adding metrics to achievements'
      ]
    }
  ]);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recordingRef = useRef<number | null>(null);

  // Voice Recording Functions
  const startRecording = useCallback(() => {
    setIsRecording(true);
    setIsPaused(false);
    setRecordingTime(0);
    
    recordingRef.current = window.setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    
    toast.success("Recording started! Share your professional experience.");
  }, []);

  const pauseRecording = useCallback(() => {
    setIsPaused(!isPaused);
    if (recordingRef.current) {
      if (!isPaused) {
        clearInterval(recordingRef.current);
      } else {
        recordingRef.current = window.setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      }
    }
  }, [isPaused]);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    setIsPaused(false);
    if (recordingRef.current) {
      clearInterval(recordingRef.current);
      recordingRef.current = null;
    }
    
    // Simulate AI transcription
    setTimeout(() => {
      setVoiceTranscript("I worked as a Senior Software Developer at TechCorp for 3 years, where I led a team of 5 developers and increased application performance by 40%. I'm skilled in React, Node.js, Python, and AWS. I have a Bachelor's degree in Computer Science from State University and AWS Solutions Architect certification.");
      toast.success("Voice transcription completed!");
    }, 2000);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // File Upload Functions
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const newFile: UploadedFile = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: file.type.includes('pdf') ? 'resume' : 'document',
          size: file.size / (1024 * 1024), // Convert to MB
          uploadedAt: new Date(),
          status: 'processing'
        };
        
        setUploadedFiles(prev => [...prev, newFile]);
        
        // Simulate AI processing
        setTimeout(() => {
          setUploadedFiles(prev => prev.map(f => 
            f.id === newFile.id 
              ? { 
                  ...f, 
                  status: 'completed',
                  aiScore: Math.floor(Math.random() * 30) + 70,
                  recommendations: [
                    'Enhance with action verbs',
                    'Add quantified results',
                    'Include relevant keywords'
                  ]
                } 
              : f
          ));
          toast.success(`${file.name} processed successfully!`);
        }, 3000);
      });
    }
  };

  const analyzeVoiceInput = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      const newFile: UploadedFile = {
        id: Date.now().toString(),
        name: 'Voice_Input_Resume.txt',
        type: 'voice',
        size: 0.1,
        uploadedAt: new Date(),
        status: 'completed',
        aiScore: 78,
        extractedData: {
          experience: 3,
          skills: ['React', 'Node.js', 'Python', 'AWS'],
          education: 'B.S. Computer Science',
          achievements: ['Led team of 5 developers', 'Increased performance by 40%']
        },
        recommendations: [
          'Add specific project examples',
          'Include metrics for all achievements',
          'Expand on leadership experience'
        ]
      };
      
      setUploadedFiles(prev => [...prev, newFile]);
      toast.success("Voice input analyzed and added to your documents!");
    }, 2000);
  };

  const deleteFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
    toast.success("File deleted successfully");
  };

  const useInResume = (file: UploadedFile) => {
    toast.success(`${file.name} data will be integrated into your resume`);
  };

  const downloadOptimized = (file: UploadedFile) => {
    toast.success(`Downloading optimized version of ${file.name}`);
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
              className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl text-slate-800 font-semibold">
                {isSavedResumesView ? 'Saved Resumes' : 'Smart Uploads'}
              </h1>
              <p className="text-slate-600">
                {isSavedResumesView 
                  ? 'Manage your resume versions and documents' 
                  : 'AI-powered document enhancement and management'
                }
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-olive-100 to-olive-200 text-olive-700 border-0 px-3 py-1">
              AI Enhanced
            </Badge>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-md rounded-2xl p-1 shadow-lg border border-white/50">
            <TabsTrigger value="upload" className="rounded-xl">Upload Files</TabsTrigger>
            <TabsTrigger value="voice" className="rounded-xl">Voice Input</TabsTrigger>
            <TabsTrigger value="enhance" className="rounded-xl">AI Enhancement</TabsTrigger>
            <TabsTrigger value="manage" className="rounded-xl">Manage Files</TabsTrigger>
            <TabsTrigger value="insights" className="rounded-xl">Insights</TabsTrigger>
          </TabsList>

          {/* Upload Files Tab */}
          <TabsContent value="upload" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* File Upload Options */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Upload className="w-4 h-4 text-white" />
                    </div>
                    File Upload Options
                  </CardTitle>
                  <CardDescription>Upload documents for AI enhancement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* Main Upload Area */}
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-300 rounded-3xl p-8 text-center cursor-pointer hover:border-olive-400 hover:bg-olive-50/50 transition-all duration-300"
                  >
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="font-semibold text-slate-800 mb-2">Drop files here or click to upload</h3>
                    <p className="text-sm text-slate-600 mb-4">Supports PDF, DOCX, TXT files up to 10MB</p>
                    <Button className="bg-gradient-to-r from-olive-500 to-olive-600 text-white rounded-2xl">
                      Choose Files
                    </Button>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  {/* Quick Upload Options */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <FileText className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Resume</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <Award className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Certificates</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <GraduationCap className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Transcripts</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <FolderOpen className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Projects</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* External Import Options */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Link className="w-4 h-4 text-white" />
                    </div>
                    External Import
                  </CardTitle>
                  <CardDescription>Import from professional platforms</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* LinkedIn Import */}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl border border-blue-200/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                        <Linkedin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">LinkedIn Import</div>
                        <div className="text-sm text-slate-600">Import profile data</div>
                      </div>
                    </div>
                    <Button size="sm" className="bg-blue-600 text-white rounded-xl">
                      Connect
                    </Button>
                  </div>

                  {/* GitHub Import */}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl border border-slate-200/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                        <Github className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">GitHub Projects</div>
                        <div className="text-sm text-slate-600">Import repositories</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-xl">
                      Connect
                    </Button>
                  </div>

                  {/* Portfolio Import */}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl border border-purple-200/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                        <Globe className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">Portfolio Website</div>
                        <div className="text-sm text-slate-600">Import from URL</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-xl">
                      Import
                    </Button>
                  </div>

                  {/* URL Input */}
                  <div className="space-y-2">
                    <Label>Portfolio URL</Label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="https://yourportfolio.com" 
                        className="rounded-xl border-slate-200"
                      />
                      <Button size="sm" className="bg-olive-600 text-white rounded-xl px-4">
                        Import
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Voice Input Tab */}
          <TabsContent value="voice" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Voice Recording Interface */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                      <Mic className="w-4 h-4 text-white" />
                    </div>
                    Voice-to-Text Resume Input
                  </CardTitle>
                  <CardDescription>Speak your professional experience naturally</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Recording Controls */}
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center relative">
                      {isRecording && (
                        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-25"></div>
                      )}
                      <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-xl">
                        {isRecording ? (
                          isPaused ? <Play className="w-8 h-8 text-white" /> : <Pause className="w-8 h-8 text-white" />
                        ) : (
                          <Mic className="w-8 h-8 text-white" />
                        )}
                      </div>
                    </div>
                    
                    {isRecording && (
                      <div className="space-y-2">
                        <div className="text-2xl font-mono text-red-600">{formatTime(recordingTime)}</div>
                        <div className="text-sm text-slate-600">
                          {isPaused ? 'Recording paused' : 'Recording in progress...'}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Control Buttons */}
                  <div className="flex justify-center gap-3">
                    {!isRecording ? (
                      <Button 
                        onClick={startRecording}
                        className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl px-6"
                      >
                        <Mic className="w-4 h-4 mr-2" />
                        Start Recording
                      </Button>
                    ) : (
                      <>
                        <Button 
                          onClick={pauseRecording}
                          variant="outline"
                          className="rounded-2xl px-6"
                        >
                          {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                          {isPaused ? 'Resume' : 'Pause'}
                        </Button>
                        <Button 
                          onClick={stopRecording}
                          className="bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-2xl px-6"
                        >
                          <Square className="w-4 h-4 mr-2" />
                          Stop
                        </Button>
                      </>
                    )}
                  </div>

                  {/* Recording Tips */}
                  <div className="bg-olive-50/80 rounded-2xl p-4 border border-olive-200/50">
                    <h4 className="font-medium text-olive-800 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Recording Tips
                    </h4>
                    <ul className="text-sm text-olive-700 space-y-1">
                      <li>• Speak clearly and at a normal pace</li>
                      <li>• Include job titles, companies, and dates</li>
                      <li>• Mention specific achievements and metrics</li>
                      <li>• List your key skills and certifications</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Transcription & Analysis */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    AI Transcription
                  </CardTitle>
                  <CardDescription>Real-time speech-to-text conversion</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* Transcription Area */}
                  <div className="min-h-[200px] border-2 border-slate-200 rounded-2xl p-4 bg-slate-50/50">
                    {voiceTranscript ? (
                      <div className="space-y-3">
                        <div className="text-sm text-slate-600 font-medium">Transcription:</div>
                        <p className="text-slate-800 leading-relaxed">{voiceTranscript}</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-400">
                        <div className="text-center">
                          <Mic className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>Start recording to see transcription</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Analysis Button */}
                  {voiceTranscript && (
                    <Button 
                      onClick={analyzeVoiceInput}
                      disabled={isAnalyzing}
                      className="w-full bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-2xl h-12"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Analyze with AI
                        </>
                      )}
                    </Button>
                  )}

                  {/* Manual Text Input */}
                  <div className="space-y-2">
                    <Label>Or type manually:</Label>
                    <Textarea 
                      placeholder="Type your professional experience here..."
                      className="min-h-[100px] rounded-xl border-slate-200"
                      value={voiceTranscript}
                      onChange={(e) => setVoiceTranscript(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Enhancement Tab */}
          <TabsContent value="enhance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* AI Processing Status */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    AI Enhancement
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Content Analysis</span>
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>ATS Optimization</span>
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Keyword Enhancement</span>
                      <RefreshCw className="w-4 h-4 text-blue-500 animate-spin" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Grammar Check</span>
                      <Clock className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Smart Recommendations */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-white" />
                    </div>
                    Smart Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-yellow-50/80 rounded-xl border border-yellow-200/50">
                    <div className="text-sm font-medium text-yellow-800">Missing Keywords</div>
                    <div className="text-xs text-yellow-600">Add "Agile", "Scrum" to match job requirements</div>
                  </div>
                  <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200/50">
                    <div className="text-sm font-medium text-blue-800">Quantify Results</div>
                    <div className="text-xs text-blue-600">Add specific metrics to achievements</div>
                  </div>
                  <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-200/50">
                    <div className="text-sm font-medium text-emerald-800">Strong Format</div>
                    <div className="text-xs text-emerald-600">Excellent ATS compatibility detected</div>
                  </div>
                </CardContent>
              </Card>

              {/* Document Enhancement Tools */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    Enhancement Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start rounded-xl">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Convert to ATS Format
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start rounded-xl">
                    <FileSearch className="w-4 h-4 mr-2" />
                    Grammar & Spell Check
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start rounded-xl">
                    <Target className="w-4 h-4 mr-2" />
                    Optimize Keywords
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start rounded-xl">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Enhance Impact Statements
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Manage Files Tab */}
          <TabsContent value="manage" className="space-y-6">
            <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center">
                      <FolderOpen className="w-4 h-4 text-white" />
                    </div>
                    Uploaded Files
                  </div>
                  <Badge variant="secondary">{uploadedFiles.length} files</Badge>
                </CardTitle>
                <CardDescription>Manage your uploaded documents and AI enhancements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="border border-slate-200 rounded-2xl p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-medium text-slate-800">{file.name}</h4>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span>{file.size.toFixed(1)} MB</span>
                              <span>{file.uploadedAt.toLocaleDateString()}</span>
                              <Badge 
                                className={
                                  file.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                  file.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                                  'bg-red-100 text-red-700'
                                }
                              >
                                {file.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        {file.aiScore && (
                          <div className="text-center">
                            <div className="text-2xl font-bold text-olive-600">{file.aiScore}</div>
                            <div className="text-xs text-slate-500">AI Score</div>
                          </div>
                        )}
                      </div>

                      {file.recommendations && (
                        <div className="bg-slate-50/50 rounded-xl p-3">
                          <h5 className="font-medium text-slate-800 mb-2 text-sm">AI Recommendations:</h5>
                          <ul className="space-y-1">
                            {file.recommendations.map((rec, index) => (
                              <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                                <span className="text-olive-500 mt-1">•</span>
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => useInResume(file)}
                          className="bg-olive-600 text-white rounded-xl"
                        >
                          <Send className="w-4 h-4 mr-1" />
                          Use in Resume
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => downloadOptimized(file)}
                          className="rounded-xl"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download Optimized
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-xl">
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-xl">
                          <Archive className="w-4 h-4 mr-1" />
                          Archive
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => deleteFile(file.id)}
                          className="rounded-xl text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Skill Analysis */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-white" />
                    </div>
                    Skill Insights
                  </CardTitle>
                  <CardDescription>From certificates and uploaded documents</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Technical Skills</span>
                      <Badge>8 detected</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Node.js', 'TypeScript', 'AWS', 'Python', 'Docker', 'PostgreSQL', 'Git'].map(skill => (
                        <Badge key={skill} className="bg-olive-100 text-olive-700">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Certifications</span>
                      <Badge>3 found</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span>AWS Solutions Architect</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-blue-500" />
                        <span>React Developer Certification</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-green-500" />
                        <span>Agile Project Management</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* One-Click Actions */}
              <Card className="bg-white/75 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    Quick Actions
                  </CardTitle>
                  <CardDescription>One-click resume generation and optimization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl h-12">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    One-Click Resume Rebuild
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <Target className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Job Match Score</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col items-center gap-2 rounded-2xl">
                      <Download className="w-6 h-6 text-slate-600" />
                      <span className="text-sm">Export Optimized</span>
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-olive-50 to-olive-100 rounded-2xl border border-olive-200/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-olive-800">Resume Similarity</span>
                      <span className="text-2xl font-bold text-olive-600">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                    <p className="text-sm text-olive-700 mt-2">Excellent match with target job description</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}