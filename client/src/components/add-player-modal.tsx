import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { validateMinecraftUsername } from "@/lib/minecraft-api";
import type { InsertPlayer, GameMode, TierLevel } from "@shared/schema";

interface AddPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const gameModes: { mode: GameMode; label: string }[] = [
  { mode: "ltm", label: "LTMs" },
  { mode: "vanilla", label: "Vanilla" },
  { mode: "uhc", label: "UHC" },
  { mode: "pot", label: "Pot" },
  { mode: "nethop", label: "NethOP" },
  { mode: "smp", label: "SMP" },
  { mode: "sword", label: "Sword" },
  { mode: "axe", label: "Axe" },
  { mode: "mace", label: "Mace" },
];

const tiers: TierLevel[] = ["HT1", "HT2", "HT3", "HT4", "HT5", "LT1", "LT2", "LT3", "LT4", "LT5"];

export default function AddPlayerModal({ isOpen, onClose }: AddPlayerModalProps) {
  const [formData, setFormData] = useState<InsertPlayer>({
    username: "",
    points: 0,
    region: "NA",
    title: "novice",
    tiers: {},
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createPlayerMutation = useMutation({
    mutationFn: async (data: InsertPlayer) => {
      const response = await apiRequest("POST", "/api/players", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      onClose();
      resetForm();
      toast({
        title: "Success",
        description: "Player added successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add player",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      username: "",
      points: 0,
      region: "NA",
      title: "novice",
      tiers: {},
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateMinecraftUsername(formData.username)) {
      toast({
        title: "Error",
        description: "Invalid Minecraft username. Must be 3-16 characters, alphanumeric and underscores only.",
        variant: "destructive",
      });
      return;
    }

    // Clean up tiers data - remove any undefined values
    const cleanTiers = Object.fromEntries(
      Object.entries(formData.tiers).filter(([_, value]) => value !== undefined)
    );

    const dataToSubmit = {
      ...formData,
      tiers: cleanTiers,
    };

    createPlayerMutation.mutate(dataToSubmit);
  };

  const handleTierChange = (mode: GameMode, tier: TierLevel | "none") => {
    setFormData(prev => {
      const newTiers = { ...prev.tiers };
      if (tier !== "none") {
        newTiers[mode] = tier;
      } else {
        delete newTiers[mode];
      }
      return {
        ...prev,
        tiers: newTiers,
      };
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-add-player">
        <DialogHeader>
          <DialogTitle>Add New Player</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="username">Minecraft Username</Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                placeholder="Enter username"
                required
                data-testid="input-username"
              />
            </div>
            
            <div>
              <Label htmlFor="points">Points</Label>
              <Input
                id="points"
                type="number"
                min="0"
                value={formData.points}
                onChange={(e) => setFormData(prev => ({ ...prev, points: parseInt(e.target.value) || 0 }))}
                placeholder="0"
                required
                data-testid="input-points"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="region">Region</Label>
              <Select 
                value={formData.region} 
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, region: value }))}
              >
                <SelectTrigger data-testid="select-region">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NA">North America</SelectItem>
                  <SelectItem value="EU">Europe</SelectItem>
                  <SelectItem value="AS">Asia</SelectItem>
                  <SelectItem value="AU">Australia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="title">Title</Label>
              <Select 
                value={formData.title} 
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, title: value }))}
              >
                <SelectTrigger data-testid="select-title">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="combat_grandmaster">Combat Grandmaster</SelectItem>
                  <SelectItem value="combat_master">Combat Master</SelectItem>
                  <SelectItem value="combat_ace">Combat Ace</SelectItem>
                  <SelectItem value="combat_warrior">Combat Warrior</SelectItem>
                  <SelectItem value="novice">Novice</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Game Mode Tiers</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {gameModes.map(({ mode, label }) => (
                <div key={mode}>
                  <Label htmlFor={`tier-${mode}`} className="text-xs font-medium mb-1 block">
                    {label}
                  </Label>
                  <Select 
                    value={formData.tiers[mode] || "none"} 
                    onValueChange={(value: TierLevel | "none") => handleTierChange(mode, value)}
                  >
                    <SelectTrigger className="h-8 text-sm" data-testid={`select-tier-${mode}`}>
                      <SelectValue placeholder="None" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      {tiers.map((tier) => (
                        <SelectItem key={tier} value={tier}>
                          {tier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-add">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createPlayerMutation.isPending}
              data-testid="button-submit-add"
            >
              {createPlayerMutation.isPending ? "Adding..." : "Add Player"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
