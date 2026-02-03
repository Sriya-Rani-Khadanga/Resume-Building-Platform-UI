import React, { useState } from 'react';
import { Plus, Star, Code, MessageSquare, Globe, Award, Search, Zap, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';

interface Skills {
  technical: Array<{ name: string; level: number; category: string }>;
  soft: Array<{ name: string; level: number }>;
  languages: Array<{ name: string; level: string }>;
  certifications: Array<{ name: string; issuer: string; date: string; verified: boolean }>;
}

interface SkillsStepProps {
  data: Skills;
  onUpdate: (data: Skills) => void;
}

export function SkillsStep({ data, onUpdate }: SkillsStepProps) {
  const [activeTab, setActiveTab] = useState('technical');
  const [searchQuery, setSearchQuery] = useState('');

  // Popular skills database
  const skillSuggestions = {
    'Programming Languages': [
      'JavaScript', 'Python', 'Java', 'TypeScript', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Swift', 'Kotlin', 'Ruby'
    ],
    'Web Development': [
      'React', 'Vue.js', 'Angular', 'Node.js', 'Express.js', 'Next.js', 'HTML5', 'CSS3', 'Sass', 'Bootstrap', 'Tailwind CSS'
    ],
    'Database': [
      'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Firebase', 'DynamoDB', 'Elasticsearch'
    ],
    'Cloud & DevOps': [
      'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub Actions', 'Terraform'
    ],
    'Data Science': [
      'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'R', 'Tableau', 'Power BI'
    ],
    'Mobile Development': [
      'React Native', 'Flutter', 'iOS Development', 'Android Development', 'Xamarin'
    ]
  };

  const softSkillSuggestions = [
    'Communication', 'Leadership', 'Problem Solving', 'Team Collaboration', 'Time Management',
    'Critical Thinking', 'Adaptability', 'Creativity', 'Project Management', 'Public Speaking',
    'Negotiation', 'Conflict Resolution', 'Mentoring', 'Strategic Planning', 'Decision Making'
  ];

  const languageLevels = [
    'Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic', 'Conversational'
  ];

  const addTechnicalSkill = (skillName: string, category: string) => {
    const newSkill = { name: skillName, level: 70, category };
    onUpdate({
      ...data,
      technical: [...data.technical, newSkill]
    });
  };

  const addSoftSkill = (skillName: string) => {
    const newSkill = { name: skillName, level: 70 };
    onUpdate({
      ...data,
      soft: [...data.soft, newSkill]
    });
  };

  const addLanguage = (langName: string) => {
    const newLang = { name: langName, level: 'Intermediate' };
    onUpdate({
      ...data,
      languages: [...data.languages, newLang]
    });
  };

  const addCertification = () => {
    const newCert = { name: '', issuer: '', date: '', verified: false };
    onUpdate({
      ...data,
      certifications: [...data.certifications, newCert]
    });
  };

  const updateTechnicalSkill = (index: number, field: string, value: any) => {
    const updated = [...data.technical];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...data, technical: updated });
  };

  const updateSoftSkill = (index: number, field: string, value: any) => {
    const updated = [...data.soft];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...data, soft: updated });
  };

  const updateLanguage = (index: number, field: string, value: any) => {
    const updated = [...data.languages];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...data, languages: updated });
  };

  const updateCertification = (index: number, field: string, value: any) => {
    const updated = [...data.certifications];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ ...data, certifications: updated });
  };

  const removeSkill = (type: string, index: number) => {
    const updated = { ...data };
    updated[type].splice(index, 1);
    onUpdate(updated);
  };

  const getSkillLevelColor = (level: number) => {
    if (level >= 80) return 'bg-emerald-500';
    if (level >= 60) return 'bg-blue-500';
    if (level >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getSkillLevelText = (level: number) => {
    if (level >= 80) return 'Expert';
    if (level >= 60) return 'Advanced';
    if (level >= 40) return 'Intermediate';
    return 'Beginner';
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl text-slate-800 mb-2">Skills & Expertise</h3>
        <p className="text-slate-600">Showcase your technical skills, soft skills, and certifications</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-lg rounded-2xl p-2">
          <TabsTrigger value="technical" className="rounded-xl">
            <Code className="w-4 h-4 mr-2" />
            Technical
          </TabsTrigger>
          <TabsTrigger value="soft" className="rounded-xl">
            <MessageSquare className="w-4 h-4 mr-2" />
            Soft Skills
          </TabsTrigger>
          <TabsTrigger value="languages" className="rounded-xl">
            <Globe className="w-4 h-4 mr-2" />
            Languages
          </TabsTrigger>
          <TabsTrigger value="certifications" className="rounded-xl">
            <Award className="w-4 h-4 mr-2" />
            Certifications
          </TabsTrigger>
        </TabsList>

        {/* Technical Skills */}
        <TabsContent value="technical" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg text-slate-800">Technical Skills</h4>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-10 pl-10 w-48 rounded-xl border-slate-200 bg-white/70"
                  />
                </div>
              </div>
            </div>

            {/* Skill Categories */}
            <div className="space-y-4">
              {Object.entries(skillSuggestions).map(([category, skills]) => (
                <div key={category} className="p-4 bg-slate-50 rounded-2xl">
                  <h5 className="text-slate-800 mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    {category}
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="cursor-pointer text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                          onClick={() => addTechnicalSkill(skill, category)}
                        >
                          + {skill}
                        </Badge>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Added Skills */}
            {data.technical.length > 0 && (
              <div className="mt-6 space-y-4">
                <h5 className="text-slate-800">Your Technical Skills</h5>
                {data.technical.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-800">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-600">{getSkillLevelText(skill.level)}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeSkill('technical', index)}
                            className="h-8 w-8 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={skill.level}
                          onChange={(e) => updateTechnicalSkill(index, 'level', parseInt(e.target.value))}
                          className="w-20 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Soft Skills */}
        <TabsContent value="soft" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <h4 className="text-lg text-slate-800 mb-4">Soft Skills</h4>
            
            <div className="p-4 bg-slate-50 rounded-2xl mb-6">
              <h5 className="text-slate-800 mb-3">Popular Soft Skills</h5>
              <div className="flex flex-wrap gap-2">
                {softSkillSuggestions.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="cursor-pointer text-blue-700 border-blue-200 hover:bg-blue-100"
                    onClick={() => addSoftSkill(skill)}
                  >
                    + {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {data.soft.length > 0 && (
              <div className="space-y-4">
                <h5 className="text-slate-800">Your Soft Skills</h5>
                {data.soft.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-800">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-600">{getSkillLevelText(skill.level)}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeSkill('soft', index)}
                            className="h-8 w-8 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={skill.level}
                          onChange={(e) => updateSoftSkill(index, 'level', parseInt(e.target.value))}
                          className="w-20 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Languages */}
        <TabsContent value="languages" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg text-slate-800">Languages</h4>
              <Button
                onClick={() => addLanguage('New Language')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Language
              </Button>
            </div>

            {data.languages.length > 0 ? (
              <div className="space-y-4">
                {data.languages.map((lang, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Language name"
                        value={lang.name}
                        onChange={(e) => updateLanguage(index, 'name', e.target.value)}
                        className="h-10 rounded-xl border-slate-200 bg-white/70"
                      />
                      
                      <div className="flex items-center gap-2">
                        <select
                          value={lang.level}
                          onChange={(e) => updateLanguage(index, 'level', e.target.value)}
                          className="flex-1 h-10 rounded-xl border border-slate-200 bg-white/70 px-3"
                        >
                          {languageLevels.map((level) => (
                            <option key={level} value={level}>{level}</option>
                          ))}
                        </select>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeSkill('languages', index)}
                          className="h-10 w-10 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Globe className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No languages added yet</p>
                <Button
                  onClick={() => addLanguage('English')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                >
                  Add Your First Language
                </Button>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Certifications */}
        <TabsContent value="certifications" className="space-y-6">
          <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg text-slate-800">Certifications & Awards</h4>
              <Button
                onClick={addCertification}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Certification
              </Button>
            </div>

            {data.certifications.length > 0 ? (
              <div className="space-y-4">
                {data.certifications.map((cert, index) => (
                  <div key={index} className="p-4 bg-white rounded-2xl border border-slate-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <Input
                        placeholder="Certification name"
                        value={cert.name}
                        onChange={(e) => updateCertification(index, 'name', e.target.value)}
                        className="h-10 rounded-xl border-slate-200 bg-white/70"
                      />
                      
                      <Input
                        placeholder="Issuing organization"
                        value={cert.issuer}
                        onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                        className="h-10 rounded-xl border-slate-200 bg-white/70"
                      />
                      
                      <Input
                        type="month"
                        placeholder="Issue date"
                        value={cert.date}
                        onChange={(e) => updateCertification(index, 'date', e.target.value)}
                        className="h-10 rounded-xl border-slate-200 bg-white/70"
                      />
                      
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={cert.verified}
                            onChange={(e) => updateCertification(index, 'verified', e.target.checked)}
                            className="w-4 h-4 text-emerald-600"
                          />
                          <span className="text-sm text-slate-600">Verified</span>
                        </label>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeSkill('certifications', index)}
                          className="h-8 w-8 rounded-xl text-red-600 border-red-200 hover:bg-red-50 ml-auto"
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Award className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No certifications added yet</p>
                <Button
                  onClick={addCertification}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                >
                  Add Your First Certification
                </Button>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>

      {/* ATS Optimization Tips */}
      <Card className="p-4 bg-emerald-50 border-emerald-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-emerald-600 mt-0.5" />
          <div>
            <h5 className="text-emerald-800 mb-2">ATS Optimization Tips</h5>
            <ul className="text-sm text-emerald-700 space-y-1">
              <li>• Use exact keywords from job descriptions in your skills</li>
              <li>• Include both spelled-out and abbreviated versions (e.g., "JavaScript" and "JS")</li>
              <li>• Add skill levels to show proficiency hierarchy</li>
              <li>• Include industry-standard certifications to boost credibility</li>
              <li>• Balance technical skills with relevant soft skills</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}