import React, { useState } from 'react';
import { 
  ArrowLeft, Brain, Code, MessageSquare, Target, Trophy, Star,
  Play, CheckCircle, Lock, Clock, Zap, Award, TrendingUp, Book,
  Timer, Flame, Coins, ChevronRight, Medal, Heart, Lightbulb
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';

interface SkillsManagementProps {
  onBack: () => void;
  user?: any;
  accessToken?: string;
}

export function SkillsManagement({ onBack }: SkillsManagementProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set(['aptitude-1', 'coding-1']));

  // Skills data with practice modules
  const skills = [
    {
      id: 'aptitude',
      name: 'Aptitude',
      icon: Brain,
      color: 'amber',
      progress: 95,
      level: 'Expert',
      xp: 2450,
      modules: [
        {
          id: 'aptitude-1',
          title: 'Logical Reasoning',
          duration: '10 min',
          difficulty: 'Easy',
          xpReward: 50,
          questions: [
            {
              question: 'If all roses are flowers and some flowers fade quickly, which statement must be true?',
              options: [
                'All roses fade quickly',
                'Some roses may fade quickly',
                'No roses fade quickly',
                'All flowers are roses'
              ],
              correct: 1,
              explanation: 'Since only "some" flowers fade quickly, we cannot make definitive statements about all roses, but some roses could be among those flowers that fade quickly.'
            },
            {
              question: 'What comes next in the series: 2, 6, 12, 20, 30, ?',
              options: ['40', '42', '44', '48'],
              correct: 1,
              explanation: 'The pattern is: 2(+4)→6(+6)→12(+8)→20(+10)→30(+12)→42. Each difference increases by 2.'
            },
            {
              question: 'If 5 machines can make 5 widgets in 5 minutes, how long would it take 100 machines to make 100 widgets?',
              options: ['5 minutes', '20 minutes', '100 minutes', '500 minutes'],
              correct: 0,
              explanation: 'Each machine makes 1 widget in 5 minutes. Therefore, 100 machines can make 100 widgets in 5 minutes (parallel processing).'
            }
          ]
        },
        {
          id: 'aptitude-2',
          title: 'Numerical Ability',
          duration: '15 min',
          difficulty: 'Medium',
          xpReward: 75,
          questions: [
            {
              question: 'A product costs $100. After a 20% discount and then 10% tax, what is the final price?',
              options: ['$80', '$88', '$90', '$92'],
              correct: 1,
              explanation: 'After 20% discount: $100 - $20 = $80. After 10% tax: $80 + $8 = $88.'
            },
            {
              question: 'What is 15% of 200?',
              options: ['25', '30', '35', '40'],
              correct: 1,
              explanation: '15% of 200 = (15/100) × 200 = 30'
            }
          ]
        },
        {
          id: 'aptitude-3',
          title: 'Pattern Recognition',
          duration: '12 min',
          difficulty: 'Hard',
          xpReward: 100,
          locked: true
        }
      ]
    },
    {
      id: 'coding',
      name: 'Coding',
      icon: Code,
      color: 'blue',
      progress: 88,
      level: 'Advanced',
      xp: 2100,
      modules: [
        {
          id: 'coding-1',
          title: 'Array Fundamentals',
          duration: '15 min',
          difficulty: 'Easy',
          xpReward: 60,
          questions: [
            {
              question: 'What is the time complexity of accessing an element in an array by index?',
              options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
              correct: 0,
              explanation: 'Array elements can be accessed directly by index in constant time O(1) because arrays store elements in contiguous memory locations.'
            },
            {
              question: 'Which operation is NOT efficient in arrays?',
              options: ['Access by index', 'Insert at beginning', 'Access last element', 'Find length'],
              correct: 1,
              explanation: 'Inserting at the beginning requires shifting all elements, making it O(n) time complexity, which is inefficient.'
            }
          ]
        },
        {
          id: 'coding-2',
          title: 'String Manipulation',
          duration: '20 min',
          difficulty: 'Medium',
          xpReward: 80,
          questions: [
            {
              question: 'Which method reverses a string in JavaScript?',
              options: [
                'string.reverse()',
                'string.split("").reverse().join("")',
                'string.backward()',
                'reverse(string)'
              ],
              correct: 1,
              explanation: 'JavaScript strings don\'t have a reverse() method. You need to convert to array, reverse, then join back: split("").reverse().join("")'
            }
          ]
        },
        {
          id: 'coding-3',
          title: 'Algorithms & Sorting',
          duration: '25 min',
          difficulty: 'Hard',
          xpReward: 120,
          locked: true
        }
      ]
    },
    {
      id: 'soft-skills',
      name: 'Soft Skills',
      icon: Heart,
      color: 'pink',
      progress: 75,
      level: 'Intermediate',
      xp: 1800,
      modules: [
        {
          id: 'soft-1',
          title: 'Leadership Basics',
          duration: '10 min',
          difficulty: 'Easy',
          xpReward: 50,
          questions: [
            {
              question: 'What is the most important quality of a good leader?',
              options: [
                'Being the smartest person',
                'Effective communication and empathy',
                'Making all decisions alone',
                'Never admitting mistakes'
              ],
              correct: 1,
              explanation: 'Effective leaders communicate well and show empathy, building trust and collaboration within their team.'
            },
            {
              question: 'When facing team conflict, a leader should:',
              options: [
                'Ignore it and hope it resolves',
                'Take sides immediately',
                'Listen to all perspectives and mediate',
                'Remove all conflicting members'
              ],
              correct: 2,
              explanation: 'Good leaders address conflicts by listening to all sides and finding common ground through mediation.'
            }
          ]
        },
        {
          id: 'soft-2',
          title: 'Team Collaboration',
          duration: '15 min',
          difficulty: 'Medium',
          xpReward: 70
        }
      ]
    },
    {
      id: 'communication',
      name: 'Communication',
      icon: MessageSquare,
      color: 'olive',
      progress: 92,
      level: 'Expert',
      xp: 2300,
      modules: [
        {
          id: 'comm-1',
          title: 'Public Speaking',
          duration: '12 min',
          difficulty: 'Easy',
          xpReward: 55,
          questions: [
            {
              question: 'What should you do first when preparing a presentation?',
              options: [
                'Create beautiful slides',
                'Understand your audience',
                'Memorize the entire script',
                'Practice hand gestures'
              ],
              correct: 1,
              explanation: 'Understanding your audience is crucial. It helps you tailor content, tone, and examples to resonate with them effectively.'
            }
          ]
        },
        {
          id: 'comm-2',
          title: 'Business Writing',
          duration: '18 min',
          difficulty: 'Medium',
          xpReward: 75
        }
      ]
    }
  ];

  const handleStartModule = (skill: any, module: any) => {
    if (module.locked) return;
    setSelectedSkill(skill.id);
    setSelectedModule(module);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    // Check if answer is correct
    const isCorrect = selectedAnswer === selectedModule.questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }

    // Move to next question or show results
    if (currentQuestion < selectedModule.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
      // Mark module as completed
      setCompletedModules(new Set([...completedModules, selectedModule.id]));
    }
  };

  const handleBackToModules = () => {
    setSelectedModule(null);
    setSelectedSkill(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'amber':
        return {
          bg: 'from-amber-50 to-amber-100',
          icon: 'from-amber-500 to-amber-600',
          text: 'text-amber-600',
          badge: 'bg-amber-100 text-amber-700',
          button: 'bg-amber-500 hover:bg-amber-600'
        };
      case 'blue':
        return {
          bg: 'from-blue-50 to-blue-100',
          icon: 'from-blue-500 to-blue-600',
          text: 'text-blue-600',
          badge: 'bg-blue-100 text-blue-700',
          button: 'bg-blue-500 hover:bg-blue-600'
        };
      case 'pink':
        return {
          bg: 'from-pink-50 to-pink-100',
          icon: 'from-pink-500 to-pink-600',
          text: 'text-pink-600',
          badge: 'bg-pink-100 text-pink-700',
          button: 'bg-pink-500 hover:bg-pink-600'
        };
      case 'olive':
        return {
          bg: 'from-olive-100 to-olive-200',
          icon: 'from-olive-500 to-olive-600',
          text: 'text-olive-600',
          badge: 'bg-olive-100 text-olive-700',
          button: 'bg-olive-500 hover:bg-olive-600'
        };
      default:
        return {
          bg: 'from-slate-50 to-slate-100',
          icon: 'from-slate-500 to-slate-600',
          text: 'text-slate-600',
          badge: 'bg-slate-100 text-slate-700',
          button: 'bg-slate-500 hover:bg-slate-600'
        };
    }
  };

  // Practice Module View
  if (selectedModule && !showResult) {
    const question = selectedModule.questions[currentQuestion];
    const skill = skills.find(s => s.id === selectedSkill);
    const colors = getColorClasses(skill?.color || 'slate');

    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Button 
              onClick={handleBackToModules}
              variant="outline" 
              className="h-12 w-12 rounded-2xl"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/80">
                Question {currentQuestion + 1} of {selectedModule.questions.length}
              </Badge>
              <Badge className={colors.badge}>
                Score: {score}/{selectedModule.questions.length}
              </Badge>
            </div>
          </div>

          {/* Question Card */}
          <Card className="bg-white/90 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl">
            <CardHeader className={`bg-gradient-to-r ${colors.bg}`}>
              <CardTitle className="text-slate-800">{selectedModule.title}</CardTitle>
              <CardDescription>{question.question}</CardDescription>
            </CardHeader>
            
            <CardContent className="p-6 space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                const showFeedback = selectedAnswer !== null;
                
                return (
                  <button
                    key={index}
                    onClick={() => !showFeedback && handleAnswerSelect(index)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${
                      showFeedback
                        ? isCorrect
                          ? 'bg-green-100 border-2 border-green-500'
                          : isSelected
                            ? 'bg-red-100 border-2 border-red-500'
                            : 'bg-slate-50 border border-slate-200'
                        : isSelected
                          ? `bg-gradient-to-r ${colors.bg} border-2 ${colors.text.replace('text', 'border')}`
                          : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        showFeedback && isCorrect
                          ? 'bg-green-500'
                          : showFeedback && isSelected
                            ? 'bg-red-500'
                            : isSelected
                              ? `bg-gradient-to-br ${colors.icon}`
                              : 'bg-slate-300'
                      }`}>
                        {showFeedback && isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <span className="text-white font-medium">{String.fromCharCode(65 + index)}</span>
                        )}
                      </div>
                      <span className="font-medium text-slate-800">{option}</span>
                    </div>
                  </button>
                );
              })}

              {/* Explanation */}
              {selectedAnswer !== null && (
                <Alert className="bg-blue-50 border-blue-200">
                  <Lightbulb className="w-4 h-4 text-blue-600" />
                  <AlertDescription className="text-blue-900">
                    <strong>Explanation:</strong> {question.explanation}
                  </AlertDescription>
                </Alert>
              )}

              {/* Next Button */}
              <Button
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
                className={`w-full ${colors.button} text-white rounded-xl h-12`}
              >
                {currentQuestion < selectedModule.questions.length - 1 ? 'Next Question' : 'Finish'}
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Results View
  if (showResult) {
    const skill = skills.find(s => s.id === selectedSkill);
    const colors = getColorClasses(skill?.color || 'slate');
    const percentage = Math.round((score / selectedModule.questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="bg-white/90 backdrop-blur-xl shadow-xl border border-white/60 rounded-3xl">
            <CardContent className="p-8 text-center">
              <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${colors.icon} flex items-center justify-center mb-6`}>
                {passed ? <Trophy className="w-12 h-12 text-white" /> : <Target className="w-12 h-12 text-white" />}
              </div>
              
              <h2 className="text-3xl font-semibold text-slate-800 mb-2">
                {passed ? '🎉 Congratulations!' : 'Keep Practicing!'}
              </h2>
              <p className="text-slate-600 mb-6">
                You scored {score} out of {selectedModule.questions.length}
              </p>

              <div className="mb-6">
                <div className="text-5xl font-bold text-slate-800 mb-2">{percentage}%</div>
                <Progress value={percentage} className="h-3" />
              </div>

              {passed && (
                <div className="bg-green-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-center gap-2 text-green-700">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">+{selectedModule.xpReward} XP Earned!</span>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  onClick={handleBackToModules}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl"
                >
                  Back to Skills
                </Button>
                <Button
                  onClick={() => {
                    setCurrentQuestion(0);
                    setSelectedAnswer(null);
                    setShowResult(false);
                    setScore(0);
                  }}
                  className={`flex-1 h-12 rounded-xl ${colors.button} text-white`}
                >
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main Skills Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-25 via-cream-25 to-olive-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button 
            onClick={onBack}
            variant="outline" 
            className="h-12 w-12 rounded-2xl"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl text-slate-800">Skills Management</h1>
            <p className="text-slate-600">Practice and master essential skills for your career</p>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            const colors = getColorClasses(skill.color);
            const completedCount = skill.modules.filter(m => completedModules.has(m.id)).length;
            
            return (
              <Card key={skill.id} className="bg-white/80 backdrop-blur-xl shadow-lg border border-white/50 rounded-2xl">
                <CardHeader className={`bg-gradient-to-r ${colors.bg}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${colors.icon} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-slate-800">{skill.name}</CardTitle>
                        <Badge className={colors.badge}>{skill.level}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-slate-800">{skill.progress}%</div>
                      <div className="text-xs text-slate-600">{skill.xp} XP</div>
                    </div>
                  </div>
                  <Progress value={skill.progress} className="h-2 mt-4" />
                </CardHeader>
                
                <CardContent className="p-6 space-y-3">
                  {skill.modules.map((module) => {
                    const isCompleted = completedModules.has(module.id);
                    const isLocked = module.locked;
                    
                    return (
                      <div 
                        key={module.id}
                        className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
                          isLocked
                            ? 'bg-slate-50 opacity-60'
                            : isCompleted
                              ? 'bg-green-50 border border-green-200'
                              : 'bg-white border border-slate-200 hover:shadow-md cursor-pointer'
                        }`}
                        onClick={() => !isLocked && handleStartModule(skill, module)}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isLocked
                              ? 'bg-slate-200'
                              : isCompleted
                                ? 'bg-green-500'
                                : `bg-gradient-to-br ${colors.icon}`
                          }`}>
                            {isLocked ? (
                              <Lock className="w-5 h-5 text-slate-400" />
                            ) : isCompleted ? (
                              <CheckCircle className="w-5 h-5 text-white" />
                            ) : (
                              <Play className="w-5 h-5 text-white" />
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h4 className="font-medium text-slate-800">{module.title}</h4>
                            <div className="flex items-center gap-3 text-xs text-slate-600 mt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {module.duration}
                              </span>
                              <Badge variant="outline" className="text-xs py-0">
                                {module.difficulty}
                              </Badge>
                              {!isLocked && (
                                <span className="flex items-center gap-1 text-amber-600">
                                  <Zap className="w-3 h-3" />
                                  +{module.xpReward} XP
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {!isLocked && !isCompleted && (
                            <Button size="sm" className={`${colors.button} text-white rounded-lg`}>
                              Practice
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                          )}
                          {isCompleted && (
                            <Badge className="bg-green-100 text-green-700">
                              Completed
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm">
                    <span className="text-slate-600">Progress</span>
                    <span className="font-medium text-slate-800">
                      {completedCount}/{skill.modules.length} modules completed
                    </span>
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