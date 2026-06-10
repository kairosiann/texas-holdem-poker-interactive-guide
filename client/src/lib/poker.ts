// Poker game utilities and types

export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | 'K' | 'Q' | 'J' | 'T' | '9' | '8' | '7' | '6' | '5' | '4' | '3' | '2';

export interface Card {
  rank: Rank;
  suit: Suit;
}

export interface PokerHand {
  name: string;
  cards: Card[];
  description: string;
  rank: number;
  probability: string;
}

export const HAND_RANKINGS: PokerHand[] = [
  {
    name: 'Royal Flush',
    cards: [
      { rank: 'A', suit: '♠' },
      { rank: 'K', suit: '♠' },
      { rank: 'Q', suit: '♠' },
      { rank: 'J', suit: '♠' },
      { rank: 'T', suit: '♠' },
    ],
    description: 'Five highest cards of the same suit (A-K-Q-J-10)',
    rank: 1,
    probability: '1 in 649,740',
  },
  {
    name: 'Straight Flush',
    cards: [
      { rank: '9', suit: '♣' },
      { rank: '8', suit: '♣' },
      { rank: '7', suit: '♣' },
      { rank: '6', suit: '♣' },
      { rank: '5', suit: '♣' },
    ],
    description: 'Five consecutive cards of the same suit',
    rank: 2,
    probability: '1 in 72,193',
  },
  {
    name: 'Four of a Kind',
    cards: [
      { rank: 'Q', suit: '♣' },
      { rank: 'Q', suit: '♥' },
      { rank: 'Q', suit: '♦' },
      { rank: 'Q', suit: '♠' },
      { rank: '4', suit: '♦' },
    ],
    description: 'Four cards of the same rank (plus one kicker)',
    rank: 3,
    probability: '1 in 4,166',
  },
  {
    name: 'Full House',
    cards: [
      { rank: '3', suit: '♣' },
      { rank: '3', suit: '♥' },
      { rank: '3', suit: '♦' },
      { rank: '7', suit: '♥' },
      { rank: '7', suit: '♣' },
    ],
    description: 'Three of a kind plus a pair',
    rank: 4,
    probability: '1 in 695',
  },
  {
    name: 'Flush',
    cards: [
      { rank: 'K', suit: '♦' },
      { rank: 'J', suit: '♦' },
      { rank: '7', suit: '♦' },
      { rank: '5', suit: '♦' },
      { rank: '3', suit: '♦' },
    ],
    description: 'Five cards of the same suit',
    rank: 5,
    probability: '1 in 510',
  },
  {
    name: 'Straight',
    cards: [
      { rank: '6', suit: '♠' },
      { rank: '5', suit: '♠' },
      { rank: '4', suit: '♦' },
      { rank: '3', suit: '♦' },
      { rank: '2', suit: '♥' },
    ],
    description: 'Five consecutive cards of different suits',
    rank: 6,
    probability: '1 in 256',
  },
  {
    name: 'Three of a Kind',
    cards: [
      { rank: '7', suit: '♣' },
      { rank: '7', suit: '♥' },
      { rank: '7', suit: '♦' },
      { rank: '2', suit: '♥' },
      { rank: 'J', suit: '♠' },
    ],
    description: 'Three cards of the same rank',
    rank: 7,
    probability: '1 in 47',
  },
  {
    name: 'Two Pair',
    cards: [
      { rank: 'Q', suit: '♣' },
      { rank: 'Q', suit: '♠' },
      { rank: '2', suit: '♣' },
      { rank: '2', suit: '♥' },
      { rank: 'J', suit: '♠' },
    ],
    description: 'Two different pairs',
    rank: 8,
    probability: '1 in 21',
  },
  {
    name: 'One Pair',
    cards: [
      { rank: '8', suit: '♥' },
      { rank: '8', suit: '♠' },
      { rank: 'A', suit: '♣' },
      { rank: 'K', suit: '♠' },
      { rank: '5', suit: '♦' },
    ],
    description: 'Two cards of the same rank',
    rank: 9,
    probability: '1 in 2.37',
  },
  {
    name: 'High Card',
    cards: [
      { rank: 'A', suit: '♣' },
      { rank: 'Q', suit: '♦' },
      { rank: 'J', suit: '♠' },
      { rank: '4', suit: '♥' },
      { rank: '3', suit: '♣' },
    ],
    description: 'No pairs or combinations',
    rank: 10,
    probability: '1 in 2',
  },
];

export interface OpeningHand {
  notation: string;
  name: string;
  description: string;
  tier: 'premium' | 'strong' | 'good';
  earlyPosition: boolean;
  middlePosition: boolean;
  latePosition: boolean;
}

export const TOP_OPENING_HANDS: OpeningHand[] = [
  {
    notation: 'AA',
    name: 'Pocket Aces',
    description: 'The best starting hand in poker. Always raise.',
    tier: 'premium',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'KK',
    name: 'Pocket Kings',
    description: 'Second best hand. Always raise.',
    tier: 'premium',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'QQ',
    name: 'Pocket Queens',
    description: 'Strong pair. Raise from any position.',
    tier: 'premium',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'AKs',
    name: 'Ace-King Suited',
    description: 'Premium hand with flush potential. Always raise.',
    tier: 'premium',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'AQs',
    name: 'Ace-Queen Suited',
    description: 'Strong hand with flush potential. Raise in most positions.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'AJs',
    name: 'Ace-Jack Suited',
    description: 'Good hand with flush potential. Play from all positions.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'KQs',
    name: 'King-Queen Suited',
    description: 'Strong connector with flush potential.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'JJ',
    name: 'Pocket Jacks',
    description: 'Good pair. Raise from early position.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'TT',
    name: 'Pocket Tens',
    description: 'Decent pair. Play carefully from early position.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'AK',
    name: 'Ace-King Offsuit',
    description: 'Strong hand even without flush potential.',
    tier: 'strong',
    earlyPosition: true,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'ATs',
    name: 'Ace-Ten Suited',
    description: 'Good hand from late position.',
    tier: 'good',
    earlyPosition: false,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'KJs',
    name: 'King-Jack Suited',
    description: 'Good connector. Play from middle/late position.',
    tier: 'good',
    earlyPosition: false,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'AQ',
    name: 'Ace-Queen Offsuit',
    description: 'Strong hand. Play from middle/late position.',
    tier: 'good',
    earlyPosition: false,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: '99',
    name: 'Pocket Nines',
    description: 'Medium pair. Play carefully.',
    tier: 'good',
    earlyPosition: false,
    middlePosition: true,
    latePosition: true,
  },
  {
    notation: 'QJs',
    name: 'Queen-Jack Suited',
    description: 'Good connector. Play from late position.',
    tier: 'good',
    earlyPosition: false,
    middlePosition: true,
    latePosition: true,
  },
];

export const BETTING_ROUNDS = [
  {
    name: 'Preflop',
    description: 'After hole cards are dealt. First player to act is "under the gun" (left of big blind).',
    cards: 2,
  },
  {
    name: 'Flop',
    description: 'First three community cards are revealed.',
    cards: 5,
  },
  {
    name: 'Turn',
    description: 'Fourth community card is revealed.',
    cards: 6,
  },
  {
    name: 'River',
    description: 'Fifth and final community card is revealed.',
    cards: 7,
  },
];

export const POSITIONS = [
  {
    name: 'Early Position (EP)',
    seats: 'UTG, UTG+1, UTG+2',
    description: 'First to act. Play only premium hands.',
    strategy: 'Tight - only AA, KK, AKs, AK',
  },
  {
    name: 'Middle Position (MP)',
    seats: 'Lojack, Hijack',
    description: 'Middle of the table. Slightly wider range than early.',
    strategy: 'Semi-tight - add QQ, AQs, AJs, KQs',
  },
  {
    name: 'Late Position (LP)',
    seats: 'Cutoff, Button',
    description: 'Last to act. Information advantage. Wider range.',
    strategy: 'Looser - can play more hands due to position',
  },
  {
    name: 'Blind Positions',
    seats: 'Small Blind, Big Blind',
    description: 'Forced bets. Already invested in pot.',
    strategy: 'Depends on action and stack sizes',
  },
];


// Quiz question types
export interface HandRankingQuestion {
  id: string;
  hand1: string;
  hand2: string;
  correctAnswer: 'hand1' | 'hand2' | 'tie';
  explanation: string;
}

export interface BettingActionQuestion {
  id: string;
  scenario: string;
  action: string;
  correct: boolean;
  explanation: string;
}

export interface PotOddsQuestion {
  id: string;
  potSize: number;
  betSize: number;
  winProbability: number;
  shouldCall: boolean;
  explanation: string;
}

// Hand ranking comparison questions
export const HAND_RANKING_QUESTIONS: HandRankingQuestion[] = [
  {
    id: 'hr1',
    hand1: 'Pair of Aces',
    hand2: 'Flush',
    correctAnswer: 'hand2',
    explanation: 'A flush always beats a pair. Flush ranks higher in hand strength.',
  },
  {
    id: 'hr2',
    hand1: 'Straight',
    hand2: 'Three of a Kind',
    correctAnswer: 'hand1',
    explanation: 'A straight beats three of a kind. Straights rank higher.',
  },
  {
    id: 'hr3',
    hand1: 'Full House',
    hand2: 'Flush',
    correctAnswer: 'hand1',
    explanation: 'A full house beats a flush. Full houses are stronger.',
  },
  {
    id: 'hr4',
    hand1: 'Two Pair',
    hand2: 'One Pair',
    correctAnswer: 'hand1',
    explanation: 'Two pair beats one pair. More pairs = stronger hand.',
  },
  {
    id: 'hr5',
    hand1: 'High Card Ace',
    hand2: 'Pair of Twos',
    correctAnswer: 'hand2',
    explanation: 'Any pair beats a high card, even a pair of twos.',
  },
  {
    id: 'hr6',
    hand1: 'Straight Flush',
    hand2: 'Four of a Kind',
    correctAnswer: 'hand1',
    explanation: 'A straight flush is the second-best hand and beats four of a kind.',
  },
  {
    id: 'hr7',
    hand1: 'Royal Flush',
    hand2: 'Straight Flush',
    correctAnswer: 'hand1',
    explanation: 'A royal flush is the best possible hand in poker.',
  },
  {
    id: 'hr8',
    hand1: 'Flush',
    hand2: 'Straight',
    correctAnswer: 'hand1',
    explanation: 'A flush beats a straight. Flushes rank higher.',
  },
  {
    id: 'hr9',
    hand1: 'Three of a Kind',
    hand2: 'Two Pair',
    correctAnswer: 'hand1',
    explanation: 'Three of a kind beats two pair. Trips are stronger.',
  },
  {
    id: 'hr10',
    hand1: 'Four of a Kind',
    hand2: 'Full House',
    correctAnswer: 'hand1',
    explanation: 'Four of a kind beats a full house. Quads are much rarer.',
  },
];

// Betting action questions
export const BETTING_ACTION_QUESTIONS: BettingActionQuestion[] = [
  {
    id: 'ba1',
    scenario: 'You have pocket aces preflop in early position',
    action: 'Raise',
    correct: true,
    explanation: 'Always raise with AA. It is the best hand and you want to build the pot.',
  },
  {
    id: 'ba2',
    scenario: 'You have 7-2 offsuit in early position',
    action: 'Fold',
    correct: true,
    explanation: '7-2 is the worst hand in poker. Fold it from early position.',
  },
  {
    id: 'ba3',
    scenario: 'You have AK suited on the button with 3 limpers',
    action: 'Raise',
    correct: true,
    explanation: 'AK is a premium hand. Raise to isolate and build the pot.',
  },
  {
    id: 'ba4',
    scenario: 'You have QQ in the big blind and face a raise from early position',
    action: '3-bet',
    correct: true,
    explanation: 'QQ is strong enough to 3-bet. Show strength and narrow the field.',
  },
  {
    id: 'ba5',
    scenario: 'You have 9-8 offsuit in early position',
    action: 'Fold',
    correct: true,
    explanation: '9-8 offsuit is weak from early position. Wait for better hands.',
  },
  {
    id: 'ba6',
    scenario: 'You have KQ suited on the button after everyone folds to you',
    action: 'Raise',
    correct: true,
    explanation: 'KQ is playable on the button. Steal the blinds with a raise.',
  },
  {
    id: 'ba7',
    scenario: 'You have JJ in middle position with no action',
    action: 'Raise',
    correct: true,
    explanation: 'JJ is a premium pair. Raise to build the pot and show strength.',
  },
  {
    id: 'ba8',
    scenario: 'You have A2 offsuit in early position',
    action: 'Fold',
    correct: true,
    explanation: 'A2 offsuit is weak from early position. Only play from late position.',
  },
  {
    id: 'ba9',
    scenario: 'You have TT in late position with 2 limpers',
    action: 'Raise',
    correct: true,
    explanation: 'TT is strong enough to raise in late position. Build the pot.',
  },
  {
    id: 'ba10',
    scenario: 'You have AJ offsuit in early position',
    action: 'Fold',
    correct: true,
    explanation: 'AJ offsuit is weak from early position. Play it from middle/late position.',
  },
];

// Pot odds and equity questions
export const POT_ODDS_QUESTIONS: PotOddsQuestion[] = [
  {
    id: 'po1',
    potSize: 100,
    betSize: 50,
    winProbability: 0.35,
    shouldCall: true,
    explanation: 'Pot odds are 3:1 (150:50). You need 25% equity to call. You have 35%, so call.',
  },
  {
    id: 'po2',
    potSize: 100,
    betSize: 100,
    winProbability: 0.20,
    shouldCall: false,
    explanation: 'Pot odds are 2:1 (200:100). You need 33% equity to call. You only have 20%, so fold.',
  },
  {
    id: 'po3',
    potSize: 200,
    betSize: 50,
    winProbability: 0.30,
    shouldCall: true,
    explanation: 'Pot odds are 5:1 (250:50). You need 17% equity to call. You have 30%, so call.',
  },
  {
    id: 'po4',
    potSize: 150,
    betSize: 150,
    winProbability: 0.40,
    shouldCall: true,
    explanation: 'Pot odds are 2:1 (300:150). You need 33% equity to call. You have 40%, so call.',
  },
  {
    id: 'po5',
    potSize: 80,
    betSize: 80,
    winProbability: 0.25,
    shouldCall: false,
    explanation: 'Pot odds are 2:1 (160:80). You need 33% equity to call. You only have 25%, so fold.',
  },
];
