import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Edit, Save, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Player, InsertPlayer } from "@shared/schema";

export default function Admin() {
  const [editingPlayer, setEditingPlayer] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<InsertPlayer>>({});

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: players = [], isLoading } = useQuery<Player[]>({
    queryKey: ["/api/players"],
  });

  const updatePlayerMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertPlayer> }) => {
      const response = await apiRequest("PATCH", `/api/players/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      setEditingPlayer(null);
      setEditForm({});
      toast({
        title: "Success",
        description: "Player updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update player",
        variant: "destructive",
      });
    },
  });

  const deletePlayerMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/players/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      toast({
        title: "Success",
        description: "Player deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete player",
        variant: "destructive",
      });
    },
  });

  const startEdit = (player: Player) => {
    setEditingPlayer(player.id);
    setEditForm({
      username: player.username,
      points: player.points,
      region: player.region as any,
      title: player.title as any,
      tiers: player.tiers as any,
    });
  };

  const cancelEdit = () => {
    setEditingPlayer(null);
    setEditForm({});
  };

  const saveEdit = () => {
    if (editingPlayer && editForm) {
      updatePlayerMutation.mutate({ id: editingPlayer, data: editForm });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this player?")) {
      deletePlayerMutation.mutate(id);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      
      <div className="space-y-4">
        {players.map((player) => (
          <Card key={player.id}>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                {editingPlayer === player.id ? (
                  <Input
                    value={editForm.username || ""}
                    onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                    className="max-w-xs"
                  />
                ) : (
                  <span>{player.username}</span>
                )}
                
                <div className="flex space-x-2">
                  {editingPlayer === player.id ? (
                    <>
                      <Button size="sm" onClick={saveEdit} disabled={updatePlayerMutation.isPending}>
                        <Save size={16} />
                      </Button>
                      <Button size="sm" variant="outline" onClick={cancelEdit}>
                        <X size={16} />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" variant="outline" onClick={() => startEdit(player)}>
                        <Edit size={16} />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive" 
                        onClick={() => handleDelete(player.id)}
                        disabled={deletePlayerMutation.isPending}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </>
                  )}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Label>Points</Label>
                  {editingPlayer === player.id ? (
                    <Input
                      type="number"
                      value={editForm.points || 0}
                      onChange={(e) => setEditForm(prev => ({ ...prev, points: parseInt(e.target.value) || 0 }))}
                    />
                  ) : (
                    <p>{player.points}</p>
                  )}
                </div>
                
                <div>
                  <Label>Region</Label>
                  <p>{player.region}</p>
                </div>
                
                <div>
                  <Label>Title</Label>
                  <p>{player.title}</p>
                </div>
                
                <div>
                  <Label>Created</Label>
                  <p>{new Date(player.createdAt!).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
