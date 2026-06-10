import { useState, useMemo } from 'react';
import { BETTING_ACTION_QUESTIONS } from '@/lib/poker';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import HandStrengthMeter from '@/components/HandStrengthMeter';

export default function BettingActionsQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = useMemo(() => {
    return BETTING_ACTION_QUESTIONS.sort(() => Math.random() - 0.5).slice(0, 10);
  }, []);

  const question = questions[currentQuestion];

  const handleAnswer = (answer: boolean) => {
    setSelectedAnswer(answer);
    setAnswered(true);

    if (answer === question.correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setQuizComplete(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setQuizComplete(false);
  };

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-background py-8 sm:py-12 px-4">
        <div className="container max-w-2xl mx-auto">
          <Card className="p-6 sm:p-8 text-center border-2 border-border">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary mb-4">
              Quiz Complete!
            </h2>
            <div className="mb-6">
              <p className="text-6xl font-bold text-accent mb-2">
                {score}/{questions.length}
              </p>
              <p className="text-2xl text-foreground mb-4">{percentage}%</p>
              <HandStrengthMeter strength={percentage} />
            </div>

            <div className="mb-6 text-left bg-primary/5 p-4 rounded border-l-4 border-primary">
              {percentage >= 80 && (
                <p className="text-foreground">
                  <strong>Excellent!</strong> You understand betting actions well. Keep practicing!
                </p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-foreground">
                  <strong>Good job!</strong> You understand most betting scenarios. Review the ones you missed.
                </p>
              )}
              {percentage < 60 && (
                <p className="text-foreground">
                  <strong>Keep learning!</strong> Review the strategy guide and try again.
                </p>
              )}
            </div>

            <Button onClick={handleReset} className="bg-primary hover:bg-primary/90">
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12 px-4">
      <div className="container max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-primary mb-2">
            Betting Actions Quiz
          </h1>
          <p className="text-foreground/80 mb-4">
            Test your knowledge of when to raise, fold, or call.
          </p>
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-6 sm:p-8 border-2 border-border mb-6">
          <div className="mb-6">
            <Badge className="bg-primary/10 text-primary border-primary mb-4">
              Betting Scenario
            </Badge>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-4">
              {question.scenario}
            </h2>
          </div>

          {/* Scenario Box */}
          <div className="bg-accent/5 border-l-4 border-accent p-4 rounded mb-6">
            <p className="font-semibold text-foreground mb-2">
              Recommended Action: <span className="text-accent">{question.action}</span>
            </p>
            <p className="text-sm text-foreground/80">
              Is this the correct play?
            </p>
          </div>

          {/* Answer Buttons */}
          {!answered ? (
            <div className="flex gap-3 sm:gap-4 flex-col sm:flex-row">
              <Button
                onClick={() => handleAnswer(true)}
                variant="outline"
                className="flex-1 h-10 sm:h-12 text-base sm:text-lg border-2 hover:bg-green-50 hover:border-green-300"
              >
                Yes, Correct
              </Button>
              <Button
                onClick={() => handleAnswer(false)}
                variant="outline"
                className="flex-1 h-10 sm:h-12 text-base sm:text-lg border-2 hover:bg-red-50 hover:border-red-300"
              >
                No, Incorrect
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Feedback */}
              <div
                className={`p-4 rounded-lg flex items-center gap-3 ${
                  selectedAnswer === question.correct
                    ? 'bg-green-50 border-2 border-green-300'
                    : 'bg-red-50 border-2 border-red-300'
                }`}
              >
                {selectedAnswer === question.correct ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-900">Correct!</p>
                      <p className="text-sm text-green-800">
                        {question.action} is the right play here.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-900">Incorrect</p>
                      <p className="text-sm text-red-800">
                        {question.action} is the correct play.
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Explanation */}
              <div className="bg-primary/5 border-l-4 border-primary p-4 rounded">
                <p className="text-sm text-foreground/80">
                  <strong>Why:</strong> {question.explanation}
                </p>
              </div>

              {/* Next Button */}
              <Button
                onClick={handleNext}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
              </Button>
            </div>
          )}
        </Card>

        {/* Score Display */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Current Score: <span className="font-bold text-primary">{score}/{currentQuestion + 1}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
