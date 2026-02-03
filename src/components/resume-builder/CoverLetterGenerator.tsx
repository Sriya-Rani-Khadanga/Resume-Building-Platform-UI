import React, { useState } from 'react';
import { FileText, Sparkles, Download, Copy, RefreshCw, Building, MapPin } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface CoverLetterGeneratorProps {
  resumeData: any;
}

export function CoverLetterGenerator({ resumeData }: CoverLetterGeneratorProps) {
  const [jobInfo, setJobInfo] = useState({
    company: '',
    position: '',
    jobDescription: '',
    hiringManager: '',
    source: ''
  });
  const [tone, setTone] = useState('professional');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const toneOptions = [
    { value: 'professional', label: 'Professional' },
    { value: 'enthusiastic', label: 'Enthusiastic' },
    { value: 'creative', label: 'Creative' },
    { value: 'formal', label: 'Formal' },
    { value: 'conversational', label: 'Conversational' }
  ];

  const generateCoverLetter = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const letter = `Dear ${jobInfo.hiringManager || 'Hiring Manager'},

I am writing to express my strong interest in the ${jobInfo.position || 'Software Engineer'} position at ${jobInfo.company || '[Company Name]'}. With ${resumeData.experience?.length > 0 ? `over ${resumeData.experience.length} years` : 'extensive'} of experience in ${resumeData.skills?.technical?.length > 0 ? resumeData.skills.technical.slice(0, 3).map(s => s.name || s).join(', ') : 'software development'}, I am excited about the opportunity to contribute to your team's success.

In my previous role as ${resumeData.experience?.[0]?.position || 'Software Engineer'} at ${resumeData.experience?.[0]?.company || '[Previous Company]'}, I successfully ${resumeData.experience?.[0]?.achievements?.[0] || 'led multiple projects that improved system performance and user experience'}. This experience has prepared me well for the challenges and responsibilities outlined in your job posting.

Key qualifications that make me an ideal candidate for this position include:

• ${resumeData.skills?.technical?.length > 0 ? `Proficiency in ${resumeData.skills.technical.slice(0, 4).map(s => s.name || s).join(', ')}` : 'Strong technical skills in modern technologies'}
• ${resumeData.experience?.[0]?.achievements?.[1] || 'Proven track record of delivering high-quality software solutions'}
• ${resumeData.skills?.soft?.length > 0 ? `Excellent ${resumeData.skills.soft.slice(0, 2).map(s => s.name || s).join(' and ').toLowerCase()} abilities` : 'Strong communication and collaboration skills'}

I am particularly drawn to ${jobInfo.company || '[Company Name]'} because of ${jobInfo.company ? `your innovative approach to technology and commitment to excellence` : 'your reputation for innovation and technical excellence'}. I believe my passion for ${resumeData.personalInfo?.summary?.includes('passionate') ? resumeData.personalInfo.summary.split('passionate about ')[1]?.split('.')[0] || 'technology' : 'continuous learning and problem-solving'} aligns perfectly with your company's values and mission.

I would welcome the opportunity to discuss how my background and enthusiasm can contribute to your team's continued success. Thank you for considering my application. I look forward to hearing from you soon.

Best regards,
${resumeData.personalInfo?.fullName || '[Your Name]'}`;

      setGeneratedLetter(letter);
      setIsGenerating(false);
    }, 3000);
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
    navigator.clipboard.writeText(generatedLetter);
    // Could add a toast notification here
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl text-slate-800 mb-2">Cover Letter Generator</h3>
        <p className="text-slate-600">Create personalized cover letters that match your resume perfectly</p>
      </div>
      
      <div className="flex items-center gap-3">
        <FileText className="w-6 h-6 text-blue-600" />
        <div>
          <h4 className="text-lg text-slate-800">AI Cover Letter Generator</h4>
          <p className="text-sm text-slate-600">Generate personalized cover letters using your resume data</p>
        </div>
      </div>

      {/* Job Information Form */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <h5 className="text-slate-800 mb-4">Job Information</h5>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-slate-700 text-sm">Company Name *</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Google, Microsoft, etc."
                  value={jobInfo.company}
                  onChange={(e) => setJobInfo({...jobInfo, company: e.target.value})}
                  className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-slate-700 text-sm">Position Title *</label>
              <Input
                placeholder="Software Engineer, Product Manager, etc."
                value={jobInfo.position}
                onChange={(e) => setJobInfo({...jobInfo, position: e.target.value})}
                className="h-12 rounded-2xl border-slate-200 bg-white/70"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-slate-700 text-sm">Hiring Manager Name</label>
              <Input
                placeholder="John Smith (optional)"
                value={jobInfo.hiringManager}
                onChange={(e) => setJobInfo({...jobInfo, hiringManager: e.target.value})}
                className="h-12 rounded-2xl border-slate-200 bg-white/70"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-slate-700 text-sm">How did you find this job?</label>
              <Input
                placeholder="LinkedIn, company website, etc."
                value={jobInfo.source}
                onChange={(e) => setJobInfo({...jobInfo, source: e.target.value})}
                className="h-12 rounded-2xl border-slate-200 bg-white/70"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Job Description (Key Requirements)</label>
            <Textarea
              placeholder="Paste key requirements and responsibilities from the job posting..."
              value={jobInfo.jobDescription}
              onChange={(e) => setJobInfo({...jobInfo, jobDescription: e.target.value})}
              className="min-h-24 rounded-2xl border-slate-200 bg-white/70"
            />
          </div>
        </div>
      </Card>

      {/* Tone & Style Selection */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <h5 className="text-slate-800 mb-4">Writing Style</h5>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white/70">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {toneOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button
            onClick={generateCoverLetter}
            disabled={isGenerating || !jobInfo.company || !jobInfo.position}
            className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Generating Cover Letter...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Cover Letter
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Cover Letter */}
      {generatedLetter && (
        <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-slate-800">Generated Cover Letter</h5>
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
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 min-h-96">
            <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans leading-relaxed">
              {generatedLetter}
            </pre>
          </div>
        </Card>
      )}

      {/* Cover Letter Templates */}
      <Card className="p-6 bg-blue-50 border-blue-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h5 className="text-blue-800 mb-2">Cover Letter Best Practices</h5>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Keep it to one page (3-4 paragraphs maximum)</li>
              <li>• Address the hiring manager by name when possible</li>
              <li>• Mention specific achievements and quantify your impact</li>
              <li>• Show knowledge about the company and role</li>
              <li>• End with a strong call-to-action</li>
              <li>• Proofread carefully for grammar and spelling</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Quick Templates */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <h5 className="text-slate-800 mb-4">Quick Templates</h5>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-slate-200 rounded-2xl">
            <h6 className="text-slate-800 mb-2">Entry Level</h6>
            <p className="text-sm text-slate-600 mb-3">Perfect for recent graduates and first-time job seekers</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTone('enthusiastic');
                setJobInfo({...jobInfo, position: 'Entry Level Developer'});
              }}
              className="rounded-xl"
            >
              Use Template
            </Button>
          </div>
          
          <div className="p-4 border border-slate-200 rounded-2xl">
            <h6 className="text-slate-800 mb-2">Experienced Professional</h6>
            <p className="text-sm text-slate-600 mb-3">For professionals with 3+ years of experience</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTone('professional');
                setJobInfo({...jobInfo, position: 'Senior Developer'});
              }}
              className="rounded-xl"
            >
              Use Template
            </Button>
          </div>
          
          <div className="p-4 border border-slate-200 rounded-2xl">
            <h6 className="text-slate-800 mb-2">Career Change</h6>
            <p className="text-sm text-slate-600 mb-3">Transitioning to a new industry or role</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTone('conversational');
                setJobInfo({...jobInfo, position: 'Career Transition Role'});
              }}
              className="rounded-xl"
            >
              Use Template
            </Button>
          </div>
          
          <div className="p-4 border border-slate-200 rounded-2xl">
            <h6 className="text-slate-800 mb-2">Creative Role</h6>
            <p className="text-sm text-slate-600 mb-3">For design, marketing, and creative positions</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTone('creative');
                setJobInfo({...jobInfo, position: 'Creative Designer'});
              }}
              className="rounded-xl"
            >
              Use Template
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}