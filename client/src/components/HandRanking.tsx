import { PokerHand } from '@/lib/poker';
import PlayingCard from './PlayingCard';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface HandRankingProps {
  hand: PokerHand;
  compact?: boolean;
}

export default function HandRanking({ hand, compact = false }: HandRankingProps) {
  return (
    <Card className={cn(
      'p-6 border-2 border-border hover:shadow-lg transition-shadow',
      compact && 'p-4'
    )}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-xl text-primary mb-1">
            #{hand.rank} {hand.name}
          </h3>
          <p className="text-sm text-muted-foreground">{hand.description}</p>
        </div>
        <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
          {hand.probability}
        </Badge>
      </div>
      
      {!compact && (
        <div className="flex gap-2 justify-center">
          {hand.cards.map((card, idx) => (
            <PlayingCard key={idx} card={card} size="sm" />
          ))}
        </div>
      )}
    </Card>
  );
}

import { cn } from '@/lib/utils';
