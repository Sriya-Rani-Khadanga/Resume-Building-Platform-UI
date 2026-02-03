import React, { useState } from 'react';
import { Plus, GraduationCap, Calendar, Building, Edit3, Trash2, Award, Book } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  honors: string[];
  coursework: string[];
  activities: string[];
  isCurrentStudy: boolean;
}

interface EducationStepProps {
  data: Education[];
  onUpdate: (data: Education[]) => void;
}

export function EducationStep({ data, onUpdate }: EducationStepProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const degreeTypes = [
    'Bachelor of Science (B.S.)',
    'Bachelor of Arts (B.A.)',
    'Bachelor of Engineering (B.E.)',
    'Bachelor of Technology (B.Tech)',
    'Master of Science (M.S.)',
    'Master of Arts (M.A.)',
    'Master of Engineering (M.E.)',
    'Master of Technology (M.Tech)',
    'Master of Business Administration (MBA)',
    'Doctor of Philosophy (Ph.D.)',
    'Associate Degree',
    'Certificate Program',
    'Diploma',
    'Other'
  ];

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      field: '',
      institution: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      honors: [],
      coursework: [],
      activities: [],
      isCurrentStudy: false
    };
    
    onUpdate([...data, newEducation]);
    setEditingId(newEducation.id);
  };

  const updateEducation = (id: string, field: string, value: any) => {
    const updated = data.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    onUpdate(updated);
  };

  const deleteEducation = (id: string) => {
    onUpdate(data.filter(edu => edu.id !== id));
  };

  const addArrayItem = (eduId: string, field: string, item: string) => {
    const updated = data.map(edu => 
      edu.id === eduId 
        ? { ...edu, [field]: [...(edu[field] as string[]), item] }
        : edu
    );
    onUpdate(updated);
  };

  const removeArrayItem = (eduId: string, field: string, index: number) => {
    const updated = data.map(edu => 
      edu.id === eduId 
        ? { ...edu, [field]: (edu[field] as string[]).filter((_, i) => i !== index) }
        : edu
    );
    onUpdate(updated);
  };

  const relevantCoursework = {
    'Computer Science': [
      'Data Structures & Algorithms',
      'Software Engineering',
      'Database Systems',
      'Computer Networks',
      'Machine Learning',
      'Web Development',
      'Mobile App Development',
      'Cybersecurity'
    ],
    'Business': [
      'Strategic Management',
      'Financial Analysis',
      'Marketing Management',
      'Operations Management',
      'Business Analytics',
      'Entrepreneurship',
      'International Business',
      'Project Management'
    ],
    'Engineering': [
      'Engineering Mathematics',
      'Thermodynamics',
      'Fluid Mechanics',
      'Materials Science',
      'Control Systems',
      'Design Engineering',
      'Manufacturing Processes',
      'Quality Control'
    ]
  };

  const getRelevantCoursework = (field: string) => {
    const fieldLower = field.toLowerCase();
    if (fieldLower.includes('computer') || fieldLower.includes('software')) {
      return relevantCoursework['Computer Science'];
    } else if (fieldLower.includes('business') || fieldLower.includes('management')) {
      return relevantCoursework['Business'];
    } else if (fieldLower.includes('engineering')) {
      return relevantCoursework['Engineering'];
    }
    return [];
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl text-slate-800 mb-2">Education</h3>
          <p className="text-slate-600">Add your educational background, achievements, and relevant coursework</p>
        </div>
        
        <Button
          onClick={addEducation}
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="p-8 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl text-center">
          <GraduationCap className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h4 className="text-lg text-slate-800 mb-2">No education added yet</h4>
          <p className="text-slate-600 mb-4">Add your educational qualifications to strengthen your profile</p>
          <Button
            onClick={addEducation}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Your Education
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {data.map((education, index) => (
            <Card key={education.id} className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-slate-800">
                      {education.degree || 'New Degree'} {education.field && `in ${education.field}`}
                    </h4>
                    <p className="text-slate-600">
                      {education.institution && `${education.institution} • `}
                      {education.location}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingId(editingId === education.id ? null : education.id)}
                    className="rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteEducation(education.id)}
                    className="text-red-600 border-red-200 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {editingId === education.id && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Degree Type *</label>
                      <Select
                        value={education.degree}
                        onValueChange={(value) => updateEducation(education.id, 'degree', value)}
                      >
                        <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-white/70">
                          <SelectValue placeholder="Select degree type" />
                        </SelectTrigger>
                        <SelectContent>
                          {degreeTypes.map((degree) => (
                            <SelectItem key={degree} value={degree}>
                              {degree}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Field of Study *</label>
                      <Input
                        placeholder="Computer Science"
                        value={education.field}
                        onChange={(e) => updateEducation(education.id, 'field', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Institution *</label>
                      <Input
                        placeholder="University Name"
                        value={education.institution}
                        onChange={(e) => updateEducation(education.id, 'institution', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Location</label>
                      <Input
                        placeholder="City, State"
                        value={education.location}
                        onChange={(e) => updateEducation(education.id, 'location', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">Duration</label>
                      <div className="flex gap-2">
                        <Input
                          type="month"
                          value={education.startDate}
                          onChange={(e) => updateEducation(education.id, 'startDate', e.target.value)}
                          className="h-12 rounded-2xl border-slate-200 bg-white/70"
                        />
                        <Input
                          type="month"
                          value={education.endDate}
                          onChange={(e) => updateEducation(education.id, 'endDate', e.target.value)}
                          disabled={education.isCurrentStudy}
                          className="h-12 rounded-2xl border-slate-200 bg-white/70"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`current-${education.id}`}
                          checked={education.isCurrentStudy}
                          onChange={(e) => updateEducation(education.id, 'isCurrentStudy', e.target.checked)}
                          className="w-4 h-4 text-emerald-600"
                        />
                        <label htmlFor={`current-${education.id}`} className="text-sm text-slate-600">
                          Currently studying
                        </label>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-slate-700 text-sm">GPA (Optional)</label>
                      <Input
                        placeholder="3.8/4.0"
                        value={education.gpa}
                        onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                        className="h-12 rounded-2xl border-slate-200 bg-white/70"
                      />
                    </div>
                  </div>

                  {/* Honors & Awards */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-slate-700 text-sm">Honors & Awards</label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem(education.id, 'honors', '')}
                        className="text-emerald-600 rounded-xl"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {education.honors.map((honor, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-amber-500" />
                          <Input
                            placeholder="Dean's List, Magna Cum Laude, etc."
                            value={honor}
                            onChange={(e) => {
                              const updated = [...education.honors];
                              updated[idx] = e.target.value;
                              updateEducation(education.id, 'honors', updated);
                            }}
                            className="flex-1 h-10 rounded-xl border-slate-200 bg-white/70"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem(education.id, 'honors', idx)}
                            className="h-10 w-10 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Relevant Coursework */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-slate-700 text-sm">Relevant Coursework</label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem(education.id, 'coursework', '')}
                        className="text-emerald-600 rounded-xl"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    
                    {/* Quick Add Suggestions */}
                    {education.field && getRelevantCoursework(education.field).length > 0 && (
                      <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
                        <p className="text-blue-800 text-sm mb-2">Suggested coursework for {education.field}:</p>
                        <div className="flex flex-wrap gap-1">
                          {getRelevantCoursework(education.field).map((course) => (
                            <Badge
                              key={course}
                              variant="outline"
                              className="text-xs cursor-pointer text-blue-700 border-blue-300 hover:bg-blue-100"
                              onClick={() => addArrayItem(education.id, 'coursework', course)}
                            >
                              + {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      {education.coursework.map((course, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Book className="w-4 h-4 text-blue-500" />
                          <Input
                            placeholder="Course name"
                            value={course}
                            onChange={(e) => {
                              const updated = [...education.coursework];
                              updated[idx] = e.target.value;
                              updateEducation(education.id, 'coursework', updated);
                            }}
                            className="flex-1 h-10 rounded-xl border-slate-200 bg-white/70"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem(education.id, 'coursework', idx)}
                            className="h-10 w-10 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activities */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-slate-700 text-sm">Activities & Organizations</label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem(education.id, 'activities', '')}
                        className="text-emerald-600 rounded-xl"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {education.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-purple-600">•</span>
                          <Input
                            placeholder="Student Government, IEEE Member, etc."
                            value={activity}
                            onChange={(e) => {
                              const updated = [...education.activities];
                              updated[idx] = e.target.value;
                              updateEducation(education.id, 'activities', updated);
                            }}
                            className="flex-1 h-10 rounded-xl border-slate-200 bg-white/70"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem(education.id, 'activities', idx)}
                            className="h-10 w-10 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {editingId === education.id && (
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

      {/* Tips */}
      <Card className="p-4 bg-blue-50 border-blue-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <GraduationCap className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h5 className="text-blue-800 mb-2">Education Section Tips</h5>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Include your GPA if it's 3.5 or higher</li>
              <li>• List relevant coursework that matches your target job requirements</li>
              <li>• Add honors, awards, and academic achievements</li>
              <li>• Include activities that demonstrate leadership or relevant skills</li>
              <li>• For recent graduates, education should come before experience</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}