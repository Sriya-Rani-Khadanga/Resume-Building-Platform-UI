import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { CheckCircle, Circle, ArrowRight, ArrowLeft } from 'lucide-react';

const surveyQuestions = [
  {
    id: 1,
    question: "What's your primary area of interest?",
    options: [
      "Technology & Software Development",
      "Business & Finance",
      "Healthcare & Medicine",
      "Creative Arts & Design",
      "Education & Training",
      "Engineering & Manufacturing"
    ]
  },
  {
    id: 2,
    question: "What type of work environment do you prefer?",
    options: [
      "Remote/Work from home",
      "Traditional office setting",
      "Hybrid (mix of remote and office)",
      "Field work/On-site",
      "Co-working spaces",
      "No preference"
    ]
  },
  {
    id: 3,
    question: "What's your current experience level?",
    options: [
      "Student/Fresh graduate",
      "1-2 years experience",
      "3-5 years experience",
      "5-10 years experience",
      "10+ years experience",
      "Career changer"
    ]
  },
  {
    id: 4,
    question: "Which skills do you want to develop most?",
    options: [
      "Technical/Programming skills",
      "Leadership & Management",
      "Communication & Presentation",
      "Data Analysis & Research",
      "Creative & Design skills",
      "Sales & Marketing"
    ]
  },
  {
    id: 5,
    question: "What's your preferred company size?",
    options: [
      "Startup (1-50 employees)",
      "Small company (51-200 employees)",
      "Medium company (201-1000 employees)",
      "Large corporation (1000+ employees)",
      "Government/Public sector",
      "No preference"
    ]
  }
];

export function CareerSurvey() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const progress = ((currentQuestion + 1) / surveyQuestions.length) * 100;
  const isLastQuestion = currentQuestion === surveyQuestions.length - 1;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setIsCompleted(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentQuestion(currentQuestion - 1);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-8 text-white text-center">
          <CheckCircle className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Survey Completed!</h1>
          <p className="text-green-100">Thank you for completing our career assessment</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Career Insights</CardTitle>
            <CardDescription>Based on your responses, here are some insights about your career preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">Recommended Path</h3>
                <p className="text-blue-700 text-sm">Based on your interests in technology and preference for remote work</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-medium text-purple-900 mb-2">Skills to Develop</h3>
                <p className="text-purple-700 text-sm">Focus on technical skills and communication abilities</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-medium text-green-900 mb-2">Company Match</h3>
                <p className="text-green-700 text-sm">Startups and medium-sized tech companies would be ideal</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h3 className="font-medium text-orange-900 mb-2">Next Steps</h3>
                <p className="text-orange-700 text-sm">Consider building a portfolio and networking in your field</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button onClick={handleRestart} variant="outline">
                Retake Survey
              </Button>
              <Button className="flex-1">
                View Personalized Recommendations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = surveyQuestions[currentQuestion];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Career Assessment Survey</h1>
        <p className="text-purple-100 mb-6">Help us understand your career goals and preferences</p>
        
        {/* Progress bar */}
        <div className="bg-white/20 rounded-full p-1">
          <Progress value={progress} className="h-2 bg-white" />
        </div>
        <p className="text-sm text-purple-100 mt-2">Question {currentQuestion + 1} of {surveyQuestions.length}</p>
      </div>

      {/* Question Card */}
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-purple-600 font-bold">{currentQuestion + 1}</span>
          </div>
          <CardTitle className="text-xl">{question.question}</CardTitle>
          <CardDescription>Select the option that best describes you</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={answers[currentQuestion] || ''}
            onValueChange={handleAnswer}
            className="space-y-3"
          >
            {question.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label 
                  htmlFor={`option-${index}`} 
                  className="flex-1 cursor-pointer text-sm"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            <div className="flex space-x-1">
              {surveyQuestions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index <= currentQuestion ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              disabled={!answers[currentQuestion]}
              className="flex items-center"
            >
              {isLastQuestion ? 'Complete' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}