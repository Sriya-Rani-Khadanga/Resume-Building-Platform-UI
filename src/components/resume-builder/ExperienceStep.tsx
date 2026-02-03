import React, { useState, useRef, useCallback } from 'react';
import { Plus, Briefcase, Calendar, Building, Edit3, Trash2, Sparkles, TrendingUp, Mic, MicOff, Play, Pause, Square } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrentRole: boolean;
  description: string;
  achievements: string[];
  skills: string[];
}

interface ExperienceStepProps {
  data: Experience[];
  onUpdate: (data: Experience[]) => void;
}

export function ExperienceStep({ data, onUpdate }: ExperienceStepProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAISuggestions, setShowAISuggestions] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingForExp, setRecordingForExp] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingRef = useRef<number | null>(null);

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrentRole: false,
      description: '',
      achievements: [],
      skills: []
    };
    
    onUpdate([...data, newExperience]);
    setEditingId(newExperience.id);
  };

  const updateExperience = (id: string, field: string, value: any) => {
    const updated = data.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onUpdate(updated);
  };

  const deleteExperience = (id: string) => {
    onUpdate(data.filter(exp => exp.id !== id));
  };

  const addAchievement = (expId: string, achievement: string) => {
    const updated = data.map(exp => 
      exp.id === expId 
        ? { ...exp, achievements: [...exp.achievements, achievement] }
        : exp
    );
    onUpdate(updated);
  };

  const removeAchievement = (expId: string, index: number) => {
    const updated = data.map(exp => 
      exp.id === expId 
        ? { ...exp, achievements: exp.achievements.filter((_, i) => i !== index) }
        : exp
    );
    onUpdate(updated);
  };

  const actionVerbs = [
    'Achieved', 'Developed', 'Implemented', 'Led', 'Managed', 'Created', 'Improved',
    'Increased', 'Reduced', 'Optimized', 'Streamlined', 'Collaborated', 'Designed',
    'Built', 'Launched', 'Delivered', 'Coordinated', 'Analyzed', 'Researched'
  ];

  const aiSuggestions = {
    'software-engineer': [
      'Developed and maintained scalable web applications using React and Node.js',
      'Collaborated with cross-functional teams to deliver features on time',
      'Implemented automated testing resulting in 40% reduction in bugs',
      'Optimized database queries improving application performance by 25%'
    ],
    'product-manager': [
      'Led product roadmap planning and execution for 3 major product releases',
      'Conducted user research and analysis resulting in 30% increase in user engagement',
      'Coordinated with engineering and design teams to deliver features',
      'Analyzed product metrics and KPIs to drive data-driven decisions'
    ],
    'marketing': [
      'Developed and executed marketing campaigns resulting in 50% increase in leads',
      'Managed social media presence growing followers by 200%',
      'Created content strategy that improved brand awareness',
      'Analyzed campaign performance and optimized for better ROI'
    ]
  };

  const getAISuggestions = (position: string) => {
    const role = position.toLowerCase();
    if (role.includes('software') || role.includes('developer') || role.includes('engineer')) {
      return aiSuggestions['software-engineer'];
    } else if (role.includes('product') || role.includes('manager')) {
      return aiSuggestions['product-manager'];
    } else if (role.includes('marketing') || role.includes('digital')) {
      return aiSuggestions['marketing'];
    }
    return [];
  };

  // Voice Recording Functions
  const startRecordingForExperience = useCallback((expId: string) => {
    setIsRecording(true);
    setRecordingForExp(expId);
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
    if (!recordingForExp) return;
    
    setIsRecording(false);
    setIsPaused(false);
    if (recordingRef.current) {
      clearInterval(recordingRef.current);
      recordingRef.current = null;
    }
    
    // Simulate AI transcription and apply to experience description
    setTimeout(() => {
      const transcript = "In this role, I led a team of 5 developers and was responsible for architecting and building scalable web applications. I increased application performance by 40% by optimizing database queries and implementing caching strategies. I also introduced automated testing which reduced production bugs by 60% and improved development efficiency.";
      updateExperience(recordingForExp, 'description', transcript);
      
      // Also add some achievements based on the voice input
      const achievements = [
        "Led team of 5 developers in building scalable web applications",
        "Increased application performance by 40% through optimization strategies", 
        "Reduced production bugs by 60% by implementing automated testing"
      ];
      updateExperience(recordingForExp, 'achievements', achievements);
      
      setRecordingForExp(null);
    }, 2000);
  }, [recordingForExp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl text-slate-800 mb-2">Work Experience</h3>
          <p className="text-slate-600">Add your professional experience with quantified achievements</p>
        </div>
        
        <Button
          onClick={addExperience}
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Experience
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="p-8 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl text-center">
          <Briefcase className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h4 className="text-lg text-slate-800 mb-2">No work experience added yet</h4>
          <p className="text-slate-600 mb-4">Start building your professional story by adding your work experience</p>
          <Button
            onClick={addExperience}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Experience
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {data.map((experience, index) => (
            <Card key={experience.id} className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-slate-800">
                      {experience.position || 'New Position'}
                    </h4>
                    <p className="text-slate-600">
                      {experience.company && `${experience.company} • `}
                      {experience.location}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {/* Voice Input Controls */}
                  {!isRecording || recordingForExp !== experience.id ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => startRecordingForExperience(experience.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50 rounded-xl"
                      disabled={isRecording}
                    >
                      <Mic className="w-4 h-4 mr-1" />
                      Voice
                    </Button>
                  ) : (
                    <div className="flex gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={pauseRecording}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50 rounded-xl"
                      >
                        {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={stopRecording}
                        className="text-slate-600 border-slate-200 hover:bg-slate-50 rounded-xl"
                      >
                        <Square className="w-4 h-4" />
                      </Button>
                    </div>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAISuggestions(experience.id)}
                    className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 rounded-xl"
                  >
                    <Sparkles className="w-4 h-4 mr-1" />
                    AI Help
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingId(editingId === experience.id ? null : experience.id)}
                    className="rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteExperience(experience.id)}
                    className="text-red-600 border-red-200 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Voice Recording Status */}
              {isRecording && recordingForExp === experience.id && (
                <div className="mb-4 p-3 bg-red-50/80 border border-red-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-red-800">
                      {isPaused ? 'Recording Paused' : 'Recording'} - {formatTime(recordingTime)}
                    </span>
                  </div>
                  <p className="text-xs text-red-600 mt-1">
                    Describe your role, responsibilities, and achievements naturally
                  </p>
                </div>
              )}

              {editingId === experience.id && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Position Title *</label>
                      <Input
                        placeholder="Software Engineer"
                        value={experience.position}
                        onChange={(e) => updateExperience(experience.id, 'position', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Company *</label>
                      <Input
                        placeholder="TechCorp Inc."
                        value={experience.company}
                        onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Location</label>
                      <Input
                        placeholder="San Francisco, CA"
                        value={experience.location}
                        onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Duration</label>
                      <div className="flex gap-2">
                        <Input
                          type="month"
                          value={experience.startDate}
                          onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                          className="h-12 rounded-2xl border-slate-200 bg-white/70"
                        />
                        <Input
                          type="month"
                          value={experience.endDate}
                          onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                          disabled={experience.isCurrentRole}
                          className="h-12 rounded-2xl border-slate-200 bg-white/70"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`current-${experience.id}`}
                          checked={experience.isCurrentRole}
                          onChange={(e) => updateExperience(experience.id, 'isCurrentRole', e.target.checked)}
                          className="w-4 h-4 text-emerald-600"
                        />
                        <label htmlFor={`current-${experience.id}`} className="text-sm text-slate-600">
                          This is my current role
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-700 text-sm">Job Description</label>
                    <Textarea
                      placeholder="Brief overview of your role and responsibilities..."
                      value={experience.description}
                      onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                      className="rounded-2xl border-slate-200 bg-white/70"
                    />
                  </div>
                </div>
              )}

              {/* AI Suggestions Panel */}
              {showAISuggestions === experience.id && (
                <div className="mt-4 p-4 bg-blue-50 rounded-2xl border border-blue-200">
                  <h5 className="text-blue-800 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI-Powered Achievement Suggestions
                  </h5>
                  <div className="space-y-2">
                    {getAISuggestions(experience.position).map((suggestion, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2 bg-white rounded-xl cursor-pointer hover:bg-blue-50"
                        onClick={() => addAchievement(experience.id, suggestion)}
                      >
                        <span className="text-sm text-slate-700">{suggestion}</span>
                        <Plus className="w-4 h-4 text-blue-600" />
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAISuggestions(null)}
                    className="mt-3 rounded-xl"
                  >
                    Close
                  </Button>
                </div>
              )}

              {/* Achievements */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-slate-700 text-sm">Key Achievements</label>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addAchievement(experience.id, '')}
                      className="text-emerald-600 rounded-xl"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {experience.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-emerald-600">•</span>
                      <Input
                        placeholder="Led team of 5 engineers to deliver product 2 weeks ahead of schedule"
                        value={achievement}
                        onChange={(e) => {
                          const updated = [...experience.achievements];
                          updated[idx] = e.target.value;
                          updateExperience(experience.id, 'achievements', updated);
                        }}
                        className="flex-1 h-10 rounded-xl border-slate-200 bg-white/70"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeAchievement(experience.id, idx)}
                        className="h-10 w-10 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {editingId === experience.id && (
                <div className="flex justify-end mt-4">
                  <Button
                    onClick={() => setEditingId(null)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                  >
                    Save Changes
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Action Verbs Helper */}
      <Card className="p-4 bg-orange-50 border-orange-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-orange-600 mt-0.5" />
          <div>
            <h5 className="text-orange-800 mb-2">Power Words for Impact</h5>
            <div className="flex flex-wrap gap-2">
              {actionVerbs.map((verb, index) => (
                <Badge key={index} variant="outline" className="text-xs text-orange-700 border-orange-300">
                  {verb}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-orange-700 mt-2">
              Start your achievements with strong action verbs and include specific metrics when possible.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}