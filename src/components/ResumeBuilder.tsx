import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ChevronRight, User, Briefcase, GraduationCap, Award, FileText, Download } from 'lucide-react';

const steps = [
  { id: 1, title: 'Personal Information', icon: User, description: 'Basic details and contact info' },
  { id: 2, title: 'Work Experience', icon: Briefcase, description: 'Professional background' },
  { id: 3, title: 'Education', icon: GraduationCap, description: 'Academic qualifications' },
  { id: 4, title: 'Skills & Certifications', icon: Award, description: 'Technical and soft skills' },
  { id: 5, title: 'Review & Export', icon: FileText, description: 'Final review and download' },
];

const templates = [
  { id: 1, name: 'Professional', description: 'Clean and modern design', color: 'bg-blue-500' },
  { id: 2, name: 'Creative', description: 'Bold and artistic layout', color: 'bg-purple-500' },
  { id: 3, name: 'Minimal', description: 'Simple and elegant', color: 'bg-gray-500' },
  { id: 4, name: 'Corporate', description: 'Traditional business style', color: 'bg-green-500' },
];

export function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  
  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Resume Builder</h1>
        <p className="text-blue-100 mb-6">Create a professional resume in minutes with our step-by-step guide</p>
        
        {/* Progress bar */}
        <div className="bg-white/20 rounded-full p-1">
          <Progress value={progress} className="h-2 bg-white" />
        </div>
        <p className="text-sm text-blue-100 mt-2">Step {currentStep} of {steps.length} - {progress.toFixed(0)}% Complete</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Steps sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Build Your Resume</CardTitle>
              <CardDescription>Follow these steps to create your perfect resume</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-blue-50 border-2 border-blue-200 text-blue-700'
                        : isCompleted
                        ? 'bg-green-50 text-green-700'
                        : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : isCompleted
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isCompleted ? (
                        <span className="text-xs">✓</span>
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="text-xs opacity-75">{step.description}</p>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Template</CardTitle>
                <CardDescription>Select a template that matches your style and industry</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedTemplate === template.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-full h-32 ${template.color} rounded-lg mb-3 opacity-80`}></div>
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </div>
                  ))}
                </div>
                <Button onClick={() => setCurrentStep(2)} className="w-full">
                  Continue with {templates.find(t => t.id === selectedTemplate)?.name} Template
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Work Experience</CardTitle>
                <CardDescription>Add your professional experience and achievements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <Briefcase className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-2">Add your work experience</p>
                  <Button variant="outline">+ Add Experience</Button>
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setCurrentStep(1)}>
                    Previous
                  </Button>
                  <Button onClick={() => setCurrentStep(3)} className="flex-1">
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
                <CardDescription>Add your educational background and qualifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <GraduationCap className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-2">Add your education</p>
                  <Button variant="outline">+ Add Education</Button>
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setCurrentStep(2)}>
                    Previous
                  </Button>
                  <Button onClick={() => setCurrentStep(4)} className="flex-1">
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Skills & Certifications</CardTitle>
                <CardDescription>Highlight your technical and soft skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {['JavaScript', 'React', 'Python', 'SQL', 'Communication', 'Leadership'].map((skill) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">+ Add Skill</Button>
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setCurrentStep(3)}>
                    Previous
                  </Button>
                  <Button onClick={() => setCurrentStep(5)} className="flex-1">
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 5 && (
            <Card>
              <CardHeader>
                <CardTitle>Review & Export</CardTitle>
                <CardDescription>Your resume is ready! Review and download it.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-green-700">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="font-medium">Resume completed successfully!</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Preview Resume
                  </Button>
                </div>
                <Button variant="outline" onClick={() => setCurrentStep(4)}>
                  Previous
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}