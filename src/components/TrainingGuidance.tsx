import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BookOpen, Video, FileText, Users, TrendingUp, Clock, Play, Download, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const courses = [
  {
    id: 1,
    title: 'Resume Writing Masterclass',
    description: 'Learn to craft compelling resumes that get noticed by recruiters',
    duration: '2 hours',
    level: 'Beginner',
    type: 'video',
    modules: 8,
    enrolled: 1250,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1506784926709-22f1ec395907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBndWlkYW5jZXxlbnwxfHx8fDE3NTg5MTM5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 2,
    title: 'Interview Confidence Builder',
    description: 'Master the art of interviewing with practical techniques and mock interviews',
    duration: '3 hours',
    level: 'Intermediate',
    type: 'interactive',
    modules: 12,
    enrolled: 890,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU4ODI4NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 3,
    title: 'LinkedIn Optimization Guide',
    description: 'Transform your LinkedIn profile into a powerful networking tool',
    duration: '1.5 hours',
    level: 'Beginner',
    type: 'guide',
    modules: 6,
    enrolled: 2100,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1758813240178-19ef760ded2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTg4MjU3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 4,
    title: 'Salary Negotiation Strategies',
    description: 'Learn how to negotiate better compensation packages with confidence',
    duration: '2.5 hours',
    level: 'Advanced',
    type: 'video',
    modules: 10,
    enrolled: 675,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1662052955098-042b46e60c2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwY29tcGFueSUyMGxvZ298ZW58MXx8fHwxNzU4ODg1MTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

const articles = [
  {
    id: 1,
    title: '10 Common Interview Mistakes to Avoid',
    category: 'Interview Tips',
    readTime: '5 min read',
    author: 'Sarah Johnson',
    date: 'Dec 20, 2024',
    excerpt: 'Learn about the most common interview mistakes and how to avoid them to increase your chances of success.'
  },
  {
    id: 2,
    title: 'The Future of Remote Work: What You Need to Know',
    category: 'Career Trends',
    readTime: '7 min read',
    author: 'Mike Chen',
    date: 'Dec 18, 2024',
    excerpt: 'Explore how remote work is evolving and what skills you need to thrive in a distributed workforce.'
  },
  {
    id: 3,
    title: 'Building Your Professional Network in 2025',
    category: 'Networking',
    readTime: '6 min read',
    author: 'Emily Rodriguez',
    date: 'Dec 15, 2024',
    excerpt: 'Strategies for building meaningful professional relationships both online and offline.'
  },
  {
    id: 4,
    title: 'How to Showcase Soft Skills on Your Resume',
    category: 'Resume Writing',
    readTime: '4 min read',
    author: 'David Park',
    date: 'Dec 12, 2024',
    excerpt: 'Discover effective ways to highlight your soft skills and make them stand out to employers.'
  }
];

const webinars = [
  {
    id: 1,
    title: 'Career Pivot: Transitioning to Tech',
    presenter: 'Alex Thompson',
    date: 'Jan 15, 2025',
    time: '2:00 PM EST',
    attendees: 450,
    isUpcoming: true
  },
  {
    id: 2,
    title: 'Building a Personal Brand',
    presenter: 'Maria Garcia',
    date: 'Jan 22, 2025',
    time: '3:00 PM EST',
    attendees: 320,
    isUpcoming: true
  },
  {
    id: 3,
    title: 'Mastering Virtual Interviews',
    presenter: 'James Wilson',
    date: 'Dec 10, 2024',
    time: '1:00 PM EST',
    attendees: 680,
    isUpcoming: false
  }
];

export function TrainingGuidance() {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Training & Guidance</h1>
        </div>
        <p className="text-violet-100 mb-6">
          Accelerate your career growth with expert-led courses, practical guides, and industry insights.
        </p>
        
        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">50+</p>
            <p className="text-violet-100 text-sm">Courses Available</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">12k+</p>
            <p className="text-violet-100 text-sm">Students Enrolled</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">95%</p>
            <p className="text-violet-100 text-sm">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">4.8</p>
            <p className="text-violet-100 text-sm">Average Rating</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="webinars">Webinars</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <ImageWithFallback
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-gray-800">
                        {course.type === 'video' ? 'Video Course' : course.type === 'interactive' ? 'Interactive' : 'Guide'}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 rounded-full p-2">
                        <Play className="h-4 w-4 text-gray-800" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-lg text-gray-900">{course.title}</h3>
                      <div className="flex items-center space-x-1 text-yellow-500">
                        <span className="text-sm font-medium">{course.rating}</span>
                        <span className="text-sm">★</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{course.enrolled.toLocaleString()}</span>
                        </div>
                      </div>
                      <Badge variant="outline">{course.level}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{course.modules} modules</span>
                      <Button size="sm">
                        Start Course
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="articles" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Card key={article.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      By {article.author} • {article.date}
                    </div>
                    <Button variant="ghost" size="sm">
                      Read More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="webinars" className="space-y-6">
          <div className="space-y-4">
            {webinars.map((webinar) => (
              <Card key={webinar.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-lg">{webinar.title}</h3>
                        {webinar.isUpcoming && (
                          <Badge className="bg-green-100 text-green-800">Upcoming</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Presenter: {webinar.presenter}</span>
                        <span>{webinar.date} at {webinar.time}</span>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{webinar.attendees} attendees</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {webinar.isUpcoming ? (
                        <Button>Register Now</Button>
                      ) : (
                        <Button variant="outline">
                          <Video className="mr-2 h-4 w-4" />
                          Watch Recording
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Resume Templates</CardTitle>
                <CardDescription>Professional templates for various industries</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Pack
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Salary Data</CardTitle>
                <CardDescription>Industry salary reports and compensation guides</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <FileText className="mr-2 h-4 w-4" />
                  View Reports
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Community</CardTitle>
                <CardDescription>Join our career-focused community forum</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Users className="mr-2 h-4 w-4" />
                  Join Community
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}