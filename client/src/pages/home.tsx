import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, LogOut, Users, Gamepad2 } from "lucide-react";
import Navbar from "@/components/navbar";
import PlayerCard from "@/components/player-card";
import AdminLoginModal from "@/components/admin-login-modal";
import AddPlayerModal from "@/components/add-player-modal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Player, GameMode } from "@shared/schema";

export default function Home() {
  const [currentGameMode, setCurrentGameMode] = useState<GameMode>("overall");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showAddPlayerModal, setShowAddPlayerModal] = useState(false);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: allPlayers = [], isLoading } = useQuery<Player[]>({
    queryKey: ["/api/players"],
  });

  // Filter players based on selected game mode
  const players = useMemo(() => {
    if (currentGameMode === "overall") {
      // Show all players for overall ranking
      return allPlayers.sort((a, b) => b.points - a.points);
    } else {
      // Show only players that have a tier in the selected game mode
      return allPlayers
        .filter(player => {
          const tiers = player.tiers as Record<string, string>;
          return tiers && tiers[currentGameMode];
        })
        .sort((a, b) => {
          // Sort by points for now, could be enhanced to sort by tier level
          return b.points - a.points;
        });
    }
  }, [allPlayers, currentGameMode]);

  const deletePlayerMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/players/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      toast({
        title: "Success",
        description: "Player removed successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove player",
        variant: "destructive",
      });
    },
  });

  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
      return; // Already logged in
    }
    setShowAdminModal(true);
  };

  const handleAddPlayer = () => {
    if (!isAdminLoggedIn) {
      setShowAdminModal(true);
      return;
    }
    setShowAddPlayerModal(true);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    toast({
      title: "Success",
      description: "Logged out successfully!",
    });
  };

  const handleDeletePlayer = (id: string) => {
    if (!isAdminLoggedIn) return;
    
    if (confirm("Are you sure you want to remove this player?")) {
      deletePlayerMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar
          currentGameMode={currentGameMode}
          onGameModeChange={setCurrentGameMode}
          isAdminLoggedIn={isAdminLoggedIn}
          onAdminClick={handleAdminClick}
        />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-muted rounded"></div>
                    <div className="w-16 h-16 bg-muted rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-32"></div>
                      <div className="h-3 bg-muted rounded w-24"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        currentGameMode={currentGameMode}
        onGameModeChange={setCurrentGameMode}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminClick={handleAdminClick}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Server Info Section */}
        <div className="mb-8 text-center">
          <Card className="border border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
                  <Gamepad2 className="text-2xl text-primary-foreground" size={32} />
                </div>
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                StarTiers Competitive Rankings
              </h2>
              <p className="text-muted-foreground">
                Track your competitive gaming performance across multiple game modes
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Rankings Section */}
        {players.length === 0 ? (
          <div className="text-center py-16" data-testid="empty-state">
            <Users className="mx-auto text-6xl text-muted-foreground mb-4" size={96} />
            <h3 className="text-xl font-semibold mb-2">No Players Yet</h3>
            <p className="text-muted-foreground mb-6">
              Add some players to get started with the rankings!
            </p>
            <Button onClick={handleAddPlayer} data-testid="button-add-first-player">
              <Plus className="mr-2" size={16} />
              Add First Player
            </Button>
          </div>
        ) : (
          <div className="space-y-4" data-testid="rankings-container">
            {players.map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                rank={index + 1}
                isAdminLoggedIn={isAdminLoggedIn}
                onDelete={handleDeletePlayer}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Admin Controls */}
      {isAdminLoggedIn && (
        <div className="fixed bottom-6 right-6 flex flex-col space-y-3" data-testid="admin-controls">
          <Button
            onClick={handleAddPlayer}
            className="w-14 h-14 rounded-full shadow-lg transition-all hover:scale-105"
            data-testid="button-add-player"
          >
            <Plus size={20} />
          </Button>
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="w-14 h-14 rounded-full shadow-lg transition-all hover:scale-105"
            data-testid="button-logout"
          >
            <LogOut size={20} />
          </Button>
        </div>
      )}

      {/* Modals */}
      <AdminLoginModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        onLoginSuccess={() => setIsAdminLoggedIn(true)}
      />
      
      <AddPlayerModal
        isOpen={showAddPlayerModal}
        onClose={() => setShowAddPlayerModal(false)}
      />
    </div>
  );
}
