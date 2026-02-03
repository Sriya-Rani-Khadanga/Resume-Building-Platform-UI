import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { CheckCircle, AlertCircle, Lightbulb, TrendingUp, Target, BookOpen } from 'lucide-react';

const suggestions = [
  {
    id: 1,
    type: 'good',
    category: 'Resume Strength',
    title: 'Strong Technical Skills Section',
    description: 'Your technical skills are well-organized and relevant to your target role.',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  {
    id: 2,
    type: 'missing',
    category: 'Resume Gap',
    title: 'Add Quantified Achievements',
    description: 'Include specific numbers and metrics to demonstrate your impact (e.g., "Increased sales by 25%").',
    icon: AlertCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  },
  {
    id: 3,
    type: 'good',
    category: 'Profile Completeness',
    title: 'Professional Summary Present',
    description: 'Great job including a compelling professional summary at the top of your resume.',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  {
    id: 4,
    type: 'improvement',
    category: 'Skills Enhancement',
    title: 'Consider Adding Certifications',
    description: 'Industry certifications would strengthen your profile. Consider AWS, Google Cloud, or Microsoft certifications.',
    icon: Lightbulb,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  {
    id: 5,
    type: 'missing',
    category: 'Keywords',
    title: 'Missing Industry Keywords',
    description: 'Your resume lacks important keywords like "Agile", "Scrum", and "DevOps" commonly found in job descriptions.',
    icon: AlertCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  },
  {
    id: 6,
    type: 'improvement',
    category: 'Experience',
    title: 'Expand on Leadership Experience',
    description: 'You mention team collaboration but could elaborate on any leadership roles or project management experience.',
    icon: TrendingUp,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  }
];

const categories = [
  { name: 'Resume Strengths', count: 2, color: 'bg-green-100 text-green-800' },
  { name: 'Missing Elements', count: 2, color: 'bg-red-100 text-red-800' },
  { name: 'Improvements', count: 2, color: 'bg-amber-100 text-amber-800' }
];

export function AISuggestions() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="h-8 w-8" />
          <h1 className="text-3xl font-bold">AI-Powered Suggestions</h1>
        </div>
        <p className="text-indigo-100 mb-6">
          Our AI has analyzed your resume and profile. Here are personalized recommendations to improve your job prospects.
        </p>
        
        {/* Summary badges */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Badge key={category.name} className={`${category.color} px-3 py-1`}>
              {category.name}: {category.count}
            </Badge>
          ))}
        </div>
      </div>

      {/* Score Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span>Resume Score</span>
          </CardTitle>
          <CardDescription>Based on industry standards and job market requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Score</span>
                <span className="font-medium">72/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">72</p>
              <p className="text-sm text-gray-600">Good</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">85</p>
              <p className="text-sm text-green-700">Skills Match</p>
            </div>
            <div className="text-center p-3 bg-amber-50 rounded-lg">
              <p className="text-2xl font-bold text-amber-600">68</p>
              <p className="text-sm text-amber-700">Keywords</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">63</p>
              <p className="text-sm text-blue-700">Format</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Suggestions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon;
          
          return (
            <Card key={suggestion.id} className={`border-l-4 ${suggestion.borderColor} ${suggestion.bgColor}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon className={`h-5 w-5 ${suggestion.color}`} />
                    <div>
                      <Badge variant="outline" className="text-xs mb-2">
                        {suggestion.category}
                      </Badge>
                      <CardTitle className="text-lg">{suggestion.title}</CardTitle>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-gray-700 mb-4">
                  {suggestion.description}
                </CardDescription>
                
                {suggestion.type === 'missing' && (
                  <Button size="sm" variant="outline" className="w-full">
                    Fix This Issue
                  </Button>
                )}
                
                {suggestion.type === 'improvement' && (
                  <Button size="sm" variant="outline" className="w-full">
                    Learn More
                  </Button>
                )}
                
                {suggestion.type === 'good' && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Well done!</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Action Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span>Next Steps</span>
          </CardTitle>
          <CardDescription>Recommended actions to improve your profile</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">1</div>
              <span>Add quantifiable achievements to your work experience</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">2</div>
              <span>Include relevant industry keywords in your skills section</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">3</div>
              <span>Consider pursuing relevant certifications</span>
            </div>
          </div>
          <Button className="w-full mt-4">
            Apply All Suggestions
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}