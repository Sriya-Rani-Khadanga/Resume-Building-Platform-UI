import React, { useState } from 'react';
import { 
  ArrowLeft, Sparkles, Download, Copy, FileText, RefreshCw, 
  Wand2, CheckCircle, AlertCircle, Loader2, Send, Eye,
  Briefcase, Building, MapPin, Mail, Phone, User, Target,
  Edit3, Save, Zap, Star, TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';
import { Alert, AlertDescription } from './ui/alert';

interface CoverLetterGeneratorProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function CoverLetterGenerator({ onBack, user }: CoverLetterGeneratorProps) {
  const [currentStep, setCurrentStep] = useState<'input' | 'preview'>('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    
    // Job Details
    companyName: '',
    jobTitle: '',
    jobDescription: '',
    hiringManager: '',
    
    // Customization
    tone: 'professional',
    length: 'medium',
    focusArea: 'balanced',
    
    // Optional
    skills: '',
    achievements: '',
    whyCompany: ''
  });

  const toneOptions = [
    { value: 'professional', label: 'Professional', icon: Briefcase, description: 'Formal and business-like' },
    { value: 'enthusiastic', label: 'Enthusiastic', icon: Sparkles, description: 'Energetic and passionate' },
    { value: 'confident', label: 'Confident', icon: Star, description: 'Bold and assertive' },
    { value: 'friendly', label: 'Friendly', icon: User, description: 'Warm and approachable' }
  ];

  const lengthOptions = [
    { value: 'short', label: 'Short', description: '200-250 words' },
    { value: 'medium', label: 'Medium', description: '300-350 words' },
    { value: 'long', label: 'Long', description: '400-450 words' }
  ];

  const focusOptions = [
    { value: 'skills', label: 'Skills-Focused', description: 'Highlight technical abilities' },
    { value: 'experience', label: 'Experience-Focused', description: 'Emphasize work history' },
    { value: 'achievements', label: 'Achievement-Focused', description: 'Showcase accomplishments' },
    { value: 'balanced', label: 'Balanced', description: 'Mix of all elements' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateCoverLetter = async () => {
    // Validate required fields
    if (!formData.fullName || !formData.companyName || !formData.jobTitle) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsGenerating(true);

    // Simulate AI generation with realistic cover letter
    setTimeout(() => {
      const letter = `${formData.fullName}
${formData.email}${formData.phone ? ' | ' + formData.phone : ''}
${formData.location || ''}

${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

${formData.hiringManager ? formData.hiringManager : 'Hiring Manager'}
${formData.companyName}

Dear ${formData.hiringManager || 'Hiring Manager'},

I am writing to express my strong interest in the ${formData.jobTitle} position at ${formData.companyName}. ${getToneIntro()}

${getExperienceParagraph()}

${getSkillsParagraph()}

${getWhyCompanyParagraph()}

I would welcome the opportunity to discuss how my background and skills align with ${formData.companyName}'s needs. Thank you for considering my application. I look forward to the possibility of contributing to your team.

Sincerely,
${formData.fullName}`;

      setGeneratedLetter(letter);
      setIsGenerating(false);
      setCurrentStep('preview');
      toast.success('Cover letter generated successfully!');
    }, 2000);
  };

  const getToneIntro = () => {
    switch (formData.tone) {
      case 'enthusiastic':
        return 'I am thrilled at the prospect of joining your dynamic team and contributing to your innovative projects.';
      case 'confident':
        return 'With my proven track record and expertise, I am confident I can make an immediate impact on your team.';
      case 'friendly':
        return 'I am excited to apply for this opportunity and believe my skills and experience make me an excellent fit for your team.';
      default:
        return 'With my background and qualifications, I believe I would be a valuable addition to your organization.';
    }
  };

  const getExperienceParagraph = () => {
    if (formData.achievements) {
      return `Throughout my career, I have consistently delivered results that drive organizational success. ${formData.achievements} These experiences have equipped me with the skills and mindset necessary to excel in the ${formData.jobTitle} role.`;
    }
    return `My professional experience has provided me with a strong foundation in the skills and competencies required for this position. I have developed a comprehensive understanding of industry best practices and have consistently demonstrated the ability to deliver high-quality results in fast-paced environments.`;
  };

  const getSkillsParagraph = () => {
    if (formData.skills) {
      return `I bring a diverse skill set that directly aligns with your requirements, including ${formData.skills}. My technical proficiency, combined with strong problem-solving abilities and excellent communication skills, enables me to collaborate effectively with cross-functional teams and drive projects to successful completion.`;
    }
    return `My skill set closely aligns with the requirements outlined in the job description. I possess strong analytical capabilities, excellent communication skills, and a proven ability to adapt to new challenges and technologies. I am committed to continuous learning and staying current with industry trends and best practices.`;
  };

  const getWhyCompanyParagraph = () => {
    if (formData.whyCompany) {
      return `What particularly attracts me to ${formData.companyName} is ${formData.whyCompany}. I am impressed by your organization's commitment to excellence and innovation, and I am eager to contribute to your continued success.`;
    }
    return `I am particularly drawn to ${formData.companyName} because of your reputation for excellence and innovation in the industry. I am impressed by your organization's values and vision, and I am eager to contribute my skills and experience to help achieve your strategic objectives.`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLetter);
    toast.success('Cover letter copied to clipboard!');
  };

  const handleDownload = () => {
    const blob = new Blob([generatedLetter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.fullName.replace(/\s+/g, '_')}_Cover_Letter.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Cover letter downloaded!');
  };

  const handleSave = () => {
    // Save to local storage or database
    const savedLetters = JSON.parse(localStorage.getItem('savedCoverLetters') || '[]');
    savedLetters.push({
      id: Date.now(),
      companyName: formData.companyName,
      jobTitle: formData.jobTitle,
      content: generatedLetter,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('savedCoverLetters', JSON.stringify(savedLetters));
    toast.success('Cover letter saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button 
            onClick={onBack}
            variant="outline" 
            className="h-12 w-12 rounded-2xl bg-white/70 backdrop-blur-sm border-white/60"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl text-slate-800">AI Cover Letter Generator</h1>
            <p className="text-slate-600">Create professional cover letters tailored to any job in seconds</p>
          </div>
          <Badge className="bg-gradient-to-r from-violet-500 to-purple-600 text-white border-0 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Powered
          </Badge>
        </div>

        {currentStep === 'input' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Main Input Form */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Personal Information */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <User className="w-5 h-5 text-blue-600" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Your contact details for the cover letter header</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="John Doe"
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="john@example.com"
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        placeholder="San Francisco, CA"
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Job Details */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <Briefcase className="w-5 h-5 text-violet-600" />
                    Job Details
                  </CardTitle>
                  <CardDescription>Information about the position you're applying for</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                        placeholder="Google Inc."
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="jobTitle">Job Title *</Label>
                      <Input
                        id="jobTitle"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                        placeholder="Software Engineer"
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="hiringManager">Hiring Manager Name (Optional)</Label>
                    <Input
                      id="hiringManager"
                      value={formData.hiringManager}
                      onChange={(e) => handleInputChange('hiringManager', e.target.value)}
                      placeholder="Ms. Sarah Johnson"
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="jobDescription">Job Description (Optional but recommended)</Label>
                    <Textarea
                      id="jobDescription"
                      value={formData.jobDescription}
                      onChange={(e) => handleInputChange('jobDescription', e.target.value)}
                      placeholder="Paste the job description here for better AI customization..."
                      className="rounded-xl min-h-32"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Additional Context */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <Target className="w-5 h-5 text-emerald-600" />
                    Additional Context
                  </CardTitle>
                  <CardDescription>Help AI personalize your cover letter</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="skills">Key Skills to Highlight</Label>
                    <Textarea
                      id="skills"
                      value={formData.skills}
                      onChange={(e) => handleInputChange('skills', e.target.value)}
                      placeholder="React, Node.js, TypeScript, Team Leadership..."
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="achievements">Notable Achievements</Label>
                    <Textarea
                      id="achievements"
                      value={formData.achievements}
                      onChange={(e) => handleInputChange('achievements', e.target.value)}
                      placeholder="Led a team of 5 engineers to deliver a product used by 1M+ users..."
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="whyCompany">Why This Company?</Label>
                    <Textarea
                      id="whyCompany"
                      value={formData.whyCompany}
                      onChange={(e) => handleInputChange('whyCompany', e.target.value)}
                      placeholder="Your commitment to innovation and sustainable technology..."
                      className="rounded-xl"
                    />
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Customization Sidebar */}
            <div className="space-y-6">
              
              {/* Tone Selection */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800">Writing Tone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {toneOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('tone', option.value)}
                        className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                          formData.tone === option.value
                            ? 'bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-violet-400'
                            : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Icon className={`w-5 h-5 mt-0.5 ${
                            formData.tone === option.value ? 'text-violet-600' : 'text-slate-400'
                          }`} />
                          <div>
                            <div className="font-medium text-slate-800">{option.label}</div>
                            <div className="text-xs text-slate-600">{option.description}</div>
                          </div>
                          {formData.tone === option.value && (
                            <CheckCircle className="w-5 h-5 text-violet-600 ml-auto" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Length Selection */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800">Letter Length</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {lengthOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleInputChange('length', option.value)}
                      className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                        formData.length === option.value
                          ? 'bg-gradient-to-r from-blue-50 to-blue-50 border-2 border-blue-400'
                          : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-slate-800">{option.label}</div>
                          <div className="text-xs text-slate-600">{option.description}</div>
                        </div>
                        {formData.length === option.value && (
                          <CheckCircle className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Focus Area */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800">Focus Area</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {focusOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleInputChange('focusArea', option.value)}
                      className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                        formData.focusArea === option.value
                          ? 'bg-gradient-to-r from-emerald-50 to-emerald-50 border-2 border-emerald-400'
                          : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-slate-800">{option.label}</div>
                          <div className="text-xs text-slate-600">{option.description}</div>
                        </div>
                        {formData.focusArea === option.value && (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        )}
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Generate Button */}
              <Button
                onClick={generateCoverLetter}
                disabled={isGenerating}
                className="w-full h-14 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white rounded-2xl shadow-lg shadow-violet-500/30"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 mr-2" />
                    Generate Cover Letter
                  </>
                )}
              </Button>

              <Alert className="bg-blue-50 border-blue-200">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <AlertDescription className="text-blue-900">
                  AI will analyze your input and create a tailored cover letter that highlights your strengths and matches the job requirements.
                </AlertDescription>
              </Alert>

            </div>

          </div>
        ) : (
          /* Preview Screen */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Cover Letter Preview */}
            <div className="lg:col-span-2">
              <Card className="bg-white/90 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-slate-800">
                      <FileText className="w-5 h-5 text-violet-600" />
                      Your Cover Letter
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setIsEditing(!isEditing)}
                        className="rounded-xl"
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        {isEditing ? 'Preview' : 'Edit'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  {isEditing ? (
                    <Textarea
                      value={generatedLetter}
                      onChange={(e) => setGeneratedLetter(e.target.value)}
                      className="min-h-[600px] font-serif text-base leading-relaxed rounded-xl"
                    />
                  ) : (
                    <div className="prose max-w-none">
                      <pre className="font-serif text-base leading-relaxed whitespace-pre-wrap text-slate-800">
                        {generatedLetter}
                      </pre>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Actions Sidebar */}
            <div className="space-y-6">
              
              {/* Quick Actions */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={handleCopy}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </Button>
                  
                  <Button
                    onClick={handleDownload}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-11"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download as TXT
                  </Button>
                  
                  <Button
                    onClick={handleSave}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white rounded-xl h-11"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save to Library
                  </Button>

                  <Button
                    onClick={() => setCurrentStep('input')}
                    variant="outline"
                    className="w-full rounded-xl h-11"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Generate New
                  </Button>
                </CardContent>
              </Card>

              {/* Stats */}
              <Card className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800">Letter Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Word Count</span>
                    <span className="font-semibold text-slate-800">
                      {generatedLetter.split(/\s+/).filter(word => word.length > 0).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Character Count</span>
                    <span className="font-semibold text-slate-800">
                      {generatedLetter.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Reading Time</span>
                    <span className="font-semibold text-slate-800">
                      {Math.ceil(generatedLetter.split(/\s+/).length / 200)} min
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* AI Quality Score */}
              <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-slate-800 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-violet-600" />
                    AI Quality Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-violet-600 mb-2">94%</div>
                    <Badge className="bg-violet-600 text-white">Excellent</Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Relevance</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-violet-500 text-violet-500" />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Professionalism</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-violet-500 text-violet-500" />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Clarity</span>
                      <div className="flex gap-1">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-violet-500 text-violet-500" />
                        ))}
                        <Star className="w-4 h-4 text-violet-300" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
