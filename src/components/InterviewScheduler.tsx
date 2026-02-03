import React, { useState } from 'react';
import { 
  ArrowLeft, Calendar, Clock, Video, User, Phone, MapPin,
  Plus, CheckCircle, AlertCircle, PlayCircle, Mic, Camera,
  Settings, BookOpen, Target, Brain, MessageSquare
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';

interface InterviewSchedulerProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function InterviewScheduler({ onBack }: InterviewSchedulerProps) {
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [showNewInterview, setShowNewInterview] = useState(false);

  const upcomingInterviews = [
    {
      id: 1,
      type: 'Mock Interview',
      company: 'AI Interview Assistant',
      position: 'Frontend Developer',
      date: 'Dec 8, 2024',
      time: '2:00 PM',
      duration: '45 mins',
      interviewer: 'AI Assistant',
      format: 'Video Call',
      status: 'confirmed',
      notes: 'Focus on React components and state management',
      difficulty: 'Medium',
      topics: ['React', 'JavaScript', 'Problem Solving']
    },
    {
      id: 2,
      type: 'Real Interview',
      company: 'TechCorp Inc.',
      position: 'Software Engineer Intern',
      date: 'Dec 10, 2024',
      time: '10:30 AM',
      duration: '60 mins',
      interviewer: 'Sarah Johnson',
      format: 'Video Call',
      status: 'confirmed',
      notes: 'Technical round with coding challenges',
      difficulty: 'Hard',
      topics: ['Data Structures', 'Algorithms', 'System Design']
    },
    {
      id: 3,
      type: 'Mock Interview',
      company: 'AI Interview Assistant',
      position: 'UX Designer',
      date: 'Dec 12, 2024',
      time: '4:00 PM',
      duration: '30 mins',
      interviewer: 'AI Assistant',
      format: 'Video Call',
      status: 'pending',
      notes: 'Portfolio review and design thinking process',
      difficulty: 'Easy',
      topics: ['Design Process', 'Portfolio', 'User Research']
    }
  ];

  const pastInterviews = [
    {
      id: 4,
      type: 'Mock Interview',
      company: 'AI Interview Assistant',
      position: 'Backend Developer',
      date: 'Dec 2, 2024',
      time: '3:00 PM',
      duration: '45 mins',
      interviewer: 'AI Assistant',
      format: 'Video Call',
      status: 'completed',
      score: 85,
      feedback: 'Strong technical knowledge, work on communication skills',
      topics: ['Node.js', 'Databases', 'APIs']
    },
    {
      id: 5,
      type: 'Real Interview',
      company: 'StartupHub',
      position: 'Product Manager Intern',
      date: 'Nov 28, 2024',
      time: '11:00 AM',
      duration: '50 mins',
      interviewer: 'Mike Chen',
      format: 'Phone Call',
      status: 'completed',
      score: 92,
      feedback: 'Excellent strategic thinking and communication',
      topics: ['Product Strategy', 'Analytics', 'Leadership']
    }
  ];

  const practiceTopics = [
    {
      id: 1,
      title: 'Technical Coding Interview',
      description: 'Practice data structures, algorithms, and coding problems',
      duration: '60 mins',
      difficulty: 'Hard',
      icon: '💻',
      color: 'blue'
    },
    {
      id: 2,
      title: 'Behavioral Questions',
      description: 'Work on STAR method and common behavioral questions',
      duration: '30 mins',
      difficulty: 'Medium',
      icon: '🗣️',
      color: 'emerald'
    },
    {
      id: 3,
      title: 'System Design',
      description: 'Practice designing scalable systems and architecture',
      duration: '45 mins',
      difficulty: 'Hard',
      icon: '🏗️',
      color: 'violet'
    },
    {
      id: 4,
      title: 'Product Sense',
      description: 'Product management and strategy questions',
      duration: '40 mins',
      difficulty: 'Medium',
      icon: '📱',
      color: 'orange'
    }
  ];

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
          <Button 
            onClick={() => setShowNewInterview(true)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
          >
            <Plus className="w-4 h-4 mr-2" />
            Schedule Interview
          </Button>
        </div>

        {/* Hero Section */}
        <Card className="mb-8 bg-gradient-to-r from-violet-50/50 to-blue-50/50 backdrop-blur-xl shadow-2xl border border-white/60 rounded-3xl overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                    Interview Scheduler
                  </h1>
                </div>
                <p className="text-slate-600 text-lg mb-6">
                  Schedule mock interviews with AI, book real company interviews, and practice with targeted sessions to ace your next opportunity.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Brain className="w-4 h-4 text-violet-600" />
                    <span className="font-medium text-slate-700">AI Mock Interviews</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Video className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-slate-700">Video & Phone</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-xl">
                    <Target className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium text-slate-700">Targeted Practice</span>
                  </div>
                </div>
              </div>
              <div className="text-6xl">🎯</div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Practice Section */}
        <Card className="mb-8 bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <PlayCircle className="w-4 h-4 text-white" />
              </div>
              Quick Practice Sessions
            </CardTitle>
            <CardDescription>
              Start a practice interview session instantly with AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {practiceTopics.map((topic) => (
                <Card key={topic.id} className="bg-gradient-to-br from-slate-50/50 to-white/50 border border-slate-200/50 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <div className="text-3xl mb-3">{topic.icon}</div>
                      <h4 className="font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {topic.title}
                      </h4>
                      <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                        {topic.description}
                      </p>
                      <div className="flex justify-between items-center text-xs text-slate-500 mb-3">
                        <span>{topic.duration}</span>
                        <Badge 
                          className={`${
                            topic.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                            topic.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-red-50 text-red-700'
                          }`}
                        >
                          {topic.difficulty}
                        </Badge>
                      </div>
                      <Button 
                        size="sm" 
                        className={`w-full rounded-xl ${
                          topic.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                          topic.color === 'emerald' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                          topic.color === 'violet' ? 'bg-gradient-to-r from-violet-500 to-violet-600' :
                          'bg-gradient-to-r from-orange-500 to-orange-600'
                        } text-white hover:shadow-lg transition-all duration-200`}
                      >
                        Start Practice
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Interview Schedule Tabs */}
        <Card className="bg-white/75 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                Interview Schedule
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  variant={selectedTab === 'upcoming' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTab('upcoming')}
                  className="rounded-xl"
                >
                  Upcoming
                </Button>
                <Button
                  variant={selectedTab === 'past' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTab('past')}
                  className="rounded-xl"
                >
                  Past
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {(selectedTab === 'upcoming' ? upcomingInterviews : pastInterviews).map((interview) => (
                <Card key={interview.id} className="bg-gradient-to-r from-slate-50/50 to-white/50 border border-slate-200/50">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      
                      {/* Interview Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="font-semibold text-slate-800">{interview.position}</h3>
                              <Badge 
                                className={`${
                                  interview.type === 'Mock Interview' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {interview.type}
                              </Badge>
                            </div>
                            <p className="text-slate-600">{interview.company}</p>
                            <p className="text-sm text-slate-500">with {interview.interviewer}</p>
                          </div>
                          
                          {selectedTab === 'upcoming' && (
                            <Badge 
                              className={`${
                                interview.status === 'confirmed' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                              }`}
                            >
                              {interview.status}
                            </Badge>
                          )}
                          
                          {selectedTab === 'past' && 'score' in interview && (
                            <div className="text-right">
                              <div className="text-2xl font-bold text-slate-800">{interview.score}%</div>
                              <div className="text-sm text-slate-500">Score</div>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-slate-600">
                            <Calendar className="w-4 h-4" />
                            {interview.date}
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Clock className="w-4 h-4" />
                            {interview.time} ({interview.duration})
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            {interview.format === 'Video Call' ? <Video className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                            {interview.format}
                          </div>
                          {'difficulty' in interview && (
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-slate-600" />
                              <Badge 
                                className={`${
                                  interview.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                                  interview.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                                  'bg-red-50 text-red-700'
                                }`}
                              >
                                {interview.difficulty}
                              </Badge>
                            </div>
                          )}
                        </div>

                        {interview.topics && (
                          <div className="mt-3">
                            <div className="flex flex-wrap gap-2">
                              {interview.topics.map((topic, index) => (
                                <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {interview.notes && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-xl">
                            <p className="text-sm text-slate-600">{interview.notes}</p>
                          </div>
                        )}

                        {'feedback' in interview && interview.feedback && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-xl">
                            <p className="text-sm text-blue-700 font-medium">Feedback:</p>
                            <p className="text-sm text-slate-600">{interview.feedback}</p>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {selectedTab === 'upcoming' && (
                          <>
                            <Button 
                              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                              size="sm"
                            >
                              {interview.format === 'Video Call' ? (
                                <>
                                  <Video className="w-4 h-4 mr-2" />
                                  Join Call
                                </>
                              ) : (
                                <>
                                  <Phone className="w-4 h-4 mr-2" />
                                  Call
                                </>
                              )}
                            </Button>
                            <Button variant="outline" size="sm" className="rounded-xl">
                              <Settings className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        
                        {selectedTab === 'past' && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="rounded-xl"
                            >
                              <BookOpen className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                            <Button 
                              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                              size="sm"
                            >
                              <PlayCircle className="w-4 h-4 mr-2" />
                              Practice Again
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Schedule New Interview Modal would go here */}
        {showNewInterview && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <Card className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Schedule New Interview</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowNewInterview(false)}
                  >
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Interview Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mock">Mock Interview</SelectItem>
                        <SelectItem value="real">Real Interview</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Position</label>
                    <Input placeholder="e.g. Frontend Developer" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <Input placeholder="Company name" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Time</label>
                    <Input type="time" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Notes</label>
                  <Textarea placeholder="Any specific topics or notes..." />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    onClick={() => setShowNewInterview(false)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl"
                  >
                    Schedule Interview
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowNewInterview(false)}
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

      </div>
    </div>
  );
}