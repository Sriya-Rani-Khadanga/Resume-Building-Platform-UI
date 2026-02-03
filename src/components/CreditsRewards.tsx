import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Coins, Gift, Trophy, Star, Target, ShoppingBag, Zap, Award } from 'lucide-react';

const achievements = [
  { id: 1, title: 'Resume Completed', description: 'Built your first resume', coins: 50, completed: true },
  { id: 2, title: 'Survey Taker', description: 'Completed career assessment', coins: 30, completed: true },
  { id: 3, title: 'Job Hunter', description: 'Applied to 5 jobs', coins: 75, completed: false, progress: 2 },
  { id: 4, title: 'Skill Builder', description: 'Complete 3 training modules', coins: 100, completed: false, progress: 1 },
  { id: 5, title: 'Profile Optimizer', description: 'Implement 5 AI suggestions', coins: 60, completed: false, progress: 3 },
];

const rewards = [
  {
    id: 1,
    title: 'Premium Resume Templates',
    description: 'Access to 20+ exclusive professional templates',
    cost: 200,
    type: 'digital',
    icon: Trophy,
    color: 'text-yellow-600'
  },
  {
    id: 2,
    title: '1-on-1 Career Coaching',
    description: '30-minute session with career expert',
    cost: 500,
    type: 'service',
    icon: Target,
    color: 'text-blue-600'
  },
  {
    id: 3,
    title: 'LinkedIn Profile Review',
    description: 'Professional LinkedIn optimization',
    cost: 300,
    type: 'service',
    icon: Star,
    color: 'text-purple-600'
  },
  {
    id: 4,
    title: 'Interview Prep Kit',
    description: 'Comprehensive interview questions & answers',
    cost: 150,
    type: 'digital',
    icon: Award,
    color: 'text-green-600'
  },
  {
    id: 5,
    title: 'Skill Assessment Certificate',
    description: 'Verified certificate for your skills',
    cost: 250,
    type: 'certificate',
    icon: Zap,
    color: 'text-orange-600'
  },
  {
    id: 6,
    title: 'Job Alert Premium',
    description: '6 months of premium job notifications',
    cost: 100,
    type: 'subscription',
    icon: Gift,
    color: 'text-pink-600'
  }
];

export function CreditsRewards() {
  const totalCoins = 380;
  const coinsThisMonth = 120;
  const nextReward = 500;
  const progressToNext = (totalCoins / nextReward) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Coins className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Supercoins & Rewards</h1>
        </div>
        <p className="text-yellow-100 mb-6">
          Earn Supercoins by completing activities and redeem them for valuable career resources and services.
        </p>
        
        {/* Current balance */}
        <div className="bg-white/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-yellow-100">Your Balance</span>
            <div className="flex items-center space-x-2">
              <Coins className="h-5 w-5" />
              <span className="text-2xl font-bold">{totalCoins}</span>
            </div>
          </div>
          <div className="text-sm text-yellow-100">
            +{coinsThisMonth} earned this month
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievement Progress */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-yellow-600" />
                <span>Achievements</span>
              </CardTitle>
              <CardDescription>Complete tasks to earn more Supercoins</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-lg border ${
                    achievement.completed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{achievement.title}</h4>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                    </div>
                    <div className="flex items-center space-x-1 text-yellow-600">
                      <Coins className="h-3 w-3" />
                      <span className="text-xs font-medium">{achievement.coins}</span>
                    </div>
                  </div>
                  
                  {achievement.completed ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Completed ✓
                    </Badge>
                  ) : achievement.progress !== undefined ? (
                    <div>
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{achievement.progress}/5</span>
                      </div>
                      <Progress value={(achievement.progress / 5) * 100} className="h-2" />
                    </div>
                  ) : (
                    <Badge variant="outline">Not Started</Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Next Milestone */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Next Milestone</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-3">
                <p className="text-2xl font-bold text-blue-600">{nextReward - totalCoins}</p>
                <p className="text-sm text-gray-600">coins to next reward</p>
              </div>
              <Progress value={progressToNext} className="h-3 mb-2" />
              <p className="text-xs text-gray-600 text-center">
                {totalCoins} / {nextReward} coins
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Rewards Store */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
                <span>Rewards Store</span>
              </CardTitle>
              <CardDescription>Redeem your Supercoins for valuable career resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rewards.map((reward) => {
                  const Icon = reward.icon;
                  const canAfford = totalCoins >= reward.cost;
                  
                  return (
                    <div
                      key={reward.id}
                      className={`p-4 rounded-lg border transition-all ${
                        canAfford
                          ? 'border-blue-200 bg-blue-50 hover:shadow-md'
                          : 'border-gray-200 bg-gray-50 opacity-75'
                      }`}
                    >
                      <div className="flex items-start space-x-3 mb-3">
                        <Icon className={`h-6 w-6 ${reward.color}`} />
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{reward.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1 text-yellow-600">
                              <Coins className="h-4 w-4" />
                              <span className="font-medium">{reward.cost}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {reward.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="w-full"
                        disabled={!canAfford}
                        variant={canAfford ? "default" : "secondary"}
                      >
                        {canAfford ? 'Redeem Now' : `Need ${reward.cost - totalCoins} more coins`}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Quick Earn</CardTitle>
              <CardDescription>Fast ways to earn more Supercoins</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Star className="h-4 w-4" />
                  <span>Rate the Platform</span>
                  <Badge variant="secondary" className="ml-auto">+20</Badge>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Gift className="h-4 w-4" />
                  <span>Refer a Friend</span>
                  <Badge variant="secondary" className="ml-auto">+100</Badge>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>Daily Check-in</span>
                  <Badge variant="secondary" className="ml-auto">+10</Badge>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}