import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import RulesPage from "./pages/RulesPage";
import StrategyPage from "./pages/StrategyPage";
import StrategyTesterPage from "./pages/StrategyTesterPage";
import QuizSelectorPage from "./pages/QuizSelectorPage";
import HandRankingQuizPage from "./pages/HandRankingQuizPage";
import BettingActionsQuizPage from "./pages/BettingActionsQuizPage";
import PotOddsQuizPage from "./pages/PotOddsQuizPage";
import Navigation from "./components/Navigation";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/rules"} component={RulesPage} />
      <Route path={"/strategy"} component={StrategyPage} />
      <Route path={"/quiz"} component={QuizSelectorPage} />
      <Route path={"/tester"} component={StrategyTesterPage} />
      <Route path={"/tester/hand-rankings"} component={HandRankingQuizPage} />
      <Route path={"/tester/betting-actions"} component={BettingActionsQuizPage} />
      <Route path={"/tester/pot-odds"} component={PotOddsQuizPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Navigation />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
