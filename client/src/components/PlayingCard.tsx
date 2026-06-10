import { Card } from '@/lib/poker';
import { cn } from '@/lib/utils';

interface PlayingCardProps {
  card: Card;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  selected?: boolean;
}

export default function PlayingCard({
  card,
  size = 'md',
  className,
  onClick,
  selected = false,
}: PlayingCardProps) {
  const isRed = card.suit === '♥' || card.suit === '♦';
  
  const sizeClasses = {
    sm: 'w-14 h-20 sm:w-16 sm:h-24',
    md: 'w-16 h-24 sm:w-20 sm:h-28',
    lg: 'w-20 h-28 sm:w-24 sm:h-32',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'relative rounded-lg border-2 border-gray-800 bg-white shadow-lg transition-all duration-300 cursor-pointer',
        'flex flex-col items-center justify-center font-bold',
        sizeClasses[size],
        isRed ? 'text-red-600' : 'text-black',
        selected && 'ring-4 ring-accent shadow-xl scale-105',
        'hover:shadow-xl hover:scale-105',
        className
      )}
    >
      <div className="text-xs">{card.suit}</div>
      <div className={size === 'sm' ? 'text-base sm:text-lg' : size === 'md' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}>
        {card.rank}
      </div>
      <div className="text-xs">{card.suit}</div>
    </div>
  );
}
