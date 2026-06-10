import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Spade } from 'lucide-react';

export default function Navigation() {
  const [location, setLocation] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-background border-b-2 border-border">
      <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer"
          onClick={() => setLocation('/')}
        >
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Spade className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="font-display font-bold text-xl text-primary hidden sm:block">
            Poker Guide
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2 lg:gap-4">
          <Button
            variant={isActive('/') ? 'default' : 'ghost'}
            onClick={() => setLocation('/')}
            className="text-xs sm:text-sm px-2 sm:px-3"
          >
            Home
          </Button>
          <Button
            variant={isActive('/rules') ? 'default' : 'ghost'}
            onClick={() => setLocation('/rules')}
            className="text-xs sm:text-sm px-2 sm:px-3"
          >
            Rules
          </Button>
          <Button
            variant={isActive('/strategy') ? 'default' : 'ghost'}
            onClick={() => setLocation('/strategy')}
            className="text-xs sm:text-sm px-2 sm:px-3"
          >
            Strategy
          </Button>
          <Button
            variant={isActive('/quiz') ? 'default' : isActive('/tester') ? 'default' : 'ghost'}
            onClick={() => setLocation('/quiz')}
            className="text-xs sm:text-sm px-2 sm:px-3"
          >
            Test
          </Button>
        </div>
      </div>
    </nav>
  );
}
