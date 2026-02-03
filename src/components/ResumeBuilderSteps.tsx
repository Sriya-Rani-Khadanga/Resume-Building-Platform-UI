import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, User, Briefcase, GraduationCap, Star, Download, Eye, Save, Clock, Palette, Bot, Mail, History, Zap, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Card } from './ui/card';
import { PersonalInfoStep } from './resume-builder/PersonalInfoStep';
import { ExperienceStep } from './resume-builder/ExperienceStep';
import { EducationStep } from './resume-builder/EducationStep';
import { SkillsStep } from './resume-builder/SkillsStep';
import { TemplateSelector } from './resume-builder/TemplateSelector';
import { LivePreview } from './resume-builder/LivePreview';
import { ContentAssistant } from './resume-builder/ContentAssistant';
import { EnhancedCoverLetterGenerator } from './resume-builder/EnhancedCoverLetterGenerator';
import { VersionHistory } from './resume-builder/VersionHistory';

interface ResumeBuilderStepsProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function ResumeBuilderSteps({ onBack, user, accessToken }: ResumeBuilderStepsProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [showPreview, setShowPreview] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: {
      technical: [],
      soft: [],
      languages: [],
      certifications: []
    },
    projects: [],
    achievements: []
  });

  const resumeFeatures = [
    { 
      id: 'personal-info', 
      title: 'Personal Information', 
      description: 'Add your contact details and professional summary',
      icon: User, 
      gradient: 'from-blue-500 to-cyan-500',
      category: 'Builder'
    },
    { 
      id: 'experience', 
      title: 'Work Experience', 
      description: 'Showcase your professional background and achievements',
      icon: Briefcase, 
      gradient: 'from-purple-500 to-pink-500',
      category: 'Builder'
    },
    { 
      id: 'education', 
      title: 'Education & Certifications', 
      description: 'Add your academic qualifications and certifications',
      icon: GraduationCap, 
      gradient: 'from-green-500 to-emerald-500',
      category: 'Builder'
    },
    { 
      id: 'skills', 
      title: 'Skills & Expertise', 
      description: 'Highlight your technical and soft skills',
      icon: Star, 
      gradient: 'from-yellow-500 to-orange-500',
      category: 'Builder'
    },
    { 
      id: 'templates', 
      title: 'Professional Templates', 
      description: 'Choose from 6 unique resume designs',
      icon: Palette, 
      gradient: 'from-indigo-500 to-purple-500',
      category: 'Design'
    },
    { 
      id: 'live-preview', 
      title: 'Live Preview', 
      description: 'See your resume as you build it',
      icon: Eye, 
      gradient: 'from-teal-500 to-cyan-500',
      category: 'Design'
    },
    { 
      id: 'ai-content', 
      title: 'AI Content Assistant', 
      description: 'Get AI-powered suggestions and content enhancement',
      icon: Bot, 
      gradient: 'from-violet-500 to-purple-500',
      category: 'AI Tools'
    },
    { 
      id: 'cover-letter', 
      title: 'Cover Letter Generator', 
      description: 'Create matching cover letters automatically',
      icon: Mail, 
      gradient: 'from-rose-500 to-pink-500',
      category: 'AI Tools'
    },
    { 
      id: 'version-history', 
      title: 'Version History', 
      description: 'Track changes and manage multiple versions',
      icon: History, 
      gradient: 'from-slate-500 to-gray-500',
      category: 'Management'
    },
    { 
      id: 'download-export', 
      title: 'Download & Export', 
      description: 'Export in multiple formats (PDF, HTML, DOCX)',
      icon: Download, 
      gradient: 'from-emerald-500 to-green-500',
      category: 'Export'
    }
  ];

  // Auto-save functionality
  useEffect(() => {
    if (autoSave) {
      const saveTimer = setTimeout(() => {
        setLastSaved(new Date());
      }, 3000);

      return () => clearTimeout(saveTimer);
    }
  }, [resumeData, autoSave]);

  const updateResumeData = (section: string, data: any) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const calculateProgress = () => {
    let completed = 0;
    if (resumeData.personalInfo.fullName && resumeData.personalInfo.email) completed += 20;
    if (resumeData.experience.length > 0) completed += 20;
    if (resumeData.education.length > 0) completed += 20;
    if (resumeData.skills.technical.length > 0) completed += 20;
    if (selectedTemplate) completed += 20;
    return completed;
  };

  const renderFeatureContent = (featureId: string) => {
    switch (featureId) {
      case 'personal-info':
        return (
          <PersonalInfoStep
            data={resumeData.personalInfo}
            onUpdate={(data) => updateResumeData('personalInfo', data)}
          />
        );
      case 'experience':
        return (
          <ExperienceStep
            data={resumeData.experience}
            onUpdate={(data) => updateResumeData('experience', data)}
          />
        );
      case 'education':
        return (
          <EducationStep
            data={resumeData.education}
            onUpdate={(data) => updateResumeData('education', data)}
          />
        );
      case 'skills':
        return (
          <SkillsStep
            data={resumeData.skills}
            onUpdate={(data) => updateResumeData('skills', data)}
          />
        );
      case 'templates':
        return (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateSelect={setSelectedTemplate}
            resumeData={resumeData}
          />
        );
      case 'live-preview':
        return (
          <LivePreview
            resumeData={resumeData}
            selectedTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />
        );
      case 'ai-content':
        return (
          <ContentAssistant
            resumeData={resumeData}
            onUpdate={setResumeData}
          />
        );
      case 'cover-letter':
        return (
          <EnhancedCoverLetterGenerator
            resumeData={resumeData}
            onBack={onBack}
          />
        );
      case 'version-history':
        return (
          <VersionHistory
            resumeData={resumeData}
            onRestore={setResumeData}
          />
        );
      case 'download-export':
        return (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateSelect={setSelectedTemplate}
            resumeData={resumeData}
          />
        );
      default:
        return null;
    }
  };

  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [featuresView, setFeaturesView] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50">
      <div className="flex h-screen">
        {/* Main Content Area */}
        <div className={`flex-1 ${showPreview && !featuresView ? 'w-1/2' : 'w-full'} overflow-y-auto`}>
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={featuresView || !selectedFeature ? onBack : () => { setSelectedFeature(null); setFeaturesView(true); }}
                  className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h1 className="text-3xl text-slate-800">
                    {featuresView ? 'AI Resume Builder Suite' : resumeFeatures.find(f => f.id === selectedFeature)?.title}
                  </h1>
                  <p className="text-slate-600">
                    {featuresView ? 'Complete toolkit for creating professional resumes' : resumeFeatures.find(f => f.id === selectedFeature)?.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  {lastSaved && (
                    <>
                      <Clock className="w-4 h-4" />
                      <span>Saved {lastSaved.toLocaleTimeString()}</span>
                    </>
                  )}
                </div>
                
                {!featuresView && (
                  <Button
                    variant="outline"
                    onClick={() => setShowPreview(!showPreview)}
                    className="h-10 px-4 rounded-xl border-slate-200"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {showPreview ? 'Hide' : 'Show'} Preview
                  </Button>
                )}

                <Button
                  onClick={() => setLastSaved(new Date())}
                  className="h-10 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>

            {featuresView ? (
              <>
                {/* Progress Overview */}
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg border border-white/50 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg text-slate-800">Resume Completion</h3>
                    <span className="text-slate-600">{calculateProgress()}% Complete</span>
                  </div>
                  
                  <Progress value={calculateProgress()} className="h-3" />
                </div>

                {/* Feature Categories */}
                {['Builder', 'Design', 'AI Tools', 'Management', 'Export'].map(category => (
                  <div key={category} className="mb-8">
                    <h3 className="text-xl text-slate-800 mb-4">{category} Tools</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {resumeFeatures.filter(feature => feature.category === category).map((feature) => (
                        <Card
                          key={feature.id}
                          onClick={() => { setSelectedFeature(feature.id); setFeaturesView(false); }}
                          className="group relative p-6 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-white/80 backdrop-blur-lg border-white/50 overflow-hidden rounded-3xl"
                        >
                          {/* Gradient Background */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                          
                          {/* Icon */}
                          <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                            <feature.icon className="w-8 h-8 text-white" />
                          </div>
                          
                          {/* Content */}
                          <div className="relative space-y-3">
                            <h4 className="text-lg text-slate-800 group-hover:text-slate-900 transition-colors">
                              {feature.title}
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                          
                          {/* Hover Effect */}
                          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowLeft className="w-5 h-5 text-slate-400 rotate-180" />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              /* Feature Content */
              <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
                {selectedFeature && renderFeatureContent(selectedFeature)}
              </div>
            )}
          </div>
        </div>

        {/* Live Preview Panel */}
        {showPreview && !featuresView && selectedFeature && (
          <div className="w-1/2 bg-white border-l border-slate-200 overflow-y-auto">
            <LivePreview
              resumeData={resumeData}
              selectedTemplate={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
            />
          </div>
        )}
      </div>
    </div>
  );
}