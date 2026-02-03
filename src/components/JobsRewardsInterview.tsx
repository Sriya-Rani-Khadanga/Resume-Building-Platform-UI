import React, { useState } from 'react';
import { MapPin, Clock, DollarSign, Bookmark, ExternalLink, Gift, Trophy, Star, Play, ChevronRight, Zap, Target, Heart, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface JobsRewardsInterviewProps {
  onBack: () => void;
}

export function JobsRewardsInterview({ onBack }: JobsRewardsInterviewProps) {
  const [activeTab, setActiveTab] = useState('jobs');

  const jobMatches = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$85K - $120K',
      posted: '2 days ago',
      match: 95,
      logo: 'https://images.unsplash.com/photo-1612903351342-7ac49118e891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ29zJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODk3NzM1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['React', 'TypeScript', 'Node.js'],
      saved: false
    },
    {
      id: 2,
      title: 'Software Engineer Intern',
      company: 'InnovateLab',
      location: 'Remote',
      type: 'Internship',
      salary: '$25/hour',
      posted: '5 days ago',
      match: 88,
      logo: 'https://images.unsplash.com/photo-1612903351342-7ac49118e891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ29zJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODk3NzM1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['Python', 'Django', 'PostgreSQL'],
      saved: true
    },
    {
      id: 3,
      title: 'Junior Data Analyst',
      company: 'DataDriven Solutions',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$65K - $85K',
      posted: '1 week ago',
      match: 82,
      logo: 'https://images.unsplash.com/photo-1612903351342-7ac49118e891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGxvZ29zJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODk3NzM1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['SQL', 'Python', 'Tableau'],
      saved: false
    }
  ];

  const rewards = [
    {
      id: 1,
      title: 'Resume Builder Pro',
      description: 'Unlock premium templates and AI suggestions',
      cost: 500,
      type: 'feature',
      icon: Star
    },
    {
      id: 2,
      title: '20% Off Course Bundle',
      description: 'Professional development courses',
      cost: 300,
      type: 'discount',
      icon: Gift
    },
    {
      id: 3,
      title: 'Priority Job Alerts',
      description: 'Get notified first about new opportunities',
      cost: 200,
      type: 'feature',
      icon: Zap
    },
    {
      id: 4,
      title: 'Career Coaching Session',
      description: '1-on-1 session with career expert',
      cost: 1000,
      type: 'service',
      icon: Target
    }
  ];

  const interviewQuestions = [
    {
      category: 'Technical',
      questions: [
        {
          question: 'Explain the difference between let, const, and var in JavaScript',
          difficulty: 'Medium',
          color: 'orange'
        },
        {
          question: 'What is the time complexity of binary search?',
          difficulty: 'Easy',
          color: 'emerald'
        },
        {
          question: 'How would you optimize a slow database query?',
          difficulty: 'Hard',
          color: 'red'
        }
      ]
    },
    {
      category: 'Behavioral',
      questions: [
        {
          question: 'Tell me about a time when you had to work under pressure',
          difficulty: 'Medium',
          color: 'orange'
        },
        {
          question: 'Describe a situation where you had to learn something quickly',
          difficulty: 'Easy',
          color: 'emerald'
        },
        {
          question: 'How do you handle conflicts with team members?',
          difficulty: 'Medium',
          color: 'orange'
        }
      ]
    }
  ];

  const renderJobs = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl text-slate-800">Job Matches</h2>
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
          {jobMatches.length} Perfect Matches
        </Badge>
      </div>
      
      <div className="space-y-4">
        {jobMatches.map((job) => (
          <div key={job.id} className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <ImageWithFallback
                src={job.logo}
                alt={`${job.company} logo`}
                className="w-16 h-16 rounded-2xl object-cover bg-slate-100"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl text-slate-800 mb-1">{job.title}</h3>
                    <p className="text-slate-600">{job.company}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="text-right text-sm">
                      <div className="text-emerald-600">{job.match}% Match</div>
                      <div className="text-slate-500">{job.posted}</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 rounded-xl hover:bg-slate-100"
                    >
                      <Bookmark className={`w-5 h-5 ${job.saved ? 'fill-current text-emerald-600' : 'text-slate-400'}`} />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="rounded-xl">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" className="rounded-xl">
                      View Details
                    </Button>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
                      Apply Now
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRewards = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl text-slate-800">Supercoins Rewards</h2>
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl p-6 inline-flex items-center gap-4">
          <Trophy className="w-8 h-8" />
          <div>
            <div className="text-2xl">1,250</div>
            <div className="text-sm opacity-90">Available Supercoins</div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rewards.map((reward) => {
          const Icon = reward.icon;
          return (
            <div key={reward.id} className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg text-slate-800 mb-2">{reward.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{reward.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="text-slate-700">{reward.cost} coins</span>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                      disabled={reward.cost > 1250}
                    >
                      Redeem
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50">
        <h3 className="text-lg text-slate-800 mb-4">How to Earn More Supercoins</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Complete career survey</span>
            <Badge className="bg-emerald-100 text-emerald-700">+100 coins</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Update resume</span>
            <Badge className="bg-emerald-100 text-emerald-700">+50 coins</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Apply to 5 jobs</span>
            <Badge className="bg-emerald-100 text-emerald-700">+200 coins</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-700">Daily login streak (7 days)</span>
            <Badge className="bg-emerald-100 text-emerald-700">+150 coins</Badge>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInterview = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl text-slate-800">Interview Preparation</h2>
        <p className="text-slate-600">Practice with common questions and build confidence</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {interviewQuestions.map((category) => (
          <div key={category.category} className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50">
            <h3 className="text-xl text-slate-800 mb-6">{category.category} Questions</h3>
            
            <div className="space-y-4">
              {category.questions.map((item, index) => (
                <div key={index} className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-slate-800 group-hover:text-slate-900 flex-1 pr-4">
                      {item.question}
                    </p>
                    <Play className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors flex-shrink-0" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge 
                      className={`bg-${item.color}-100 text-${item.color}-700 hover:bg-${item.color}-100`}
                    >
                      {item.difficulty}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
              Start Practice Session
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 text-center">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-lg text-slate-800 mb-2">Mock Interviews</h3>
          <p className="text-sm text-slate-600 mb-4">Practice with AI interviewer</p>
          <Button variant="outline" className="rounded-xl">
            Start Session
          </Button>
        </div>
        
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg text-slate-800 mb-2">Confidence Building</h3>
          <p className="text-sm text-slate-600 mb-4">Tips to reduce interview anxiety</p>
          <Button variant="outline" className="rounded-xl">
            Learn More
          </Button>
        </div>
        
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Star className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="text-lg text-slate-800 mb-2">Success Stories</h3>
          <p className="text-sm text-slate-600 mb-4">Learn from others' experiences</p>
          <Button variant="outline" className="rounded-xl">
            Read Stories
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-25 to-cream-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={onBack}
                className="h-12 w-12 rounded-2xl border-slate-200 p-0 flex items-center justify-center"
              >
                <ArrowLeft className="w-6 h-6" />
              </Button>
              <h1 className="text-4xl text-slate-800">Career Hub</h1>
            </div>
          </div>
          
          <div className="text-center">
            <TabsList className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 shadow-lg border border-white/50 inline-flex">
              <TabsTrigger 
                value="jobs" 
                className="rounded-xl px-6 py-3 data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
              >
                Job Matches
              </TabsTrigger>
              <TabsTrigger 
                value="rewards" 
                className="rounded-xl px-6 py-3 data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
              >
                Rewards
              </TabsTrigger>
              <TabsTrigger 
                value="interview" 
                className="rounded-xl px-6 py-3 data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
              >
                Interview Prep
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="jobs">
            {renderJobs()}
          </TabsContent>

          <TabsContent value="rewards">
            {renderRewards()}
          </TabsContent>

          <TabsContent value="interview">
            {renderInterview()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}