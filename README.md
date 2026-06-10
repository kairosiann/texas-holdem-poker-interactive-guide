# Texas Hold'em Poker Guide

An interactive learning platform for mastering Texas Hold'em poker. This website teaches poker fundamentals through comprehensive guides, visual hand rankings, opening hand strategy by position, and multiple interactive quizzes to test your knowledge.

## 🎯 Features

### 📚 Learning Sections

- **Rules & Hand Rankings**: Complete guide to all 10 poker hand rankings with probabilities and visual card representations
- **Opening Hand Strategy**: Learn which hands to play from different table positions (Early, Middle, Late, Blind)
- **Betting Rounds Explained**: Understand preflop, flop, turn, and river betting actions

### 🧪 Interactive Quizzes

The platform includes four specialized quiz types to test different aspects of poker knowledge:

1. **Opening Hands by Position** (10 questions)
   - Test your knowledge of which hands to play from each table position
   - Difficulty: Beginner

2. **Hand Rankings** (10 questions)
   - Learn which poker hands beat others
   - Difficulty: Beginner

3. **Betting Actions** (10 questions)
   - Master when to raise, fold, or call in different scenarios
   - Difficulty: Intermediate

4. **Pot Odds & Equity** (5 questions)
   - Understand pot odds and make mathematically correct decisions
   - Difficulty: Advanced

### ✨ Quiz Features

- Immediate feedback with detailed explanations
- Score tracking and performance metrics
- Randomized questions for repeated practice
- Visual hand strength meter
- Results screen with learning recommendations

## 🚀 Getting Started

### View the Live Site

Visit the deployed website at the provided URL to start learning immediately.

### Local Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

The development server will run on `http://localhost:3000`

## 📁 Project Structure

```
client/
  src/
    pages/
      Home.tsx                    ← Landing page with feature overview
      RulesPage.tsx              ← Hand rankings and rules guide
      StrategyPage.tsx           ← Opening hand strategy by position
      QuizSelectorPage.tsx       ← Quiz selection hub
      StrategyTesterPage.tsx     ← Opening hands position quiz
      HandRankingQuizPage.tsx    ← Hand ranking comparison quiz
      BettingActionsQuizPage.tsx ← Betting scenario quiz
      PotOddsQuizPage.tsx        ← Pot odds calculation quiz
    components/
      Navigation.tsx             ← Site navigation header
      PlayingCard.tsx            ← Poker card display component
      HandRanking.tsx            ← Hand ranking display
      HandStrengthMeter.tsx      ← Visual strength indicator
    lib/
      poker.ts                   ← Poker data, constants, and quiz questions
    App.tsx                       ← Main app with routing
    index.css                     ← Global styles and design tokens
```

## 🎨 Design

The site uses a **Modern Minimalist with Depth** aesthetic:

- **Color Palette**: Forest green (#1a4d2e) for strategy, warm gold (#d4a574) for premium hands
- **Typography**: Playfair Display for elegant headers, Lato for readable body text
- **Interactions**: Smooth card animations, hover effects, and progressive content disclosure
- **Responsive**: Fully mobile-friendly with optimized layouts for all screen sizes

## 📖 How to Use

### For Learning

1. Start with **Rules** to understand hand rankings
2. Move to **Strategy** to learn position-based hand selection
3. Use **Test** section to practice and reinforce knowledge

### For Practice

1. Visit the **Test** section
2. Choose a quiz type based on your skill level
3. Answer questions and review explanations
4. Check your score and performance metrics
5. Retake quizzes to improve

### Quiz Scoring

- Beginner quizzes (Hand Rankings, Opening Hands): 10 questions each
- Intermediate quizzes (Betting Actions): 10 questions
- Advanced quizzes (Pot Odds): 5 questions
- Score is displayed as `correct/total` with percentage

## 🛠️ Technology Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom design tokens
- **UI Components**: shadcn/ui
- **Routing**: Wouter (lightweight client-side router)
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📝 Quiz Data

All quiz questions are stored in `client/src/lib/poker.ts`:

- `OPENING_HANDS_BY_POSITION`: Position-based hand selection questions
- `HAND_RANKING_QUESTIONS`: Hand comparison questions
- `BETTING_ACTION_QUESTIONS`: Betting scenario questions
- `POT_ODDS_QUESTIONS`: Pot odds calculation questions

Each question includes:
- Question ID
- Scenario/hands to compare
- Correct answer
- Detailed explanation

## 🔄 Extending the Guide

### Adding New Quiz Questions

Edit `client/src/lib/poker.ts` and add questions to the appropriate array:

```typescript
export const HAND_RANKING_QUESTIONS: HandRankingQuestion[] = [
  {
    id: 'hr11',
    hand1: 'Your Hand',
    hand2: 'Opponent Hand',
    correctAnswer: 'hand1',
    explanation: 'Why this hand wins...',
  },
  // ... more questions
];
```

### Adding New Quiz Types

1. Create a new page component in `client/src/pages/`
2. Define question types in `client/src/lib/poker.ts`
3. Add route in `client/src/App.tsx`
4. Add link in `client/src/pages/QuizSelectorPage.tsx`

### Updating Strategy Content

Edit `client/src/pages/StrategyPage.tsx` to modify:
- Opening hand recommendations by position
- Position descriptions and strategies
- Hand tier classifications

## 📱 Responsive Design

The site is fully responsive with optimized layouts for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop screens (1024px+)

All text scales appropriately, and interactive elements are touch-friendly.

## ✅ Quality Checklist

- [x] All hand rankings explained with probabilities
- [x] Position-based strategy guide
- [x] Four different quiz types
- [x] Immediate feedback with explanations
- [x] Score tracking and results
- [x] Mobile-responsive design
- [x] Smooth animations and interactions
- [x] Accessible navigation

## 🎓 Learning Path Recommendation

**For Beginners:**
1. Read Rules page (understand hand rankings)
2. Take Hand Rankings quiz (verify understanding)
3. Read Strategy page (learn position concepts)
4. Take Opening Hands quiz (test position knowledge)

**For Intermediate Players:**
1. Review Strategy page (refresh position knowledge)
2. Take Betting Actions quiz (practice decision-making)
3. Take Pot Odds quiz (learn mathematical foundations)

**For Advanced Players:**
1. Focus on Pot Odds quiz
2. Retake Betting Actions quiz for edge cases
3. Use as a reference for specific scenarios

## 🚀 Future Enhancements

Potential features to add:
- Quiz statistics dashboard with history tracking
- Spaced repetition system for optimal learning
- Downloadable PDF strategy charts
- Hand comparison tool (select two hands and see win probability)
- Pot odds calculator with interactive scenarios
- Player statistics and progress tracking

## 📄 License

MIT

## 🤝 Contributing

To improve this guide:
1. Update quiz questions with new scenarios
2. Add more strategy content
3. Improve explanations and examples
4. Suggest new quiz categories

---

**Start learning poker today!** Visit the Rules page to begin your journey to mastering Texas Hold'em.
