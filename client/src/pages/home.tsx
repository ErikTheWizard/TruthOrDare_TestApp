import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { GameType, Player, Truth, Dare, GenerationStrategy } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MessageCircle, Flame, Sparkles, RotateCcw, ArrowRight, Settings, Zap, Database } from "lucide-react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();
  const [gameState, setGameState] = useState<{
    currentType: GameType | null;
    currentItem: Truth | Dare | null;
    askedTruthIds: number[];
    askedDareIds: number[];
    roundCount: number;
    isRevealed: boolean;
    selectedPlayerId: string | null;
    generationStrategy: GenerationStrategy;
  }>({
    currentType: null,
    currentItem: null,
    askedTruthIds: [],
    askedDareIds: [],
    roundCount: 0,
    isRevealed: false,
    selectedPlayerId: null,
    generationStrategy: "hardcoded",
  });

  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch all players
  const { data: players = [] } = useQuery<Player[]>({
    queryKey: ["/api/players"],
  });

  // Set default player when players load
  useEffect(() => {
    if (players.length > 0 && !gameState.selectedPlayerId) {
      setGameState(prev => ({ ...prev, selectedPlayerId: players[0].id }));
    }
  }, [players, gameState.selectedPlayerId]);

  const generateContent = async (type: GameType) => {
    setIsGenerating(true);
    try {
      const usedIds = type === "truth" ? gameState.askedTruthIds : gameState.askedDareIds;
      
      const response = await apiRequest("POST", "/api/generate", {
        type,
        strategy: gameState.generationStrategy,
        playerId: gameState.selectedPlayerId,
        usedIds,
      });

      const newItem = await response.json() as Truth | Dare;
      
      setGameState((prev) => ({
        ...prev,
        currentType: type,
        currentItem: newItem,
        askedTruthIds: type === "truth" ? [...prev.askedTruthIds, newItem.id] : prev.askedTruthIds,
        askedDareIds: type === "dare" ? [...prev.askedDareIds, newItem.id] : prev.askedDareIds,
        roundCount: prev.roundCount + 1,
        isRevealed: false,
      }));

      setTimeout(() => {
        setGameState(prev => ({ ...prev, isRevealed: true }));
      }, 50);
    } catch (error) {
      console.error("Generation error:", error);
      toast({
        title: "Error",
        description: "Failed to generate content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const selectTruth = () => {
    generateContent("truth");
  };

  const selectDare = () => {
    generateContent("dare");
  };

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      currentType: null,
      currentItem: null,
      askedTruthIds: [],
      askedDareIds: [],
      roundCount: 0,
      isRevealed: false,
    }));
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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Truth or Dare
              </h1>
              <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            </div>
            <Link href="/setup">
              <Button variant="outline" size="icon" data-testid="button-setup">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
          </div>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Deep Connection Game for Adults
          </p>

          {/* Player & Strategy Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto">
            <div className="space-y-2">
              <Label htmlFor="player-select" className="text-sm">Player</Label>
              <Select
                value={gameState.selectedPlayerId || undefined}
                onValueChange={(value) => setGameState(prev => ({ ...prev, selectedPlayerId: value }))}
              >
                <SelectTrigger id="player-select" data-testid="select-player">
                  <SelectValue placeholder="Select player" />
                </SelectTrigger>
                <SelectContent>
                  {players.map((player) => (
                    <SelectItem key={player.id} value={player.id}>
                      {player.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="strategy-select" className="text-sm">Generation Mode</Label>
              <Select
                value={gameState.generationStrategy}
                onValueChange={(value) => setGameState(prev => ({ ...prev, generationStrategy: value as GenerationStrategy }))}
              >
                <SelectTrigger id="strategy-select" data-testid="select-strategy">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hardcoded">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4" />
                      <span>Hardcoded</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="ai-generated">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      <span>AI-Generated</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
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
                  {gameState.generationStrategy === "ai-generated" 
                    ? `AI will generate personalized content for ${players.find(p => p.id === gameState.selectedPlayerId)?.name || "the selected player"}`
                    : "Select from our curated collection of questions and activities"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Truth Button */}
                <Button
                  onClick={selectTruth}
                  size="lg"
                  variant="outline"
                  className="w-full"
                  disabled={isGenerating}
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
                  disabled={isGenerating}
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
                      {gameState.generationStrategy === "ai-generated" && (
                        <Zap className="w-3 h-3 ml-1" />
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
                  disabled={isGenerating}
                  data-testid="button-next"
                >
                  <span className="text-base md:text-lg font-medium">
                    {isGenerating ? "Generating..." : `Next ${gameState.currentType === "truth" ? "Truth" : "Dare"}`}
                  </span>
                  {!isGenerating && <ArrowRight className="w-5 h-5" />}
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => switchType(gameState.currentType === "truth" ? "dare" : "truth")}
                    variant="outline"
                    size="lg"
                    disabled={isGenerating}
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
