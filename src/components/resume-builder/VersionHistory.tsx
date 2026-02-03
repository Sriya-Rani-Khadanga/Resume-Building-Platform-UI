import React, { useState } from 'react';
import { Clock, Save, Download, Eye, Copy, Trash2, Star, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

interface Version {
  id: number;
  name: string;
  data: any;
  createdAt: Date;
  isActive: boolean;
}

interface VersionHistoryProps {
  resumeData: any;
  onRestore: (data: any) => void;
}

export function VersionHistory({ resumeData, onRestore }: VersionHistoryProps) {
  const [newVersionName, setNewVersionName] = useState('');
  const [showPreview, setShowPreview] = useState<number | null>(null);

  const handleSaveNewVersion = () => {
    if (newVersionName.trim()) {
      onVersionSave(newVersionName);
      setNewVersionName('');
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getVersionSummary = (data: any) => {
    const sections = [];
    if (data.personalInfo?.fullName) sections.push('Personal Info');
    if (data.experience?.length > 0) sections.push(`${data.experience.length} Experience${data.experience.length > 1 ? 's' : ''}`);
    if (data.education?.length > 0) sections.push(`${data.education.length} Education${data.education.length > 1 ? 's' : ''}`);
    if (data.skills?.technical?.length > 0) sections.push(`${data.skills.technical.length} Skills`);
    
    return sections.length > 0 ? sections.join(' • ') : 'Empty resume';
  };

  const duplicateVersion = (version: Version) => {
    const newName = `${version.name} (Copy)`;
    onVersionSave(newName);
  };

  const exportVersion = (version: Version) => {
    const exportData = {
      version: version.name,
      exportedAt: new Date().toISOString(),
      resumeData: version.data
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resume_${version.name.replace(/\s+/g, '_')}_${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Clock className="w-6 h-6 text-purple-600" />
        <div>
          <h4 className="text-lg text-slate-800">Version History</h4>
          <p className="text-sm text-slate-600">Save, compare, and manage different versions of your resume</p>
        </div>
      </div>

      {/* Save New Version */}
      <Card className="p-6 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl">
        <h5 className="text-slate-800 mb-4">Save Current Version</h5>
        
        <div className="flex gap-3">
          <Input
            placeholder="Version name (e.g., 'Software Engineer Focus', 'Product Manager v2')"
            value={newVersionName}
            onChange={(e) => setNewVersionName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSaveNewVersion()}
            className="flex-1 h-12 rounded-2xl border-slate-200 bg-white/70"
          />
          <Button
            onClick={handleSaveNewVersion}
            disabled={!newVersionName.trim()}
            className="h-12 px-6 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Version
          </Button>
        </div>
      </Card>

      {/* Version List */}
      <div className="space-y-4">
        {versions.map((version) => (
          <Card key={version.id} className={`p-6 rounded-2xl transition-all ${
            version.isActive 
              ? 'bg-purple-50 border-purple-200 shadow-lg' 
              : 'bg-white/80 backdrop-blur-lg border-white/50 shadow-lg hover:shadow-xl'
          }`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h6 className="text-lg text-slate-800">{version.name}</h6>
                  {version.isActive && (
                    <Badge className="bg-purple-100 text-purple-700">
                      <Star className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  )}
                </div>
                
                <p className="text-sm text-slate-600 mb-2">
                  {formatDate(version.createdAt)}
                </p>
                
                <p className="text-sm text-slate-500">
                  {getVersionSummary(version.data)}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(showPreview === version.id ? null : version.id)}
                  className="rounded-xl"
                >
                  <Eye className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => duplicateVersion(version)}
                  className="rounded-xl"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => exportVersion(version)}
                  className="rounded-xl"
                >
                  <Download className="w-4 h-4" />
                </Button>
                
                {!version.isActive && (
                  <Button
                    size="sm"
                    onClick={() => onVersionLoad(version.data)}
                    className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl"
                  >
                    Load Version
                  </Button>
                )}
              </div>
            </div>

            {/* Version Preview */}
            {showPreview === version.id && (
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h6 className="text-slate-800 mb-4">Version Preview</h6>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 max-h-96 overflow-y-auto">
                  <div className="space-y-4">
                    {/* Personal Info Preview */}
                    {version.data.personalInfo?.fullName && (
                      <div>
                        <h6 className="text-sm text-slate-600 mb-2">Personal Information</h6>
                        <div className="text-slate-800">
                          <div className="font-medium">{version.data.personalInfo.fullName}</div>
                          {version.data.personalInfo.email && (
                            <div className="text-sm text-slate-600">{version.data.personalInfo.email}</div>
                          )}
                          {version.data.personalInfo.summary && (
                            <div className="text-sm text-slate-600 mt-2 line-clamp-2">
                              {version.data.personalInfo.summary}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Experience Preview */}
                    {version.data.experience?.length > 0 && (
                      <div>
                        <h6 className="text-sm text-slate-600 mb-2">Experience ({version.data.experience.length})</h6>
                        <div className="space-y-2">
                          {version.data.experience.slice(0, 2).map((exp, index) => (
                            <div key={index} className="text-sm">
                              <div className="text-slate-800 font-medium">{exp.position || 'Position'}</div>
                              <div className="text-slate-600">{exp.company || 'Company'}</div>
                            </div>
                          ))}
                          {version.data.experience.length > 2 && (
                            <div className="text-xs text-slate-500">
                              +{version.data.experience.length - 2} more experience{version.data.experience.length > 3 ? 's' : ''}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Skills Preview */}
                    {version.data.skills?.technical?.length > 0 && (
                      <div>
                        <h6 className="text-sm text-slate-600 mb-2">Skills</h6>
                        <div className="flex flex-wrap gap-1">
                          {version.data.skills.technical.slice(0, 6).map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill.name || skill}
                            </Badge>
                          ))}
                          {version.data.skills.technical.length > 6 && (
                            <Badge variant="outline" className="text-xs">
                              +{version.data.skills.technical.length - 6} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {versions.length === 0 && (
        <Card className="p-8 bg-white/80 backdrop-blur-lg border-white/50 shadow-lg rounded-2xl text-center">
          <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h6 className="text-lg text-slate-800 mb-2">No saved versions yet</h6>
          <p className="text-slate-600 mb-4">Create your first version to start tracking changes</p>
          <div className="flex gap-3 justify-center">
            <Input
              placeholder="Enter version name..."
              value={newVersionName}
              onChange={(e) => setNewVersionName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveNewVersion()}
              className="w-64 h-10 rounded-xl border-slate-200 bg-white/70"
            />
            <Button
              onClick={handleSaveNewVersion}
              disabled={!newVersionName.trim()}
              className="h-10 px-6 bg-purple-600 hover:bg-purple-700 text-white rounded-xl"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </Card>
      )}

      {/* Version Management Tips */}
      <Card className="p-4 bg-orange-50 border-orange-200 rounded-2xl">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-orange-600 mt-0.5" />
          <div>
            <h5 className="text-orange-800 mb-2">Version Management Tips</h5>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Save versions before major changes (e.g., "Before Adding Certifications")</li>
              <li>• Use descriptive names that indicate the purpose (e.g., "Software Engineer Focus")</li>
              <li>• Create role-specific versions for different job applications</li>
              <li>• Export versions as backups before making significant edits</li>
              <li>• Compare versions to see what works best for different positions</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}