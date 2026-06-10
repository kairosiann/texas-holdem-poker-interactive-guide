import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, Zap, Trophy } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className="relative py-12 sm:py-20 px-4 overflow-hidden"
        style={{
          backgroundImage:
            'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663482034815/bDxhFEfeypNaBpqmwcXE7p/poker-hero-bg-UfA9UyeDBbSnH5Vw7CuQCf.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="container max-w-4xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-accent text-accent-foreground border-accent">
              Learn Texas Hold'em
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 leading-tight">
              Master Texas Hold'em Poker
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
              Learn the rules, understand hand rankings, master opening hand strategy, and test your knowledge with interactive quizzes.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Button
                onClick={() => setLocation('/rules')}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                Start Learning <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => setLocation('/strategy')}
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                size="lg"
              >
                View Strategy
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-b from-background to-primary/5">
        <div className="container max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary text-center mb-8 sm:mb-12">
            What You'll Learn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Card 1: Rules */}
            <Card className="p-6 border-2 border-border hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary">Hand Rankings</h3>
              </div>
              <p className="text-sm sm:text-base text-foreground/80 mb-4">
                Understand all 10 poker hand rankings from Royal Flush to High Card. Learn what beats what and why hand strength matters.
              </p>
              <Button
                variant="ghost"
                onClick={() => setLocation('/rules')}
                className="text-accent hover:text-accent/80 p-0"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>

            {/* Card 2: Strategy */}
            <Card className="p-6 border-2 border-border hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary">Opening Hands</h3>
              </div>
              <p className="text-sm sm:text-base text-foreground/80 mb-4">
                Master which hands to play from different positions. Learn position-based strategy and why early position requires tighter play.
              </p>
              <Button
                variant="ghost"
                onClick={() => setLocation('/strategy')}
                className="text-accent hover:text-accent/80 p-0"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>

            {/* Card 3: Tester */}
            <Card className="p-6 border-2 border-border hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary">Test Yourself</h3>
              </div>
              <p className="text-sm sm:text-base text-foreground/80 mb-4">
                Put your knowledge to the test with interactive quizzes. Challenge yourself on opening hand selection by position.
              </p>
              <Button
                variant="ghost"
                onClick={() => setLocation('/tester')}
                className="text-accent hover:text-accent/80 p-0"
              >
                Take Quiz <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-12 sm:py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary mb-8 sm:mb-12">
            Quick Tips for Beginners
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-display font-bold text-lg text-primary mb-3">
                Play Premium Hands
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed">
                Focus on playing strong hands like AA, KK, AKs, and AK. Avoid weak hands like K7, Q9, or A2 early in your poker journey.
              </p>
            </Card>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-display font-bold text-lg text-primary mb-3">
                Position is Power
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed">
                Play tighter from early position and looser from late position. Acting last gives you a huge information advantage.
              </p>
            </Card>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-display font-bold text-lg text-primary mb-3">
                Big Cards Win
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed">
                Hands with high cards (A, K, Q, J) win more often. The kicker (side card) matters when you have the same pair as opponents.
              </p>
            </Card>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-display font-bold text-lg text-primary mb-3">
                Be Aggressive
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed">
                Raise instead of just calling. Aggression wins pots, and you can win even with weaker hands through smart betting.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-r from-primary/10 to-accent/10 border-t-2 border-border">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary mb-4">
            Ready to Improve Your Game?
          </h2>
          <p className="text-sm sm:text-base text-foreground/80 mb-8">
            Start with the rules guide, learn the strategy, and test your knowledge. Consistent learning is the path to becoming a skilled poker player.
          </p>
          <Button
            onClick={() => setLocation('/rules')}
            className="bg-primary hover:bg-primary/90"
            size="lg"
          >
            Begin Your Journey <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
