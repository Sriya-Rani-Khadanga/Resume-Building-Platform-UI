import React, { useState } from 'react';
import { 
  FileText, Sparkles, Download, Copy, RefreshCw, Building, MapPin, 
  Edit3, Wand2, Target, Lightbulb, CheckCircle, AlertTriangle,
  ArrowRight, MessageSquare, Zap, Users, TrendingUp, Globe, Clock, Eye
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface EnhancedCoverLetterGeneratorProps {
  resumeData: any;
  onBack?: () => void;
}

export function EnhancedCoverLetterGenerator({ resumeData, onBack }: EnhancedCoverLetterGeneratorProps) {
  const [jobInfo, setJobInfo] = useState({
    company: '',
    position: '',
    jobDescription: '',
    hiringManager: '',
    source: '',
    industry: '',
    companySize: '',
    location: ''
  });
  
  const [tone, setTone] = useState('professional');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [refinementRequest, setRefinementRequest] = useState('');
  const [letterHistory, setLetterHistory] = useState<string[]>([]);
  const [currentVersion, setCurrentVersion] = useState(0);
  const [activeTab, setActiveTab] = useState('generator');

  // Industry categories for multi-talented approach
  const industries = [
    { value: 'technology', label: 'Technology & Software', icon: '💻' },
    { value: 'healthcare', label: 'Healthcare & Medical', icon: '🏥' },
    { value: 'finance', label: 'Finance & Banking', icon: '💰' },
    { value: 'education', label: 'Education & Academia', icon: '🎓' },
    { value: 'marketing', label: 'Marketing & Advertising', icon: '📱' },
    { value: 'sales', label: 'Sales & Business Development', icon: '💼' },
    { value: 'manufacturing', label: 'Manufacturing & Operations', icon: '🏭' },
    { value: 'retail', label: 'Retail & E-commerce', icon: '🛒' },
    { value: 'consulting', label: 'Consulting & Strategy', icon: '📊' },
    { value: 'nonprofit', label: 'Non-profit & Social Impact', icon: '🌍' },
    { value: 'government', label: 'Government & Public Sector', icon: '🏛️' },
    { value: 'creative', label: 'Creative & Design', icon: '🎨' },
    { value: 'hospitality', label: 'Hospitality & Tourism', icon: '🏨' },
    { value: 'legal', label: 'Legal & Law', icon: '⚖️' },
    { value: 'energy', label: 'Energy & Environment', icon: '⚡' },
    { value: 'other', label: 'Other Industry', icon: '🌟' }
  ];

  const companySizes = [
    { value: 'startup', label: 'Startup (1-50 employees)' },
    { value: 'small', label: 'Small Company (51-200 employees)' },
    { value: 'medium', label: 'Medium Company (201-1000 employees)' },
    { value: 'large', label: 'Large Company (1000+ employees)' },
    { value: 'enterprise', label: 'Enterprise/Fortune 500' }
  ];

  const toneOptions = [
    { value: 'professional', label: 'Professional', description: 'Formal and business-appropriate' },
    { value: 'enthusiastic', label: 'Enthusiastic', description: 'Energetic and passionate' },
    { value: 'creative', label: 'Creative', description: 'Original and innovative' },
    { value: 'conversational', label: 'Conversational', description: 'Friendly and approachable' },
    { value: 'authoritative', label: 'Authoritative', description: 'Confident and expert' },
    { value: 'warm', label: 'Warm', description: 'Personal and engaging' }
  ];

  // AI refinement suggestions
  const commonRefinements = [
    'Make it more specific to the job requirements',
    'Add more quantifiable achievements',
    'Make it sound more enthusiastic',
    'Reduce the length by 20%',
    'Emphasize leadership experience',
    'Focus more on technical skills',
    'Add industry-specific keywords',
    'Make it more personal and authentic'
  ];

  // Helper functions for industry-specific content
  const getIndustryKeywords = (industry: string) => {
    const keywords: Record<string, string[]> = {
      technology: ['innovation', 'scalability', 'agile development', 'digital transformation'],
      healthcare: ['patient care', 'compliance', 'medical excellence', 'health outcomes'],
      finance: ['risk management', 'regulatory compliance', 'financial analysis', 'market trends'],
      education: ['student success', 'curriculum development', 'educational excellence', 'learning outcomes'],
      marketing: ['brand awareness', 'customer engagement', 'digital marketing', 'growth strategies'],
      sales: ['revenue growth', 'client relationships', 'market expansion', 'sales performance'],
      manufacturing: ['operational efficiency', 'quality control', 'process improvement', 'safety standards'],
      retail: ['customer experience', 'inventory management', 'sales optimization', 'brand loyalty'],
      consulting: ['strategic planning', 'business transformation', 'client solutions', 'expertise'],
      nonprofit: ['social impact', 'community engagement', 'mission-driven', 'positive change'],
      government: ['public service', 'policy implementation', 'civic engagement', 'transparency'],
      creative: ['creative vision', 'brand identity', 'artistic excellence', 'innovative design'],
      hospitality: ['guest experience', 'service excellence', 'hospitality standards', 'customer satisfaction'],
      legal: ['legal expertise', 'regulatory compliance', 'case management', 'legal research'],
      energy: ['sustainability', 'environmental impact', 'energy efficiency', 'green technology']
    };
    return keywords[industry] || ['excellence', 'innovation', 'growth', 'success'];
  };

  const getIndustryOpeningLine = (industry: string) => {
    const openings: Record<string, string> = {
      technology: 'As someone passionate about leveraging technology to solve complex problems,',
      healthcare: 'With a deep commitment to improving patient outcomes and healthcare delivery,',
      finance: 'Having built a strong foundation in financial analysis and market dynamics,',
      education: 'As an educator committed to fostering learning and student success,',
      marketing: 'With a proven track record in creating compelling brand experiences,',
      sales: 'As a results-driven professional with expertise in building client relationships,',
      manufacturing: 'With extensive experience in optimizing operations and ensuring quality,',
      retail: 'Having developed expertise in creating exceptional customer experiences,',
      consulting: 'As a strategic thinker with experience in driving business transformation,',
      nonprofit: 'With a passion for creating positive social impact,',
      government: 'Committed to serving the public interest and advancing civic goals,',
      creative: 'As a creative professional with a passion for innovative design,',
      hospitality: 'With a dedication to delivering exceptional guest experiences,',
      legal: 'Having developed strong expertise in legal research and case management,',
      energy: 'With a commitment to sustainable energy solutions and environmental stewardship,'
    };
    return openings[industry] || 'As a dedicated professional with diverse experience,';
  };

  const getExperienceDescription = () => {
    const experience = resumeData.experience?.length || 0;
    if (experience === 0) return 'a strong educational foundation and practical experience';
    if (experience === 1) return 'valuable professional experience';
    if (experience <= 3) return `over ${experience} years of progressive experience`;
    return `${experience}+ years of comprehensive experience`;
  };

  const generateCoverLetter = async () => {
    if (!jobInfo.company || !jobInfo.position) {
      alert('Please fill in at least the company name and position title.');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation with industry-specific content
    setTimeout(() => {
      const industryKeywords = getIndustryKeywords(jobInfo.industry);
      
      const letter = `Dear ${jobInfo.hiringManager || 'Hiring Manager'},

I am writing to express my strong interest in the ${jobInfo.position} position at ${jobInfo.company}. ${getIndustryOpeningLine(jobInfo.industry)} With ${getExperienceDescription()}, I am excited about the opportunity to contribute to your organization's success.

In my previous role${resumeData.experience?.[0] ? ` as ${resumeData.experience[0].position} at ${resumeData.experience[0].company}` : ''}, I successfully ${resumeData.experience?.[0]?.achievements?.[0] || 'contributed to team objectives and delivered measurable results'}. This experience has equipped me with the skills and knowledge necessary to excel in this role.

Key qualifications that make me an ideal candidate include:

• Expertise in ${resumeData.skills?.technical?.length > 0 ? resumeData.skills.technical.slice(0, 3).map(s => typeof s === 'object' ? s.name : s).join(', ') : industryKeywords.slice(0, 3).join(', ')}
• ${resumeData.experience?.[0]?.achievements?.[1] || 'Proven track record of delivering high-quality results and exceeding expectations'}
• Strong ${resumeData.skills?.soft?.length > 0 ? resumeData.skills.soft.slice(0, 2).map(s => typeof s === 'object' ? s.name : s).join(' and ').toLowerCase() : 'communication and leadership'} skills
• Experience with ${industryKeywords[0]} and ${industryKeywords[1]} in professional settings

I am particularly drawn to ${jobInfo.company} because of ${jobInfo.company ? 'your innovative approach and commitment to excellence' : 'your reputation for innovation and quality'}. ${jobInfo.source ? `Learning about this opportunity through ${jobInfo.source} reinforced my interest in joining your team. ` : ''}I believe my passion for ${industryKeywords[0]} aligns perfectly with your company's values and mission.

I would welcome the opportunity to discuss how my background and expertise can contribute to ${jobInfo.company}'s continued success. Thank you for considering my application. I look forward to hearing from you soon.

Best regards,
${resumeData.personalInfo?.fullName || '[Your Name]'}`;

      setGeneratedLetter(letter);
      setLetterHistory(prev => [...prev, letter]);
      setCurrentVersion(letterHistory.length);
      setIsGenerating(false);
    }, 2000);
  };

  const refineWithAI = async () => {
    if (!refinementRequest.trim() || !generatedLetter) return;
    
    setIsRefining(true);
    
    // Simulate AI refinement
    setTimeout(() => {
      let refinedLetter = generatedLetter;
      
      if (refinementRequest.toLowerCase().includes('shorter') || refinementRequest.toLowerCase().includes('concise')) {
        // Make it shorter
        refinedLetter = refinedLetter.replace(/\n\n/g, '\n').substring(0, generatedLetter.length * 0.8) + '\n\nBest regards,\n' + (resumeData.personalInfo?.fullName || '[Your Name]');
      } else if (refinementRequest.toLowerCase().includes('enthusiastic') || refinementRequest.toLowerCase().includes('passionate')) {
        // Add more enthusiastic language
        refinedLetter = refinedLetter.replace('I am writing to express my strong interest', 'I am thrilled to express my passionate interest');
        refinedLetter = refinedLetter.replace('I would welcome the opportunity', 'I would be absolutely delighted for the opportunity');
      } else if (refinementRequest.toLowerCase().includes('technical') || refinementRequest.toLowerCase().includes('skills')) {
        // Emphasize technical skills
        refinedLetter = refinedLetter.replace(
          'Key qualifications that make me an ideal candidate',
          'My technical expertise and key qualifications that make me an exceptional candidate'
        );
      } else {
        // Generic refinement - add some improvements
        refinedLetter = refinedLetter.replace('strong interest', 'keen interest and enthusiasm');
        refinedLetter = refinedLetter.replace('contribute to', 'make a meaningful contribution to');
      }
      
      setGeneratedLetter(refinedLetter);
      setLetterHistory(prev => [...prev, refinedLetter]);
      setCurrentVersion(letterHistory.length);
      setRefinementRequest('');
      setIsRefining(false);
    }, 1500);
  };

  const downloadCoverLetter = () => {
    const blob = new Blob([generatedLetter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Cover_Letter_${jobInfo.company?.replace(/\s+/g, '_') || 'Company'}_${jobInfo.position?.replace(/\s+/g, '_') || 'Position'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter).then(() => {
      alert('Cover letter copied to clipboard!');
    });
  };

  const restoreVersion = (index: number) => {
    setGeneratedLetter(letterHistory[index]);
    setCurrentVersion(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-cream-50 to-orange-25 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-slate-800 mb-2">AI Cover Letter Generator</h1>
            <p className="text-slate-600">Create personalized cover letters for any industry with AI refinement</p>
          </div>
          
          {onBack && (
            <Button
              variant="outline"
              onClick={onBack}
              className="h-12 px-4 rounded-2xl border-slate-200/50 bg-white/50 backdrop-blur-sm hover:bg-white/70"
            >
              ← Back to Dashboard
            </Button>
          )}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/70 backdrop-blur-lg rounded-2xl p-1">
            <TabsTrigger value="generator" className="rounded-xl">Letter Generator</TabsTrigger>
            <TabsTrigger value="refine" className="rounded-xl">AI Refinement</TabsTrigger>
            <TabsTrigger value="history" className="rounded-xl">Version History</TabsTrigger>
          </TabsList>

          {/* Generator Tab */}
          <TabsContent value="generator" className="space-y-6">
            
            {/* Job Information Form */}
            <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5 text-olive-600" />
                  Job Information
                </CardTitle>
                <CardDescription>Tell us about the position you're applying for</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Industry Selection */}
                <div className="space-y-2">
                  <label className="text-slate-700 text-sm font-medium">Industry</label>
                  <Select value={jobInfo.industry} onValueChange={(value) => setJobInfo({...jobInfo, industry: value})}>
                    <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white/70">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {industries.map((industry) => (
                        <SelectItem key={industry.value} value={industry.value}>
                          <div className="flex items-center gap-2">
                            <span>{industry.icon}</span>
                            <span>{industry.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-slate-700 text-sm font-medium">Company Name *</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="e.g., Google, local restaurant, non-profit org"
                        value={jobInfo.company}
                        onChange={(e) => setJobInfo({...jobInfo, company: e.target.value})}
                        className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-slate-700 text-sm font-medium">Position Title *</label>
                    <Input
                      placeholder="e.g., Software Engineer, Teacher, Sales Rep"
                      value={jobInfo.position}
                      onChange={(e) => setJobInfo({...jobInfo, position: e.target.value})}
                      className="h-12 rounded-2xl border-slate-200 bg-white/70"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-700 text-sm font-medium">Company Size</label>
                    <Select value={jobInfo.companySize} onValueChange={(value) => setJobInfo({...jobInfo, companySize: value})}>
                      <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white/70">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                      <SelectContent>
                        {companySizes.map((size) => (
                          <SelectItem key={size.value} value={size.value}>
                            {size.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-slate-700 text-sm font-medium">Hiring Manager Name</label>
                    <Input
                      placeholder="John Smith (if known)"
                      value={jobInfo.hiringManager}
                      onChange={(e) => setJobInfo({...jobInfo, hiringManager: e.target.value})}
                      className="h-12 rounded-2xl border-slate-200 bg-white/70"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-slate-700 text-sm font-medium">Job Description (Key Requirements)</label>
                  <Textarea
                    placeholder="Paste key requirements and responsibilities from the job posting..."
                    value={jobInfo.jobDescription}
                    onChange={(e) => setJobInfo({...jobInfo, jobDescription: e.target.value})}
                    className="min-h-32 rounded-2xl border-slate-200 bg-white/70"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tone & Style Selection */}
            <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-600" />
                  Writing Style
                </CardTitle>
                <CardDescription>Choose the tone that best fits the role and company culture</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {toneOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTone(option.value)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 ${
                        tone === option.value 
                          ? 'border-olive-400 bg-olive-50 shadow-md' 
                          : 'border-slate-200 bg-white/50 hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="font-medium text-slate-800">{option.label}</div>
                      <div className="text-sm text-slate-600 mt-1">{option.description}</div>
                      {tone === option.value && (
                        <div className="mt-2">
                          <CheckCircle className="w-4 h-4 text-olive-600" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                
                <Button
                  onClick={generateCoverLetter}
                  disabled={isGenerating || !jobInfo.company || !jobInfo.position}
                  className="w-full h-14 bg-gradient-to-r from-olive-500 to-olive-600 hover:from-olive-600 hover:to-olive-700 text-white rounded-2xl disabled:opacity-50 text-lg"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-6 h-6 mr-3 animate-spin" />
                      Generating Your Perfect Cover Letter...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-6 h-6 mr-3" />
                      Generate AI Cover Letter
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Cover Letter */}
            {generatedLetter && (
              <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
                <CardHeader>
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-green-600" />
                      Your Generated Cover Letter
                      <Badge className="bg-green-100 text-green-700">Version {currentVersion + 1}</Badge>
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyToClipboard}
                        className="rounded-xl"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadCoverLetter}
                        className="rounded-xl"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        onClick={generateCoverLetter}
                        className="bg-olive-500 hover:bg-olive-600 text-white rounded-xl"
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Regenerate
                      </Button>
                    </div>
                  </div>
                  <CardDescription>Switch to "AI Refinement" tab to improve this letter further</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                    <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans leading-relaxed">
                      {generatedLetter}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* AI Refinement Tab */}
          <TabsContent value="refine" className="space-y-6">
            {!generatedLetter ? (
              <Card className="bg-orange-50 border-orange-200 rounded-3xl">
                <CardContent className="p-8 text-center">
                  <Lightbulb className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-lg text-orange-800 mb-2">Generate a Letter First</h3>
                  <p className="text-orange-600">Go to the "Letter Generator" tab to create your initial cover letter, then come back here to refine it with AI.</p>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* AI Refinement Controls */}
                <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-blue-600" />
                      AI Refinement Assistant
                    </CardTitle>
                    <CardDescription>Tell the AI how you'd like to improve your cover letter</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    
                    {/* Quick Refinement Options */}
                    <div>
                      <label className="text-slate-700 text-sm font-medium mb-3 block">Quick Refinements</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {commonRefinements.map((refinement, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => setRefinementRequest(refinement)}
                            className="h-auto p-3 text-xs rounded-xl text-left whitespace-normal justify-start"
                          >
                            {refinement}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Refinement Input */}
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm font-medium">Custom Refinement Request</label>
                      <Textarea
                        placeholder="e.g., 'Make it sound more enthusiastic and add specific metrics from my experience' or 'Focus more on my leadership skills and reduce technical jargon'"
                        value={refinementRequest}
                        onChange={(e) => setRefinementRequest(e.target.value)}
                        className="min-h-24 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>

                    <Button
                      onClick={refineWithAI}
                      disabled={isRefining || !refinementRequest.trim()}
                      className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-2xl disabled:opacity-50"
                    >
                      {isRefining ? (
                        <>
                          <Zap className="w-5 h-5 mr-2 animate-pulse" />
                          AI is refining your letter...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-5 h-5 mr-2" />
                          Refine with AI
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                {/* Current Letter Preview */}
                <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5 text-green-600" />
                      Current Letter (Version {currentVersion + 1})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans leading-relaxed">
                        {generatedLetter}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Version History Tab */}
          <TabsContent value="history" className="space-y-6">
            {letterHistory.length === 0 ? (
              <Card className="bg-slate-50 border-slate-200 rounded-3xl">
                <CardContent className="p-8 text-center">
                  <Clock className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg text-slate-600 mb-2">No Versions Yet</h3>
                  <p className="text-slate-500">Generate your first cover letter to start building version history.</p>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white/70 backdrop-blur-lg shadow-xl border border-white/50 rounded-3xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    Version History
                  </CardTitle>
                  <CardDescription>
                    {letterHistory.length} version{letterHistory.length !== 1 ? 's' : ''} saved
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {letterHistory.map((letter, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                        index === currentVersion 
                          ? 'border-olive-400 bg-olive-50' 
                          : 'border-slate-200 bg-white/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge variant={index === currentVersion ? "default" : "outline"}>
                            Version {index + 1}
                          </Badge>
                          {index === currentVersion && (
                            <Badge className="bg-green-100 text-green-700">Current</Badge>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {index !== currentVersion && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => restoreVersion(index)}
                              className="h-8 px-3 text-xs rounded-xl"
                            >
                              <ArrowRight className="w-3 h-3 mr-1" />
                              Use This
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-200 max-h-32 overflow-y-auto">
                        <pre className="whitespace-pre-wrap text-xs text-slate-600 font-sans leading-relaxed">
                          {letter.substring(0, 200)}...
                        </pre>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Pro Tips Card */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 rounded-3xl">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg text-blue-800 mb-3">Pro Tips for Any Industry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-blue-700">Universal Best Practices:</h4>
                    <ul className="text-sm text-blue-600 space-y-1">
                      <li>• Research the company thoroughly</li>
                      <li>• Quantify your achievements with numbers</li>
                      <li>• Address the hiring manager by name</li>
                      <li>• Keep it to one page maximum</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-blue-700">AI Refinement Tips:</h4>
                    <ul className="text-sm text-blue-600 space-y-1">
                      <li>• Be specific about what you want to change</li>
                      <li>• Try different versions for different companies</li>
                      <li>• Use industry keywords from job postings</li>
                      <li>• Always proofread the final version</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}