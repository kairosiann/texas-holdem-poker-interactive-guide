import { useState } from 'react';
import { TOP_OPENING_HANDS, POSITIONS } from '@/lib/poker';
import HandStrengthMeter from '@/components/HandStrengthMeter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export default function StrategyPage() {
  const [selectedTier, setSelectedTier] = useState<'premium' | 'strong' | 'good' | 'all'>('all');

  const filteredHands = selectedTier === 'all'
    ? TOP_OPENING_HANDS
    : TOP_OPENING_HANDS.filter(h => h.tier === selectedTier);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'premium':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'strong':
        return 'bg-green-100 text-green-900 border-green-300';
      case 'good':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-300';
    }
  };

  const getTierStrength = (tier: string) => {
    switch (tier) {
      case 'premium':
        return 95;
      case 'strong':
        return 75;
      case 'good':
        return 55;
      default:
        return 30;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5 border-b-2 border-border">
        <div className="container max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary mb-4">
            Opening Hands Strategy
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed">
            Learn which hands to play from different positions. Good starting hand selection is crucial for long-term poker success.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container max-w-4xl mx-auto">
          <Tabs defaultValue="hands" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 sm:mb-8">
              <TabsTrigger value="hands">Premium Hands</TabsTrigger>
              <TabsTrigger value="positions">Table Positions</TabsTrigger>
            </TabsList>

            {/* Opening Hands Tab */}
            <TabsContent value="hands" className="space-y-4 sm:space-y-6">
              <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
                <p className="text-sm text-foreground/80">
                  <strong>Key Concept:</strong> Position matters! Play tighter (fewer hands) from early position and looser from late position. Always consider your position when deciding to play a hand.
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <Button
                  variant={selectedTier === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedTier('all')}
                  className="text-sm"
                >
                  All Hands
                </Button>
                <Button
                  variant={selectedTier === 'premium' ? 'default' : 'outline'}
                  onClick={() => setSelectedTier('premium')}
                  className="text-sm bg-amber-50 text-amber-900 hover:bg-amber-100"
                >
                  Premium
                </Button>
                <Button
                  variant={selectedTier === 'strong' ? 'default' : 'outline'}
                  onClick={() => setSelectedTier('strong')}
                  className="text-sm bg-green-50 text-green-900 hover:bg-green-100"
                >
                  Strong
                </Button>
                <Button
                  variant={selectedTier === 'good' ? 'default' : 'outline'}
                  onClick={() => setSelectedTier('good')}
                  className="text-sm bg-blue-50 text-blue-900 hover:bg-blue-100"
                >
                  Good
                </Button>
              </div>

              {/* Hands Grid */}
              <div className="grid gap-3 sm:gap-4">
                {filteredHands.map((hand) => (
                  <Card key={hand.notation} className="p-4 sm:p-5 border-2 border-border hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-display font-bold text-2xl text-primary">
                            {hand.notation}
                          </h3>
                          <Badge className={getTierColor(hand.tier)}>
                            {hand.tier.charAt(0).toUpperCase() + hand.tier.slice(1)}
                          </Badge>
                        </div>
                        <p className="font-semibold text-foreground mb-1">{hand.name}</p>
                        <p className="text-sm text-foreground/70">{hand.description}</p>
                      </div>
                    </div>

                    <HandStrengthMeter strength={getTierStrength(hand.tier)} />

                    {/* Position Indicators */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">PLAYABLE FROM:</p>
                      <div className="flex gap-2">
                        <Badge variant={hand.earlyPosition ? 'default' : 'outline'} className="text-xs">
                          Early
                        </Badge>
                        <Badge variant={hand.middlePosition ? 'default' : 'outline'} className="text-xs">
                          Middle
                        </Badge>
                        <Badge variant={hand.latePosition ? 'default' : 'outline'} className="text-xs">
                          Late
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Hand Selection Tips
                </h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• <strong>Fold weak hands</strong> - Avoid playing hands like K7, Q9, or A2 unless in late position</li>
                  <li>• <strong>Play big cards</strong> - Hands with high cards (A, K, Q, J) win more often</li>
                  <li>• <strong>Suited matters</strong> - Suited hands (s) are stronger than unsuited (o) due to flush potential</li>
                  <li>• <strong>Position is power</strong> - Act last to gain information advantage</li>
                  <li>• <strong>Be aggressive</strong> - Raise instead of just calling to take down pots</li>
                </ul>
              </Card>
            </TabsContent>

            {/* Positions Tab */}
            <TabsContent value="positions" className="space-y-4 sm:space-y-6">
              <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
                <p className="text-sm text-foreground/80">
                  <strong>Key Concept:</strong> Your position at the table determines when you act. Late position gives you an information advantage because you see what others do first.
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {POSITIONS.map((position, idx) => (
                  <Card key={idx} className="p-4 sm:p-6 border-2 border-border">
                    <div className="mb-3">
                      <h3 className="font-display font-bold text-xl text-primary mb-1">
                        {position.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">{position.seats}</p>
                      <p className="text-foreground/80">{position.description}</p>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <p className="text-sm font-semibold text-primary mb-2">Strategy:</p>
                      <p className="text-sm text-foreground/70">{position.strategy}</p>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-4 sm:p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Why Position Matters
                </h3>
                <div className="space-y-3 text-sm text-foreground/80">
                  <p>
                    <strong>Information Advantage:</strong> Players who act last see what others do before making their decision. This is a huge advantage.
                  </p>
                  <p>
                    <strong>Wider Range:</strong> From late position, you can play more hands because you have better information about your opponents' strength.
                  </p>
                  <p>
                    <strong>Stealing Blinds:</strong> From the button or cutoff, you can raise with a wider range to win the blinds without a fight.
                  </p>
                  <p>
                    <strong>Risk Management:</strong> Early position requires stronger hands because many players will act after you, increasing the risk.
                  </p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
