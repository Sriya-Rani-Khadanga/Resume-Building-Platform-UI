import React, { useState } from 'react';
import { 
  ArrowLeft, BookOpen, PlayCircle, Clock, Users, Award, CheckCircle,
  Star, Target, TrendingUp, Brain, Code, Briefcase, Globe, Camera,
  Headphones, FileText, Zap, Shield, ChevronRight, Lock, Download,
  Video, Lightbulb, MessageSquare, Monitor, Database, Cpu
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface TrainingModulesProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function TrainingModules({ onBack }: TrainingModulesProps) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(new Set(['lesson-1-1', 'lesson-1-2', 'lesson-2-1']));

  const courses = [
    {
      id: 'python-bootcamp',
      title: 'Python Programming Bootcamp',
      description: 'Master Python from basics to advanced programming concepts',
      category: 'Coding',
      duration: '12 weeks',
      students: 3421,
      rating: 4.9,
      progress: 65,
      instructor: 'David Park',
      difficulty: 'Beginner',
      color: 'blue',
      icon: Code,
      modules: [
        {
          id: 'module-1',
          title: 'Python Fundamentals',
          description: 'Variables, data types, and basic operations',
          lessons: [
            {
              id: 'lesson-1-1',
              title: 'Introduction to Python',
              duration: '15 min',
              type: 'video',
              content: {
                videoUrl: 'https://example.com/python-intro.mp4',
                description: 'Welcome to Python! In this lesson, you\'ll learn what Python is, why it\'s popular, and set up your development environment.',
                keyPoints: [
                  'Python is a versatile, beginner-friendly programming language',
                  'Used in web development, data science, AI, and automation',
                  'Setting up Python and choosing an IDE',
                  'Writing your first "Hello, World!" program'
                ],
                quiz: [
                  {
                    question: 'What makes Python popular among beginners?',
                    options: ['Complex syntax', 'Simple and readable syntax', 'No documentation', 'Limited libraries'],
                    correct: 1
                  }
                ]
              }
            },
            {
              id: 'lesson-1-2',
              title: 'Variables and Data Types',
              duration: '20 min',
              type: 'interactive',
              content: {
                description: 'Learn how to store data using variables and understand different data types in Python.',
                keyPoints: [
                  'Creating and naming variables',
                  'Understanding strings, integers, floats, and booleans',
                  'Type conversion and checking types',
                  'Best practices for variable naming'
                ],
                codeExample: `# Variables and Data Types
name = "Alice"          # String
age = 25               # Integer
height = 5.6           # Float
is_student = True      # Boolean

print(f"Name: {name}")
print(f"Age: {age}")
print(f"Height: {height}")
print(f"Is Student: {is_student}")

# Type checking
print(type(name))      # <class 'str'>
print(type(age))       # <class 'int'>`,
                exercise: 'Create variables for your personal information and print them using f-strings.'
              }
            },
            {
              id: 'lesson-1-3',
              title: 'Control Structures',
              duration: '25 min',
              type: 'video',
              locked: false,
              content: {
                description: 'Master if-else statements and loops to control program flow.',
                keyPoints: [
                  'If, elif, and else statements',
                  'For loops with ranges and lists',
                  'While loops and loop control',
                  'Nested loops and conditions'
                ]
              }
            }
          ]
        },
        {
          id: 'module-2',
          title: 'Data Structures',
          description: 'Lists, dictionaries, sets, and tuples',
          lessons: [
            {
              id: 'lesson-2-1',
              title: 'Working with Lists',
              duration: '18 min',
              type: 'interactive',
              content: {
                description: 'Learn to create, modify, and manipulate lists in Python.',
                keyPoints: [
                  'Creating and accessing lists',
                  'List methods: append, remove, pop, extend',
                  'List slicing and indexing',
                  'List comprehensions'
                ],
                codeExample: `# Working with Lists
fruits = ["apple", "banana", "orange"]

# Adding elements
fruits.append("grape")
fruits.extend(["mango", "kiwi"])

# Accessing elements
print(fruits[0])       # apple
print(fruits[-1])      # kiwi

# List slicing
print(fruits[1:3])     # ['banana', 'orange']

# List comprehension
squared = [x**2 for x in range(5)]
print(squared)         # [0, 1, 4, 9, 16]`
              }
            },
            {
              id: 'lesson-2-2',
              title: 'Dictionaries and Sets',
              duration: '22 min',
              type: 'video',
              locked: false
            }
          ]
        }
      ]
    },
    {
      id: 'web-development',
      title: 'Full-Stack Web Development',
      description: 'Build modern web applications with HTML, CSS, JavaScript, and React',
      category: 'Coding',
      duration: '16 weeks',
      students: 2156,
      rating: 4.8,
      progress: 30,
      instructor: 'Sarah Johnson',
      difficulty: 'Intermediate',
      color: 'green',
      icon: Globe,
      modules: [
        {
          id: 'module-1',
          title: 'HTML & CSS Fundamentals',
          description: 'Building the structure and styling of web pages',
          lessons: [
            {
              id: 'lesson-1-1',
              title: 'HTML Structure and Semantics',
              duration: '20 min',
              type: 'video'
            },
            {
              id: 'lesson-1-2',
              title: 'CSS Styling and Layout',
              duration: '25 min',
              type: 'interactive'
            }
          ]
        }
      ]
    },
    {
      id: 'data-science',
      title: 'Data Science with Python',
      description: 'Analyze data and build machine learning models',
      category: 'Technical Skills',
      duration: '14 weeks',
      students: 1834,
      rating: 4.7,
      progress: 0,
      instructor: 'Dr. Maria Rodriguez',
      difficulty: 'Advanced',
      color: 'purple',
      icon: TrendingUp,
      modules: [
        {
          id: 'module-1',
          title: 'Data Analysis Fundamentals',
          description: 'Introduction to pandas, numpy, and data visualization',
          lessons: [
            {
              id: 'lesson-1-1',
              title: 'Introduction to Data Science',
              duration: '18 min',
              type: 'video'
            }
          ]
        }
      ]
    }
  ];

  const markLessonComplete = (lessonId: string) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]));
  };

  // Course List View
  if (!selectedCourse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button 
              onClick={onBack}
              variant="outline" 
              className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl text-slate-800">Training Modules</h1>
              <p className="text-slate-600">Learn with structured courses and hands-on practice</p>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl text-slate-800 mb-1">{courses.length}</div>
                <div className="text-sm text-slate-600">Available Courses</div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl text-slate-800 mb-1">{completedLessons.size}</div>
                <div className="text-sm text-slate-600">Completed Lessons</div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-2xl text-slate-800 mb-1">2</div>
                <div className="text-sm text-slate-600">Certificates Earned</div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl text-slate-800 mb-1">89%</div>
                <div className="text-sm text-slate-600">Avg. Progress</div>
              </CardContent>
            </Card>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => {
              const Icon = course.icon;
              const getColorClasses = (color: string) => {
                switch (color) {
                  case 'blue': return 'from-blue-500 to-blue-600';
                  case 'green': return 'from-green-500 to-green-600';
                  case 'purple': return 'from-purple-500 to-purple-600';
                  default: return 'from-blue-500 to-blue-600';
                }
              };

              return (
                <Card key={course.id} className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 group rounded-2xl overflow-hidden">
                  <div className="relative p-6 bg-gradient-to-r from-slate-50 to-slate-100">
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(course.color)} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 mb-1">{course.title}</h3>
                        <p className="text-sm text-slate-600 mb-2">{course.description}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Clock className="w-3 h-3" />
                          <span>{course.duration}</span>
                          <span>•</span>
                          <Users className="w-3 h-3" />
                          <span>{course.students.toLocaleString()} students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-slate-600">{course.rating}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {course.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Progress</span>
                          <span className="text-slate-800">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-sm text-slate-600">
                          by {course.instructor}
                        </div>
                        <Button 
                          onClick={() => setSelectedCourse(course)}
                          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl px-6"
                        >
                          {course.progress > 0 ? 'Continue' : 'Start Course'}
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Course Content View
  if (selectedCourse && !selectedLesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button 
              onClick={() => setSelectedCourse(null)}
              variant="outline" 
              className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl text-slate-800">{selectedCourse.title}</h1>
              <p className="text-slate-600">{selectedCourse.description}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-semibold text-slate-800">{selectedCourse.progress}%</div>
              <div className="text-sm text-slate-600">Complete</div>
            </div>
          </div>

          {/* Course Progress */}
          <Card className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800">Course Progress</h3>
                <Badge className="bg-blue-100 text-blue-700">
                  {completedLessons.size} lessons completed
                </Badge>
              </div>
              <Progress value={selectedCourse.progress} className="h-3" />
            </CardContent>
          </Card>

          {/* Modules */}
          <div className="space-y-6">
            {selectedCourse.modules.map((module, moduleIndex) => (
              <Card key={module.id} className="bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                      <span className="text-sm font-semibold text-blue-600">{moduleIndex + 1}</span>
                    </div>
                    {module.title}
                  </CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="p-6 pt-0">
                  <div className="space-y-3">
                    {module.lessons.map((lesson, lessonIndex) => {
                      const isCompleted = completedLessons.has(lesson.id);
                      const isLocked = lesson.locked || (lessonIndex > 0 && !completedLessons.has(module.lessons[lessonIndex - 1].id));
                      
                      return (
                        <div 
                          key={lesson.id}
                          className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${
                            isLocked 
                              ? 'bg-slate-50 border-slate-200 opacity-60' 
                              : isCompleted
                                ? 'bg-green-50 border-green-200 hover:bg-green-100'
                                : 'bg-white border-slate-200 hover:bg-slate-50 cursor-pointer'
                          }`}
                          onClick={() => !isLocked && setSelectedLesson(lesson)}
                        >
                          <div className="flex items-center gap-3">
                            {isLocked ? (
                              <Lock className="w-5 h-5 text-slate-400" />
                            ) : isCompleted ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : lesson.type === 'video' ? (
                              <PlayCircle className="w-5 h-5 text-blue-600" />
                            ) : (
                              <Monitor className="w-5 h-5 text-purple-600" />
                            )}
                            
                            <div className="flex-1">
                              <h4 className="font-medium text-slate-800">{lesson.title}</h4>
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Clock className="w-3 h-3" />
                                <span>{lesson.duration}</span>
                                <span>•</span>
                                <span className="capitalize">{lesson.type}</span>
                              </div>
                            </div>
                          </div>
                          
                          {!isLocked && (
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Lesson Content View
  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button 
            onClick={() => setSelectedLesson(null)}
            variant="outline" 
            className="h-12 w-12 rounded-2xl border-slate-200 hover:bg-slate-50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl text-slate-800">{selectedLesson.title}</h1>
            <p className="text-slate-600">{selectedCourse.title}</p>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-600" />
            <span className="text-slate-600">{selectedLesson.duration}</span>
          </div>
        </div>

        {/* Lesson Content */}
        <Card className="bg-white/90 backdrop-blur-xl shadow-xl border border-white/60 rounded-2xl">
          <CardContent className="p-8">
            {selectedLesson.type === 'video' && (
              <div className="mb-8">
                <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center text-white">
                    <PlayCircle className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <p className="text-lg">Video Player</p>
                    <p className="text-sm opacity-60">"{selectedLesson.title}"</p>
                  </div>
                </div>
              </div>
            )}

            {selectedLesson.content && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">What You'll Learn</h3>
                  <p className="text-slate-700 leading-relaxed mb-6">{selectedLesson.content.description}</p>
                  
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Key Learning Points
                    </h4>
                    <ul className="space-y-2">
                      {selectedLesson.content.keyPoints?.map((point, index) => (
                        <li key={index} className="flex items-start gap-2 text-blue-800">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedLesson.content.codeExample && (
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                      <Code className="w-5 h-5" />
                      Code Example
                    </h4>
                    <div className="bg-slate-900 rounded-xl p-6 overflow-x-auto">
                      <pre className="text-green-400 text-sm leading-relaxed">
                        <code>{selectedLesson.content.codeExample}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {selectedLesson.content.exercise && (
                  <div className="bg-orange-50 rounded-xl p-6">
                    <h4 className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Practice Exercise
                    </h4>
                    <p className="text-orange-800">{selectedLesson.content.exercise}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                  <Button 
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Resources
                  </Button>
                  
                  <Button 
                    onClick={() => {
                      markLessonComplete(selectedLesson.id);
                      setSelectedLesson(null);
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Mark Complete
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}