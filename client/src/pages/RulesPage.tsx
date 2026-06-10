import { HAND_RANKINGS, BETTING_ROUNDS } from '@/lib/poker';
import HandRanking from '@/components/HandRanking';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function RulesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5 border-b-2 border-border">
        <div className="container max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary mb-4">
            Poker Hand Rankings
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed">
            Master the fundamental hand rankings in Texas Hold'em. Understanding poker hand values is the foundation of becoming a skilled player.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-12 px-4">
        <div className="container max-w-4xl mx-auto">
          <Tabs defaultValue="hands" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="hands">Hand Rankings</TabsTrigger>
              <TabsTrigger value="betting">Betting Rounds</TabsTrigger>
            </TabsList>

            {/* Hand Rankings Tab */}
            <TabsContent value="hands" className="space-y-4 sm:space-y-6">
              <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
                <p className="text-sm text-foreground/80">
                  <strong>Key Concept:</strong> In Texas Hold'em, you make your best 5-card hand from your 2 hole cards plus 5 community cards. Higher-ranked hands always beat lower-ranked hands.
                </p>
              </div>

              <div className="space-y-4">
                {HAND_RANKINGS.map((hand) => (
                  <HandRanking key={hand.rank} hand={hand} />
                ))}
              </div>

              <Card className="p-4 sm:p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Hand Ranking Summary
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Rare Hands</p>
                    <p className="text-foreground/70">Royal Flush, Straight Flush, Four of a Kind</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Strong Hands</p>
                    <p className="text-foreground/70">Full House, Flush, Straight</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medium Hands</p>
                    <p className="text-foreground/70">Three of a Kind, Two Pair</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Common Hands</p>
                    <p className="text-foreground/70">One Pair, High Card</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Betting Rounds Tab */}
            <TabsContent value="betting" className="space-y-4 sm:space-y-6">
              <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
                <p className="text-sm text-foreground/80">
                  <strong>Key Concept:</strong> Texas Hold'em has four betting rounds. Community cards are revealed progressively, giving players more information to make decisions.
                </p>
              </div>

              <div className="space-y-4">
                {BETTING_ROUNDS.map((round, idx) => (
                  <Card key={idx} className="p-6 border-2 border-border">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-display font-bold text-xl text-primary mb-1">
                          {round.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{round.description}</p>
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary">
                        {round.cards} cards
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h3 className="font-display font-bold text-lg text-primary mb-3">
                  Betting Actions
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-foreground">Call</p>
                    <p className="text-foreground/70">Match the current bet</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Raise</p>
                    <p className="text-foreground/70">Increase the bet amount</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Check</p>
                    <p className="text-foreground/70">Pass action without betting (only if no bet made)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Fold</p>
                    <p className="text-foreground/70">Exit the hand and forfeit your stake</p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
