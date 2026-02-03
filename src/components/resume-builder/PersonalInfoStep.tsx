import React, { useState, useRef, useCallback } from 'react';
import { User, MapPin, Mail, Phone, Linkedin, Globe, Sparkles, Download, Mic, MicOff, Play, Pause, Square } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

interface PersonalInfoStepProps {
  data: PersonalInfo;
  onUpdate: (data: PersonalInfo) => void;
}

export function PersonalInfoStep({ data, onUpdate }: PersonalInfoStepProps) {
  const [linkedinImporting, setLinkedinImporting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const recordingRef = useRef<number | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onUpdate({
      ...data,
      [field]: value
    });
  };

  const handleLinkedInImport = async () => {
    setLinkedinImporting(true);
    
    // Simulate LinkedIn import
    setTimeout(() => {
      onUpdate({
        ...data,
        fullName: 'Alex Johnson',
        email: 'alex.johnson@email.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        linkedin: 'linkedin.com/in/alexjohnson',
        portfolio: 'alexjohnson.dev',
        summary: 'Passionate software engineer with 3+ years of experience building scalable web applications. Expertise in React, Node.js, and cloud technologies. Strong problem-solving skills and collaborative team player.'
      });
      setLinkedinImporting(false);
    }, 2000);
  };

  const summaryTemplates = [
    "Passionate [ROLE] with [X] years of experience in [INDUSTRY]. Expert in [SKILLS]. Proven track record of [ACHIEVEMENT].",
    "Results-driven [ROLE] specializing in [SPECIALTY]. Strong background in [SKILLS] with experience [CONTEXT].",
    "Detail-oriented [ROLE] with expertise in [SKILLS]. Committed to delivering high-quality solutions and driving [OUTCOME]."
  ];

  const applySummaryTemplate = (template: string) => {
    handleInputChange('summary', template);
  };

  // Voice Recording Functions
  const startRecording = useCallback(() => {
    setIsRecording(true);
    setIsPaused(false);
    setRecordingTime(0);
    
    recordingRef.current = window.setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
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
    
    // Simulate AI transcription and apply to summary
    setTimeout(() => {
      const transcript = "I'm a passionate software engineer with 5 years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies. I have a proven track record of leading development teams and delivering high-quality solutions that improve user experience and business outcomes.";
      setVoiceTranscript(transcript);
      handleInputChange('summary', transcript);
    }, 2000);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl text-slate-800 mb-2">Personal Information</h3>
          <p className="text-slate-600">Let's start with your basic details and professional summary</p>
        </div>
        
        <Button
          onClick={handleLinkedInImport}
          disabled={linkedinImporting}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
        >
          <Linkedin className="w-4 h-4 mr-2" />
          {linkedinImporting ? 'Importing...' : 'Import from LinkedIn'}
        </Button>
      </div>

      {/* Contact Information */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <h4 className="text-lg text-slate-800 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-600" />
          Contact Details
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Full Name *</label>
            <Input
              placeholder="John Doe"
              value={data.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="h-12 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="email"
                placeholder="john@example.com"
                value={data.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="+1 (555) 123-4567"
                value={data.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="City, State"
                value={data.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">LinkedIn Profile</label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="linkedin.com/in/yourprofile"
                value={data.linkedin}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Portfolio Website</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="yourwebsite.com"
                value={data.portfolio}
                onChange={(e) => handleInputChange('portfolio', e.target.value)}
                className="h-12 pl-10 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Professional Summary */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            Professional Summary
          </h4>
          
          <div className="flex gap-2">
            {/* Voice Input Button */}
            {!isRecording ? (
              <Button
                onClick={startRecording}
                variant="outline"
                size="sm"
                className="text-red-600 border-red-200 hover:bg-red-50 rounded-xl"
              >
                <Mic className="w-4 h-4 mr-2" />
                Voice Input
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={pauseRecording}
                  variant="outline"
                  size="sm"
                  className="text-blue-600 border-blue-200 hover:bg-blue-50 rounded-xl"
                >
                  {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                  {isPaused ? 'Resume' : 'Pause'}
                </Button>
                <Button
                  onClick={stopRecording}
                  variant="outline"
                  size="sm"
                  className="text-slate-600 border-slate-200 hover:bg-slate-50 rounded-xl"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop
                </Button>
              </div>
            )}
            
            <Button
              variant="outline"
              size="sm"
              className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 rounded-xl"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              AI Enhance
            </Button>
          </div>
        </div>

        {/* Voice Recording Status */}
        {isRecording && (
          <div className="mb-4 p-3 bg-red-50/80 border border-red-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-red-800">
                {isPaused ? 'Recording Paused' : 'Recording'} - {formatTime(recordingTime)}
              </span>
            </div>
            <p className="text-xs text-red-600 mt-1">
              Speak naturally about your professional experience and achievements
            </p>
          </div>
        )}
        
        <div className="space-y-4">
          <Textarea
            placeholder="Write a compelling professional summary that highlights your key strengths, experience, and career objectives..."
            value={data.summary}
            onChange={(e) => handleInputChange('summary', e.target.value)}
            className="min-h-24 rounded-2xl border-slate-200 bg-white/70 focus:ring-emerald-500 focus:border-emerald-500"
          />
          
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Quick Templates:</label>
            <div className="flex flex-wrap gap-2">
              {summaryTemplates.map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => applySummaryTemplate(template)}
                  className="text-xs rounded-xl border-slate-200 hover:bg-slate-50"
                >
                  Template {index + 1}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-4 bg-emerald-50 border-emerald-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-emerald-600 mt-0.5" />
          <div>
            <h5 className="text-emerald-800 mb-2">Pro Tips for Personal Information</h5>
            <ul className="text-sm text-emerald-700 space-y-1">
              <li>• Use a professional email address (avoid nicknames or numbers)</li>
              <li>• Include your LinkedIn profile URL to showcase your professional network</li>
              <li>• Keep your summary concise (2-3 sentences) but impactful</li>
              <li>• Mention your years of experience and key specializations</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}