import { useState } from "react";
import { GameType, TRUTHS, DARES, Truth, Dare } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Flame, Sparkles, RotateCcw, ArrowRight } from "lucide-react";

export default function Home() {
  const [gameState, setGameState] = useState<{
    currentType: GameType | null;
    currentItem: Truth | Dare | null;
    askedTruthIds: number[];
    askedDareIds: number[];
    roundCount: number;
    isRevealed: boolean;
  }>({
    currentType: null,
    currentItem: null,
    askedTruthIds: [],
    askedDareIds: [],
    roundCount: 0,
    isRevealed: false,
  });

  const getRandomTruth = (): Truth => {
    const availableTruths = TRUTHS.filter(
      (t) => !gameState.askedTruthIds.includes(t.id)
    );
    
    if (availableTruths.length === 0) {
      setGameState(prev => ({ ...prev, askedTruthIds: [] }));
      return TRUTHS[Math.floor(Math.random() * TRUTHS.length)];
    }
    
    return availableTruths[Math.floor(Math.random() * availableTruths.length)];
  };

  const getRandomDare = (): Dare => {
    const availableDares = DARES.filter(
      (d) => !gameState.askedDareIds.includes(d.id)
    );
    
    if (availableDares.length === 0) {
      setGameState(prev => ({ ...prev, askedDareIds: [] }));
      return DARES[Math.floor(Math.random() * DARES.length)];
    }
    
    return availableDares[Math.floor(Math.random() * availableDares.length)];
  };

  const selectTruth = () => {
    const truth = getRandomTruth();
    setGameState((prev) => ({
      ...prev,
      currentType: "truth",
      currentItem: truth,
      askedTruthIds: [...prev.askedTruthIds, truth.id],
      roundCount: prev.roundCount + 1,
      isRevealed: false,
    }));
    
    setTimeout(() => {
      setGameState(prev => ({ ...prev, isRevealed: true }));
    }, 50);
  };

  const selectDare = () => {
    const dare = getRandomDare();
    setGameState((prev) => ({
      ...prev,
      currentType: "dare",
      currentItem: dare,
      askedDareIds: [...prev.askedDareIds, dare.id],
      roundCount: prev.roundCount + 1,
      isRevealed: false,
    }));
    
    setTimeout(() => {
      setGameState(prev => ({ ...prev, isRevealed: true }));
    }, 50);
  };

  const resetGame = () => {
    setGameState({
      currentType: null,
      currentItem: null,
      askedTruthIds: [],
      askedDareIds: [],
      roundCount: 0,
      isRevealed: false,
    });
  };

  const nextQuestion = () => {
    if (gameState.currentType === "truth") {
      selectTruth();
    } else {
      selectDare();
    }
  };

  const switchType = (type: GameType) => {
    if (type === "truth") {
      selectTruth();
    } else {
      selectDare();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full py-6 md:py-8 px-4 text-center border-b">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Truth or Dare
            </h1>
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary" />
          </div>
          <p className="text-sm md:text-base text-muted-foreground">
            Deep Connection Game for Adults
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-2xl">
          {/* Round Counter */}
          {gameState.roundCount > 0 && (
            <div className="flex justify-center mb-6">
              <Badge 
                variant="secondary" 
                className="text-sm font-medium"
                data-testid="badge-round-counter"
              >
                Round {gameState.roundCount}
              </Badge>
            </div>
          )}

          {/* Game Area */}
          {!gameState.currentType ? (
            // Start Screen - Choice Selection
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="text-center space-y-4 mb-8">
                <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground">
                  Choose Your Path
                </h2>
                <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto">
                  Select Truth for deep, meaningful questions or Dare for fun, engaging activities
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Truth Button */}
                <Button
                  onClick={selectTruth}
                  size="lg"
                  variant="outline"
                  className="w-full"
                  data-testid="button-select-truth"
                >
                  <div className="flex flex-col items-center gap-4 py-8 px-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <MessageCircle className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-xl md:text-2xl font-semibold">Truth</div>
                      <div className="text-xs md:text-sm text-muted-foreground">
                        Deep questions to spark connection
                      </div>
                    </div>
                  </div>
                </Button>

                {/* Dare Button */}
                <Button
                  onClick={selectDare}
                  size="lg"
                  variant="outline"
                  className="w-full"
                  data-testid="button-select-dare"
                >
                  <div className="flex flex-col items-center gap-4 py-8 px-6">
                    <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Flame className="w-8 h-8 text-destructive" />
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-xl md:text-2xl font-semibold">Dare</div>
                      <div className="text-xs md:text-sm text-muted-foreground">
                        Engaging activities and challenges
                      </div>
                    </div>
                  </div>
                </Button>
              </div>
            </div>
          ) : (
            // Active Game - Show Current Truth/Dare with 3D Flip Animation
            <div className="space-y-6" style={{ perspective: "1000px" }}>
              {/* Main Card with 3D Flip Animation */}
              <div
                className="transition-all duration-600 ease-in-out"
                style={{
                  transform: gameState.isRevealed 
                    ? "rotateY(0deg) scale(1.05)" 
                    : "rotateY(90deg) scale(0.95)",
                  transformStyle: "preserve-3d",
                }}
              >
                <Card 
                  className="p-8 md:p-12 min-h-64 flex flex-col justify-center shadow-xl"
                  data-testid="card-game-content"
                >
                  {/* Category Badge */}
                  <div className="flex justify-center mb-6">
                    <Badge 
                      variant={gameState.currentType === "truth" ? "default" : "destructive"}
                      className="text-sm font-medium flex items-center gap-2"
                      data-testid={`badge-${gameState.currentType}`}
                    >
                      {gameState.currentType === "truth" ? (
                        <>
                          <MessageCircle className="w-4 h-4" />
                          Truth
                        </>
                      ) : (
                        <>
                          <Flame className="w-4 h-4" />
                          Dare
                        </>
                      )}
                    </Badge>
                  </div>

                  {/* Question/Dare Text */}
                  <div className="text-center">
                    <p className="text-xl md:text-2xl font-serif leading-relaxed text-foreground">
                      {gameState.currentType === "truth"
                        ? (gameState.currentItem as Truth)?.question
                        : (gameState.currentItem as Dare)?.activity}
                    </p>
                  </div>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <Button
                  onClick={nextQuestion}
                  size="lg"
                  className="w-full flex items-center justify-center gap-2"
                  data-testid="button-next"
                >
                  <span className="text-base md:text-lg font-medium">
                    Next {gameState.currentType === "truth" ? "Truth" : "Dare"}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => switchType(gameState.currentType === "truth" ? "dare" : "truth")}
                    variant="outline"
                    size="lg"
                    data-testid="button-switch-type"
                  >
                    Switch to {gameState.currentType === "truth" ? "Dare" : "Truth"}
                  </Button>

                  <Button
                    onClick={resetGame}
                    variant="outline"
                    size="lg"
                    className="flex items-center justify-center gap-2"
                    data-testid="button-restart"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-4 text-center border-t">
        <p className="text-sm text-muted-foreground">
          Made with care for meaningful connections
        </p>
      </footer>
    </div>
  );
}
