import React, { useState } from 'react';
import { Sparkles, MessageSquare, TrendingUp, Lightbulb, Copy, ThumbsUp, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';

interface ContentAssistantProps {
  resumeData: any;
  onUpdate: (data: any) => void;
}

export function ContentAssistant({ resumeData, onUpdate }: ContentAssistantProps) {
  const [activeFeature, setActiveFeature] = useState('suggestions');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const stepSuggestions = {
    1: { // Personal Info
      suggestions: [
        {
          title: "Professional Summary Enhancement",
          content: "Consider highlighting your years of experience, key specializations, and career achievements in your summary.",
          type: "improvement",
          actionable: true
        },
        {
          title: "Contact Information Optimization",
          content: "Include a professional LinkedIn URL and portfolio website to showcase your work.",
          type: "tip",
          actionable: false
        }
      ],
      prompts: [
        "Write a compelling professional summary for a software engineer with 3 years of experience",
        "Create a professional summary for a recent graduate in computer science",
        "Generate a summary for a career changer moving into tech from marketing"
      ]
    },
    2: { // Experience
      suggestions: [
        {
          title: "Quantify Your Achievements",
          content: "Add specific metrics and numbers to your accomplishments. For example: 'Increased website performance by 40%' instead of 'Improved website performance'.",
          type: "improvement",
          actionable: true
        },
        {
          title: "Use Strong Action Verbs",
          content: "Start each bullet point with powerful action verbs like 'Led', 'Developed', 'Implemented', 'Optimized', 'Achieved'.",
          type: "tip",
          actionable: false
        },
        {
          title: "Focus on Impact",
          content: "Emphasize the results and impact of your work, not just the tasks you performed.",
          type: "improvement",
          actionable: true
        }
      ],
      prompts: [
        "Rewrite this job responsibility with quantified achievements",
        "Generate 3-4 bullet points for a software engineer role at a startup",
        "Create impactful achievements for a project manager position"
      ]
    },
    3: { // Education
      suggestions: [
        {
          title: "Highlight Relevant Coursework",
          content: "Include coursework that directly relates to your target job to show relevant knowledge.",
          type: "tip",
          actionable: true
        },
        {
          title: "Showcase Academic Achievements",
          content: "Add honors, awards, and extracurricular activities that demonstrate leadership and skills.",
          type: "improvement",
          actionable: true
        }
      ],
      prompts: [
        "List relevant coursework for a computer science student applying to tech jobs",
        "Generate academic achievements and activities for a business student",
        "Create relevant coursework for an engineering student"
      ]
    },
    4: { // Skills
      suggestions: [
        {
          title: "ATS Keyword Optimization",
          content: "Include both full names and abbreviations for technologies (e.g., 'JavaScript (JS)', 'Artificial Intelligence (AI)').",
          type: "improvement",
          actionable: true
        },
        {
          title: "Skill Level Indication",
          content: "Consider organizing skills by proficiency level or years of experience to help employers understand your expertise.",
          type: "tip",
          actionable: false
        }
      ],
      prompts: [
        "List the most in-demand technical skills for software engineers in 2024",
        "Generate soft skills that are valuable for leadership roles",
        "Create a balanced skill set for a full-stack developer"
      ]
    },
    5: { // Template & Export
      suggestions: [
        {
          title: "Template Selection Guide",
          content: "Choose templates based on your industry: Modern for tech, Executive for senior roles, Creative for design positions.",
          type: "tip",
          actionable: false
        },
        {
          title: "ATS Compatibility Check",
          content: "Ensure your chosen template is ATS-friendly with clean formatting and standard section headers.",
          type: "improvement",
          actionable: false
        }
      ],
      prompts: [
        "What template style works best for my industry and experience level?",
        "How to ensure my resume passes ATS screening?",
        "Best practices for resume formatting and layout"
      ]
    }
  };

  const grammarSuggestions = [
    {
      text: "Developed and maintained web applications",
      suggestion: "Consider: 'Developed and maintained 5+ web applications serving 10,000+ users'",
      type: "quantification"
    },
    {
      text: "Worked on team projects",
      suggestion: "Consider: 'Collaborated with cross-functional teams of 8 members'",
      type: "specificity"
    },
    {
      text: "Helped improve processes",
      suggestion: "Consider: 'Streamlined workflow processes, reducing deployment time by 30%'",
      type: "impact"
    }
  ];

  const currentSuggestions = stepSuggestions[1] || { suggestions: [], prompts: [] }; // Default to general suggestions

  const generateContent = async (prompt: string) => {
    setIsGenerating(true);
    
    // Simulate AI content generation
    setTimeout(() => {
      const mockResponses = {
        summary: "Results-driven Software Engineer with 3+ years of experience building scalable web applications using React, Node.js, and cloud technologies. Proven track record of improving application performance by 40% and leading cross-functional teams to deliver products ahead of schedule. Passionate about clean code, innovative solutions, and mentoring junior developers.",
        experience: [
          "Developed and maintained 8+ React-based web applications serving 50,000+ monthly active users",
          "Implemented automated testing suite, reducing production bugs by 60% and improving code coverage to 85%",
          "Led migration of legacy system to microservices architecture, improving system reliability by 45%",
          "Collaborated with UX/UI designers and product managers to deliver 12 major features on schedule"
        ],
        skills: [
          "JavaScript (ES6+)", "TypeScript", "React.js", "Node.js", "Python", "AWS", "Docker", "Git", "MongoDB", "PostgreSQL"
        ]
      };
      
      // Apply generated content
      onUpdate({
        ...resumeData,
        personalInfo: {
          ...resumeData.personalInfo,
          summary: mockResponses.summary
        }
      });
      
      setIsGenerating(false);
    }, 2000);
  };

  const applySuggestion = (suggestion: any) => {
    if (suggestion.actionable) {
      // Apply the suggestion based on current step
      console.log('Applying suggestion:', suggestion);
    }
  };

  return (
    <div className="space-y-6">
      {/* Feature Tabs */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={activeFeature === 'suggestions' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveFeature('suggestions')}
          className="rounded-xl"
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          Smart Suggestions
        </Button>
        <Button
          variant={activeFeature === 'grammar' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveFeature('grammar')}
          className="rounded-xl"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Grammar Check
        </Button>
        <Button
          variant={activeFeature === 'optimize' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveFeature('optimize')}
          className="rounded-xl"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          ATS Optimize
        </Button>
        <Button
          variant={activeFeature === 'generate' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveFeature('generate')}
          className="rounded-xl"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          AI Generate
        </Button>
      </div>

      {/* Smart Suggestions */}
      {activeFeature === 'suggestions' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl text-slate-800 mb-2">AI Content Assistant</h3>
            <p className="text-slate-600">Get intelligent suggestions to improve your resume content</p>
          </div>
          <h4 className="text-lg text-slate-800">Smart Suggestions</h4>
          
          {currentSuggestions.suggestions.map((suggestion, index) => (
            <Card key={index} className="p-4 bg-blue-50 border-blue-200 rounded-2xl">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge 
                      className={`text-xs ${
                        suggestion.type === 'improvement' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {suggestion.type === 'improvement' ? 'Improvement' : 'Tip'}
                    </Badge>
                    <span className="text-blue-800">{suggestion.title}</span>
                  </div>
                  <p className="text-blue-700 text-sm">{suggestion.content}</p>
                </div>
                
                {suggestion.actionable && (
                  <Button
                    size="sm"
                    onClick={() => applySuggestion(suggestion)}
                    className="ml-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                  >
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    Apply
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Grammar Check */}
      {activeFeature === 'grammar' && (
        <div className="space-y-4">
          <h4 className="text-lg text-slate-800">Writing Enhancement</h4>
          
          {grammarSuggestions.map((item, index) => (
            <Card key={index} className="p-4 bg-yellow-50 border-yellow-200 rounded-2xl">
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-slate-600 mb-1">Original:</div>
                  <div className="text-slate-800 p-2 bg-white rounded-lg border">{item.text}</div>
                </div>
                
                <div>
                  <div className="text-sm text-slate-600 mb-1">Suggestion:</div>
                  <div className="text-slate-800 p-2 bg-green-50 rounded-lg border border-green-200">
                    {item.suggestion}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                    {item.type}
                  </Badge>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="rounded-xl">
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white rounded-xl">
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ATS Optimization */}
      {activeFeature === 'optimize' && (
        <div className="space-y-4">
          <h4 className="text-lg text-slate-800">ATS Optimization Score</h4>
          
          <Card className="p-6 bg-green-50 border-green-200 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-green-800">Overall ATS Score</span>
              <span className="text-2xl text-green-600">87%</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Keyword Density</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-16 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-green-600">Good</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Section Headers</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-20 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-green-600">Excellent</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Format Compatibility</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 bg-slate-200 rounded-full">
                    <div className="w-14 h-2 bg-yellow-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-yellow-600">Fair</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-green-100 rounded-xl">
              <h5 className="text-green-800 text-sm mb-2">Recommendations:</h5>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Add more industry-specific keywords from job descriptions</li>
                <li>• Include both spelled-out and abbreviated technical terms</li>
                <li>• Consider using standard section headers like "Professional Experience"</li>
              </ul>
            </div>
          </Card>
        </div>
      )}

      {/* AI Content Generation */}
      {activeFeature === 'generate' && (
        <div className="space-y-4">
          <h4 className="text-lg text-slate-800">AI Content Generator</h4>
          
          {/* Quick Prompts */}
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Quick Prompts:</label>
            <div className="flex flex-wrap gap-2">
              {currentSuggestions.prompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => generateContent(prompt)}
                  disabled={isGenerating}
                  className="text-xs rounded-xl border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Custom Prompt */}
          <div className="space-y-2">
            <label className="text-slate-700 text-sm">Custom Prompt:</label>
            <Textarea
              placeholder="Describe what you want me to help you write..."
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="rounded-2xl border-slate-200 bg-white/70 focus:ring-purple-500 focus:border-purple-500"
            />
            <Button
              onClick={() => generateContent(customPrompt)}
              disabled={isGenerating || !customPrompt.trim()}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-xl"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Content
                </>
              )}
            </Button>
          </div>
          
          {/* AI Tips */}
          <Card className="p-4 bg-purple-50 border-purple-200 rounded-2xl">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <h5 className="text-purple-800 mb-2">AI Writing Tips</h5>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• Be specific about your role, industry, and experience level</li>
                  <li>• Mention specific technologies, tools, or methodologies you've used</li>
                  <li>• Include metrics and achievements you want to highlight</li>
                  <li>• Specify the tone you want (professional, creative, technical)</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}