import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Brain, TrendingUp, ArrowRight } from 'lucide-react';

export default function QuizSelectorPage() {
  const [, setLocation] = useLocation();

  const quizzes = [
    {
      id: 'positions',
      title: 'Opening Hands by Position',
      description: 'Test your knowledge of which hands to play from different table positions.',
      icon: Zap,
      difficulty: 'Beginner',
      questions: 10,
      path: '/tester',
    },
    {
      id: 'hand-rankings',
      title: 'Hand Rankings',
      description: 'Learn which poker hands beat others. Essential foundation knowledge.',
      icon: Brain,
      difficulty: 'Beginner',
      questions: 10,
      path: '/tester/hand-rankings',
    },
    {
      id: 'betting-actions',
      title: 'Betting Actions',
      description: 'Master when to raise, fold, or call in different scenarios.',
      icon: TrendingUp,
      difficulty: 'Intermediate',
      questions: 10,
      path: '/tester/betting-actions',
    },
    {
      id: 'pot-odds',
      title: 'Pot Odds & Equity',
      description: 'Understand pot odds and when to make mathematically correct decisions.',
      icon: Brain,
      difficulty: 'Advanced',
      questions: 5,
      path: '/tester/pot-odds',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5 border-b-2 border-border">
        <div className="container max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary mb-4">
            Strategy Tester
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed">
            Choose a quiz to test your poker knowledge. Each quiz covers a different aspect of the game.
          </p>
        </div>
      </section>

      {/* Quiz Selection */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {quizzes.map((quiz) => {
              const IconComponent = quiz.icon;
              return (
                <Card
                  key={quiz.id}
                  className="p-4 sm:p-6 border-2 border-border hover:shadow-lg transition-all hover:border-primary cursor-pointer"
                  onClick={() => setLocation(quiz.path)}
                >
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <Badge className="bg-accent/10 text-accent border-accent">
                        {quiz.difficulty}
                      </Badge>
                    </div>
                    <h3 className="font-display font-bold text-xl text-primary mb-2">
                      {quiz.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-foreground/80 mb-4">
                    {quiz.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      {quiz.questions} questions
                    </span>
                    <Button
                      variant="ghost"
                      className="text-accent hover:text-accent/80 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLocation(quiz.path);
                      }}
                    >
                      Start <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Tips Section */}
          <div className="mt-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-6">
              Tips for Success
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <Card className="p-4 sm:p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Start with Basics
                </h3>
                <p className="text-sm sm:text-base text-foreground/80">
                  Begin with Hand Rankings to understand poker fundamentals before moving to strategy.
                </p>
              </Card>

              <Card className="p-4 sm:p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Practice Regularly
                </h3>
                <p className="text-sm sm:text-base text-foreground/80">
                  Take quizzes multiple times. Consistency helps reinforce poker concepts in your mind.
                </p>
              </Card>

              <Card className="p-4 sm:p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Review Explanations
                </h3>
                <p className="text-sm sm:text-base text-foreground/80">
                  Read the explanations for every answer. Understanding why builds stronger skills.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
