import React, { useState } from 'react';
import { 
  ArrowLeft, MapPin, Calendar, Clock, Briefcase, Building, 
  Filter, Search, Heart, BookmarkPlus, ExternalLink,
  GraduationCap, DollarSign, Users, Globe, Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface InternshipPortalProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function InternshipPortal({ onBack }: InternshipPortalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [savedInternships, setSavedInternships] = useState<number[]>([]);

  const internships = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Remote',
      duration: '3 months',
      stipend: '$2,000/month',
      posted: '2 days ago',
      deadline: 'Dec 15, 2024',
      logo: '🚀',
      description: 'Work on React applications and learn modern web development practices.',
      requirements: ['React', 'JavaScript', 'HTML/CSS'],
      level: 'Beginner',
      applicants: 45,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Data Science Intern',
      company: 'DataViz Solutions',
      location: 'New York, NY',
      type: 'Hybrid',
      duration: '6 months',
      stipend: '$2,500/month',
      posted: '1 week ago',
      deadline: 'Dec 20, 2024',
      logo: '📊',
      description: 'Analyze large datasets and build predictive models using Python and ML.',
      requirements: ['Python', 'Pandas', 'Machine Learning'],
      level: 'Intermediate',
      applicants: 78,
      rating: 4.6
    },
    {
      id: 3,
      title: 'UX Design Intern',
      company: 'Creative Studio',
      location: 'Austin, TX',
      type: 'On-site',
      duration: '4 months',
      stipend: '$1,800/month',
      posted: '3 days ago',
      deadline: 'Jan 5, 2025',
      logo: '🎨',
      description: 'Design user interfaces and conduct user research for mobile applications.',
      requirements: ['Figma', 'User Research', 'Prototyping'],
      level: 'Beginner',
      applicants: 32,
      rating: 4.7
    },
    {
      id: 4,
      title: 'Backend Engineer Intern',
      company: 'CloudTech Systems',
      location: 'Seattle, WA',
      type: 'Remote',
      duration: '6 months',
      stipend: '$2,800/month',
      posted: '5 days ago',
      deadline: 'Dec 25, 2024',
      logo: '☁️',
      description: 'Build scalable APIs and work with cloud infrastructure using Node.js.',
      requirements: ['Node.js', 'AWS', 'Database Design'],
      level: 'Intermediate',
      applicants: 67,
      rating: 4.9
    },
    {
      id: 5,
      title: 'Product Management Intern',
      company: 'StartupHub',
      location: 'Boston, MA',
      type: 'Hybrid',
      duration: '4 months',
      stipend: '$2,200/month',
      posted: '1 day ago',
      deadline: 'Dec 30, 2024',
      logo: '💼',
      description: 'Learn product strategy and work directly with cross-functional teams.',
      requirements: ['Analytics', 'Communication', 'Strategy'],
      level: 'Beginner',
      applicants: 28,
      rating: 4.5
    },
    {
      id: 6,
      title: 'DevOps Intern',
      company: 'Infrastructure Pro',
      location: 'Denver, CO',
      type: 'On-site',
      duration: '5 months',
      stipend: '$2,600/month',
      posted: '4 days ago',
      deadline: 'Jan 10, 2025',
      logo: '⚙️',
      description: 'Automate deployment processes and manage cloud infrastructure.',
      requirements: ['Docker', 'Kubernetes', 'CI/CD'],
      level: 'Advanced',
      applicants: 41,
      rating: 4.8
    }
  ];

  const toggleSave = (internshipId: number) => {
    setSavedInternships(prev => 
      prev.includes(internshipId) 
        ? prev.filter(id => id !== internshipId)
        : [...prev, internshipId]
    );
  };

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         internship.type.toLowerCase() === selectedFilter ||
                         internship.level.toLowerCase() === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-50 to-peach-50">
      <div className="p-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="outline"
              size="sm"
              className="bg-white/80 backdrop-blur-sm border-white/60 hover:bg-white/90"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50/50 to-violet-50/50 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-violet-600 rounded-2xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                    Internship Portal
                  </h1>
                </div>
                <p className="text-slate-600 text-lg mb-6">
                  Discover amazing internship opportunities from top companies. Build experience, earn while you learn, and kickstart your career.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Building className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-slate-700">500+ Companies</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <GraduationCap className="w-4 h-4 text-violet-600" />
                    <span className="font-medium text-slate-700">All Skill Levels</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium text-slate-700">Paid Opportunities</span>
                  </div>
                </div>
              </div>
              <div className="text-6xl">🎯</div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="mb-8 bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search internships, companies, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/80 border-white/60 rounded-xl"
                />
              </div>
              <div className="flex gap-3">
                <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                  <SelectTrigger className="w-48 bg-white/80 border-white/60 rounded-xl">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Internships</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="on-site">On-site</SelectItem>
                    <SelectItem value="beginner">Beginner Level</SelectItem>
                    <SelectItem value="intermediate">Intermediate Level</SelectItem>
                    <SelectItem value="advanced">Advanced Level</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Internship Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {filteredInternships.map((internship) => (
            <Card key={internship.id} className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl hover:shadow-2xl transition-all duration-200 group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center text-2xl">
                      {internship.logo}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {internship.title}
                      </h3>
                      <p className="text-slate-600">{internship.company}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSave(internship.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart 
                      className={`w-4 h-4 ${savedInternships.includes(internship.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} 
                    />
                  </Button>
                </div>

                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {internship.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {internship.requirements.slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-4 h-4" />
                      {internship.location}
                    </div>
                    <Badge 
                      className={`${
                        internship.type === 'Remote' ? 'bg-emerald-50 text-emerald-700' :
                        internship.type === 'Hybrid' ? 'bg-blue-50 text-blue-700' :
                        'bg-orange-50 text-orange-700'
                      }`}
                    >
                      {internship.type}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      {internship.duration}
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-medium">
                      <DollarSign className="w-4 h-4" />
                      {internship.stipend}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Users className="w-4 h-4" />
                      {internship.applicants} applicants
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-slate-600">{internship.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      Deadline: {internship.deadline}
                    </div>
                    <Badge 
                      className={`${
                        internship.level === 'Beginner' ? 'bg-green-50 text-green-700' :
                        internship.level === 'Intermediate' ? 'bg-yellow-50 text-yellow-700' :
                        'bg-red-50 text-red-700'
                      }`}
                    >
                      {internship.level}
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200">
                    Apply Now
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-white/80 border-white/60 hover:bg-white/90"
                  >
                    <BookmarkPlus className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { title: 'Total Opportunities', value: '1,247', icon: Briefcase, color: 'blue' },
            { title: 'Applications Sent', value: '23', icon: Globe, color: 'emerald' },
            { title: 'Saved Internships', value: savedInternships.length.toString(), icon: Heart, color: 'rose' },
            { title: 'Interview Invites', value: '3', icon: Calendar, color: 'violet' }
          ].map((stat, index) => (
            <Card key={index} className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    stat.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                    stat.color === 'emerald' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                    stat.color === 'rose' ? 'bg-gradient-to-br from-rose-500 to-rose-600' :
                    'bg-gradient-to-br from-violet-500 to-violet-600'
                  }`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                    <p className="text-sm text-slate-600">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}