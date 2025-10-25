import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Player, InsertPlayer } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { ArrowLeft, UserPlus, Trash2, Edit2, Save, X } from "lucide-react";

export default function Setup() {
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertPlayer>>({
    name: "",
    preferences: "",
    boundaries: "",
    spicyLevel: 5,
    capabilities: "",
    otherNotes: "",
  });

  // Fetch all players
  const { data: players = [], isLoading } = useQuery<Player[]>({
    queryKey: ["/api/players"],
  });

  // Create player mutation
  const createMutation = useMutation({
    mutationFn: (data: InsertPlayer) => apiRequest("POST", "/api/players", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      resetForm();
      toast({
        title: "Player created",
        description: "New player has been added successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create player. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update player mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertPlayer> }) =>
      apiRequest("PUT", `/api/players/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      setEditingId(null);
      resetForm();
      toast({
        title: "Player updated",
        description: "Player profile has been updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update player. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete player mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/players/${id}`, undefined),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      toast({
        title: "Player deleted",
        description: "Player has been removed successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete player. Please try again.",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      name: "",
      preferences: "",
      boundaries: "",
      spicyLevel: 5,
      capabilities: "",
      otherNotes: "",
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleEdit = (player: Player) => {
    setEditingId(player.id);
    setFormData({
      name: player.name,
      preferences: player.preferences || "",
      boundaries: player.boundaries || "",
      spicyLevel: player.spicyLevel,
      capabilities: player.capabilities || "",
      otherNotes: player.otherNotes || "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name?.trim()) {
      toast({
        title: "Validation error",
        description: "Player name is required",
        variant: "destructive",
      });
      return;
    }

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: formData as InsertPlayer });
    } else {
      createMutation.mutate(formData as InsertPlayer);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back-home">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-serif font-bold">Player Setup</h1>
              <p className="text-sm text-muted-foreground">Manage player profiles and preferences</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Add New Player Button */}
          {!isAdding && !editingId && (
            <Button
              onClick={() => setIsAdding(true)}
              size="lg"
              className="w-full"
              data-testid="button-add-player"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Add New Player
            </Button>
          )}

          {/* Add/Edit Form */}
          {(isAdding || editingId) && (
            <Card data-testid="card-player-form">
              <CardHeader>
                <CardTitle>{editingId ? "Edit Player" : "New Player"}</CardTitle>
                <CardDescription>
                  Create a profile to personalize truths and dares
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter player name"
                      data-testid="input-player-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferences">Preferences</Label>
                    <Textarea
                      id="preferences"
                      value={formData.preferences || ""}
                      onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
                      placeholder="What topics or activities do you enjoy? (e.g., deep conversations, creative challenges, humor)"
                      data-testid="input-player-preferences"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="boundaries">Boundaries</Label>
                    <Textarea
                      id="boundaries"
                      value={formData.boundaries || ""}
                      onChange={(e) => setFormData({ ...formData, boundaries: e.target.value })}
                      placeholder="What topics or activities should be avoided? (e.g., no physical dares, avoid family topics)"
                      data-testid="input-player-boundaries"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="spicyLevel">
                      Spicy Level: {formData.spicyLevel}/10
                    </Label>
                    <div className="relative">
                      <Slider
                        id="spicyLevel"
                        value={[formData.spicyLevel || 5]}
                        onValueChange={(value) => setFormData({ ...formData, spicyLevel: value[0] })}
                        min={1}
                        max={10}
                        step={1}
                        data-testid="slider-spicy-level"
                        aria-label="Spicy Level Slider"
                      />
                      {/* Hidden input synced with slider for automated testing support.
                          This enables e2e tests to programmatically set slider values
                          while preserving the visual slider UX for end users. */}
                      <input
                        type="number"
                        value={formData.spicyLevel || 5}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 5;
                          setFormData({ ...formData, spicyLevel: Math.max(1, Math.min(10, val)) });
                        }}
                        min={1}
                        max={10}
                        className="absolute opacity-0 pointer-events-none"
                        aria-hidden="true"
                        tabIndex={-1}
                        data-testid="input-spicy-level-hidden"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      1 = Mild & Safe • 5 = Moderate • 10 = Very Bold
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capabilities">Capabilities</Label>
                    <Textarea
                      id="capabilities"
                      value={formData.capabilities || ""}
                      onChange={(e) => setFormData({ ...formData, capabilities: e.target.value })}
                      placeholder="Any physical limitations or special abilities? (e.g., can't dance, great at singing)"
                      data-testid="input-player-capabilities"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="otherNotes">Other Notes</Label>
                    <Textarea
                      id="otherNotes"
                      value={formData.otherNotes || ""}
                      onChange={(e) => setFormData({ ...formData, otherNotes: e.target.value })}
                      placeholder="Any other information to personalize the experience"
                      data-testid="input-player-notes"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      size="lg"
                      className="flex-1"
                      disabled={createMutation.isPending || updateMutation.isPending}
                      data-testid="button-save-player"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {editingId ? "Update Player" : "Create Player"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={resetForm}
                      data-testid="button-cancel-edit"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Players List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Players ({players.length})</h2>
            
            {isLoading ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                  Loading players...
                </CardContent>
              </Card>
            ) : players.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                  No players yet. Add your first player to get started!
                </CardContent>
              </Card>
            ) : (
              players.map((player) => (
                <Card key={player.id} data-testid={`card-player-${player.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-semibold">{player.name}</h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          {player.preferences && (
                            <p><span className="font-medium">Preferences:</span> {player.preferences}</p>
                          )}
                          {player.boundaries && (
                            <p><span className="font-medium">Boundaries:</span> {player.boundaries}</p>
                          )}
                          <p><span className="font-medium">Spicy Level:</span> {player.spicyLevel}/10</p>
                          {player.capabilities && (
                            <p><span className="font-medium">Capabilities:</span> {player.capabilities}</p>
                          )}
                          {player.otherNotes && (
                            <p><span className="font-medium">Notes:</span> {player.otherNotes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleEdit(player)}
                          data-testid={`button-edit-${player.id}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => deleteMutation.mutate(player.id)}
                          disabled={deleteMutation.isPending}
                          data-testid={`button-delete-${player.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
