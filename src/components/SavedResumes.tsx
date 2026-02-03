import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Download, Edit3, Eye, Pin, Archive, Trash2,
  Calendar, Star, Filter, Grid3X3, List, ExternalLink, Share2,
  MessageSquare, MoreHorizontal, FileText, Copy
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface SavedResumesProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

interface Resume {
  id: string;
  name: string;
  dateSaved: string;
  atsScore: number;
  tags: string[];
  template: string;
  isPinned: boolean;
  thumbnail: string;
  lastModified: string;
  fileSize: string;
  downloads: number;
}

export function SavedResumes({ onBack, user, accessToken }: SavedResumesProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);

  // Mock resume data
  const [resumes, setResumes] = useState<Resume[]>([
    {
      id: '1',
      name: 'Senior Software Engineer Resume',
      dateSaved: 'Oct 2, 2024',
      atsScore: 92,
      tags: ['Technical', 'Full-Stack', 'Leadership'],
      template: 'Modern Professional',
      isPinned: true,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '2 days ago',
      fileSize: '2.4 MB',
      downloads: 12
    },
    {
      id: '2',
      name: 'Product Manager Application',
      dateSaved: 'Sep 28, 2024',
      atsScore: 89,
      tags: ['Management', 'Strategy', 'Tech'],
      template: 'Executive Clean',
      isPinned: false,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '6 days ago',
      fileSize: '2.1 MB',
      downloads: 8
    },
    {
      id: '3',
      name: 'Data Scientist Role Resume',
      dateSaved: 'Sep 25, 2024',
      atsScore: 87,
      tags: ['Analytics', 'Python', 'ML'],
      template: 'Technical Focus',
      isPinned: false,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '1 week ago',
      fileSize: '2.3 MB',
      downloads: 5
    },
    {
      id: '4',
      name: 'Frontend Developer Resume',
      dateSaved: 'Sep 20, 2024',
      atsScore: 85,
      tags: ['Frontend', 'React', 'UI/UX'],
      template: 'Creative Modern',
      isPinned: false,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '2 weeks ago',
      fileSize: '1.9 MB',
      downloads: 15
    },
    {
      id: '5',
      name: 'Marketing Manager Resume',
      dateSaved: 'Sep 15, 2024',
      atsScore: 91,
      tags: ['Marketing', 'Growth', 'Digital'],
      template: 'Professional Clean',
      isPinned: false,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '3 weeks ago',
      fileSize: '2.2 MB',
      downloads: 7
    },
    {
      id: '6',
      name: 'Internship Application Resume',
      dateSaved: 'Sep 10, 2024',
      atsScore: 78,
      tags: ['Internship', 'Entry-Level', 'Student'],
      template: 'Fresh Graduate',
      isPinned: false,
      thumbnail: '/api/placeholder/300/400',
      lastModified: '1 month ago',
      fileSize: '1.8 MB',
      downloads: 3
    }
  ]);

  const handleAction = (action: string, resume: Resume) => {
    switch (action) {
      case 'edit':
        toast.success(`Opening ${resume.name} in Resume Builder`);
        break;
      case 'download':
        toast.success(`Downloading ${resume.name}`);
        break;
      case 'preview':
        setSelectedResume(resume);
        break;
      case 'pin':
        setResumes(prev => prev.map(r => 
          r.id === resume.id ? { ...r, isPinned: !r.isPinned } : r
        ));
        toast.success(resume.isPinned ? 'Resume unpinned' : 'Resume pinned as primary');
        break;
      case 'archive':
        toast.success(`${resume.name} archived`);
        break;
      case 'delete':
        setResumes(prev => prev.filter(r => r.id !== resume.id));
        toast.success(`${resume.name} deleted`);
        break;
      case 'duplicate':
        toast.success(`${resume.name} duplicated`);
        break;
      case 'share':
        toast.success('Share link copied to clipboard');
        break;
    }
  };

  const filteredResumes = resumes.filter(resume => {
    const matchesSearch = resume.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resume.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterBy === 'all' || 
                         (filterBy === 'pinned' && resume.isPinned) ||
                         (filterBy === 'high-score' && resume.atsScore >= 90) ||
                         resume.tags.some(tag => tag.toLowerCase().includes(filterBy.toLowerCase()));
    
    return matchesSearch && matchesFilter;
  });

  const sortedResumes = [...filteredResumes].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.dateSaved).getTime() - new Date(a.dateSaved).getTime();
      case 'name':
        return a.name.localeCompare(b.name);
      case 'score':
        return b.atsScore - a.atsScore;
      case 'downloads':
        return b.downloads - a.downloads;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-cream-50 to-peach-25 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50 bg-white/70 backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl text-slate-800">Saved Resumes</h1>
              <p className="text-slate-600">Manage and organize your resume versions</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-olive-100 to-olive-200 text-olive-700 border-0 px-3 py-1.5">
              {resumes.length} Resumes
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 border-0 px-3 py-1.5">
              AI Enhanced
            </Badge>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <Card className="bg-white/75 backdrop-blur-xl shadow-lg border border-white/60 rounded-3xl p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search resumes by name, role, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-2xl border-slate-200 bg-white/80 backdrop-blur-sm"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3">
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-40 h-12 rounded-2xl border-slate-200 bg-white/80">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Resumes</SelectItem>
                  <SelectItem value="pinned">Pinned Only</SelectItem>
                  <SelectItem value="high-score">High ATS Score</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="management">Management</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-36 h-12 rounded-2xl border-slate-200 bg-white/80">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="score">ATS Score</SelectItem>
                  <SelectItem value="downloads">Downloads</SelectItem>
                </SelectContent>
              </Select>

              {/* View Toggle */}
              <div className="flex bg-white/80 rounded-2xl p-1 border border-slate-200">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-xl"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-xl"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Resumes Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedResumes.map((resume) => (
              <Card key={resume.id} className="group bg-white/75 backdrop-blur-xl shadow-lg hover:shadow-2xl border border-white/60 rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.02]">
                
                {/* Resume Thumbnail */}
                <div className="relative aspect-[3/4] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  {resume.isPinned && (
                    <div className="absolute top-3 left-3 z-10">
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white border-0 px-2 py-1">
                        <Pin className="w-3 h-3 mr-1" />
                        Pinned
                      </Badge>
                    </div>
                  )}
                  
                  {/* ATS Score Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <Badge 
                      className={`border-0 px-2 py-1 text-white ${
                        resume.atsScore >= 90 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                        resume.atsScore >= 80 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                        'bg-gradient-to-r from-orange-500 to-orange-600'
                      }`}
                    >
                      {resume.atsScore}%
                    </Badge>
                  </div>

                  {/* Mock Resume Preview */}
                  <div className="w-full h-full bg-white m-4 rounded-lg shadow-sm flex flex-col justify-start p-4">
                    <div className="h-3 bg-slate-800 rounded mb-2"></div>
                    <div className="h-2 bg-slate-300 rounded mb-1"></div>
                    <div className="h-2 bg-slate-300 rounded w-3/4 mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-2 bg-slate-400 rounded w-1/2"></div>
                      <div className="h-1.5 bg-slate-200 rounded"></div>
                      <div className="h-1.5 bg-slate-200 rounded w-4/5"></div>
                      <div className="h-1.5 bg-slate-200 rounded w-3/5"></div>
                    </div>
                  </div>

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleAction('preview', resume)}
                      className="bg-white text-slate-800 hover:bg-slate-100 rounded-2xl"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleAction('edit', resume)}
                      className="bg-olive-600 text-white hover:bg-olive-700 rounded-2xl"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleAction('download', resume)}
                      className="bg-blue-600 text-white hover:bg-blue-700 rounded-2xl"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Resume Info */}
                <CardContent className="p-5">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-medium text-slate-800 line-clamp-2 mb-1">{resume.name}</h3>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {resume.dateSaved}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {resume.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs bg-olive-100 text-olive-700 border-0">
                          {tag}
                        </Badge>
                      ))}
                      {resume.tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600 border-0">
                          +{resume.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleAction('pin', resume)}
                          className="h-8 w-8 p-0 hover:bg-olive-100"
                        >
                          <Pin className={`w-4 h-4 ${resume.isPinned ? 'text-orange-500 fill-orange-500' : 'text-slate-400'}`} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleAction('share', resume)}
                          className="h-8 w-8 p-0 hover:bg-blue-100"
                        >
                          <Share2 className="w-4 h-4 text-slate-400" />
                        </Button>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction('duplicate', resume)}>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction('archive', resume)}>
                            <Archive className="w-4 h-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleAction('delete', resume)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {sortedResumes.map((resume) => (
              <Card key={resume.id} className="bg-white/75 backdrop-blur-xl shadow-lg border border-white/60 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    
                    {/* Resume Icon */}
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-slate-600" />
                    </div>

                    {/* Resume Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-slate-800 truncate">{resume.name}</h3>
                        {resume.isPinned && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white border-0 px-2 py-1">
                            <Pin className="w-3 h-3 mr-1" />
                            Pinned
                          </Badge>
                        )}
                        <Badge 
                          className={`border-0 px-2 py-1 text-white ${
                            resume.atsScore >= 90 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                            resume.atsScore >= 80 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                            'bg-gradient-to-r from-orange-500 to-orange-600'
                          }`}
                        >
                          {resume.atsScore}% ATS
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-6 text-sm text-slate-500">
                        <span>Saved {resume.dateSaved}</span>
                        <span>Modified {resume.lastModified}</span>
                        <span>{resume.fileSize}</span>
                        <span>{resume.downloads} downloads</span>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        {resume.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs bg-olive-100 text-olive-700 border-0">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleAction('preview', resume)}
                        className="bg-white text-slate-800 hover:bg-slate-100 rounded-2xl border border-slate-200"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleAction('edit', resume)}
                        className="bg-olive-600 text-white hover:bg-olive-700 rounded-2xl"
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleAction('download', resume)}
                        className="bg-blue-600 text-white hover:bg-blue-700 rounded-2xl"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="sm" variant="ghost" className="h-9 w-9 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction('duplicate', resume)}>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction('share', resume)}>
                            <Share2 className="w-4 h-4 mr-2" />
                            Share Link
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction('archive', resume)}>
                            <Archive className="w-4 h-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleAction('delete', resume)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <Card className="bg-white/75 backdrop-blur-xl shadow-lg border border-white/60 rounded-3xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="rounded-2xl border-slate-200 hover:bg-slate-50"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Export to LinkedIn
              </Button>
              <Button
                variant="outline"
                className="rounded-2xl border-slate-200 hover:bg-slate-50"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share Portfolio
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="rounded-2xl border-slate-200 hover:bg-slate-50"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Request Feedback
              </Button>
              <Badge className="bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border-0 px-3 py-2">
                Faculty & Peer Reviews Available
              </Badge>
            </div>
          </div>
        </Card>

        {/* Resume Preview Dialog */}
        <Dialog open={!!selectedResume} onOpenChange={() => setSelectedResume(null)}>
          <DialogContent className="max-w-4xl h-[80vh] bg-white rounded-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <span>{selectedResume?.name}</span>
                <div className="flex items-center gap-2">
                  <Badge className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0">
                    {selectedResume?.atsScore}% ATS Score
                  </Badge>
                  <Button size="sm" onClick={() => selectedResume && handleAction('download', selectedResume)}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </DialogTitle>
              <DialogDescription>
                Preview your resume and download it in various formats
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex-1 bg-slate-100 rounded-3xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <FileText className="w-16 h-16 text-slate-400 mx-auto" />
                  <div>
                    <h3 className="font-medium text-slate-800 mb-2">Resume Preview</h3>
                    <p className="text-sm text-slate-600">
                      Full resume preview would be displayed here
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}