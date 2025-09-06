import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Globe } from "lucide-react";
import { getMinecraftSkinUrl, getDefaultMinecraftSkin } from "@/lib/minecraft-api";
import type { Player } from "@shared/schema";
import { cn } from "@/lib/utils";

interface PlayerCardProps {
  player: Player;
  rank: number;
  isAdminLoggedIn: boolean;
  onDelete: (id: string) => void;
}

const titleDisplayNames = {
  combat_grandmaster: "Combat Grandmaster",
  combat_master: "Combat Master", 
  combat_ace: "Combat Ace",
  combat_warrior: "Combat Warrior",
  novice: "Novice",
};

const tierColors = {
  HT1: "bg-green-500",
  HT2: "bg-blue-500", 
  HT3: "bg-purple-500",
  HT4: "bg-indigo-500",
  HT5: "bg-pink-500",
  LT1: "bg-yellow-500",
  LT2: "bg-red-500",
  LT3: "bg-gray-500",
  LT4: "bg-orange-500",
  LT5: "bg-slate-500",
};

const gameModeIcons = {
  overall: "👑",
  ltm: "🎯",
  vanilla: "⚔️",
  uhc: "❤️",
  pot: "🧪", 
  axe: "🪓",
  sword: "🗡️",
  mace: "🔨",
  smp: "🏠",
  nethop: "🔥",
};

export default function PlayerCard({ player, rank, isAdminLoggedIn, onDelete }: PlayerCardProps) {
  const isTopThree = rank <= 3;
  const rankDisplay = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
  const rankColor = rank === 1 ? "text-yellow-400" : rank === 2 ? "text-gray-300" : rank === 3 ? "text-orange-400" : "text-muted-foreground";

  return (
    <Card className={cn(
      "ranking-card transition-all hover:border-primary/50 hover:-translate-y-1",
      isTopThree && "relative overflow-hidden"
    )} data-testid={`card-player-${player.id}`}>
      {isTopThree && (
        <div className="shimmer absolute inset-0 pointer-events-none" />
      )}
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className={cn("text-2xl font-bold", rankColor)} data-testid={`text-rank-${player.id}`}>
                {rankDisplay}
              </div>
            </div>
            
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary border border-border">
              <img 
                src={getMinecraftSkinUrl(player.username, 64)}
                alt={`${player.username}'s skin`}
                className="w-full h-full object-cover pixelated"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Try fallback with different service first
                  if (!target.src.includes('crafatar')) {
                    target.src = `https://crafatar.com/avatars/${player.username}?size=64&default=MHF_Steve&overlay`;
                  } else {
                    // If both services fail, use default Minecraft skin
                    target.src = getDefaultMinecraftSkin(64);
                  }
                }}
                data-testid={`img-avatar-${player.id}`}
              />
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-bold" data-testid={`text-username-${player.id}`}>
                {player.username}
              </h3>
              <div className="flex items-center space-x-2 mb-2">
                <Badge variant="secondary" className="bg-primary/20 text-primary" data-testid={`text-title-${player.id}`}>
                  {titleDisplayNames[player.title as keyof typeof titleDisplayNames]}
                </Badge>
                <span className="text-sm text-muted-foreground" data-testid={`text-points-${player.id}`}>
                  ({player.points} points)
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Globe size={14} />
                <span data-testid={`text-region-${player.id}`}>{player.region}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-muted-foreground mb-2">Tiers</div>
              <div className="flex flex-wrap gap-1 justify-end" data-testid={`text-tiers-${player.id}`}>
                {Object.entries(player.tiers as Record<string, string>).map(([mode, tier]) => (
                  <Badge 
                    key={mode} 
                    className={cn(
                      "text-white text-xs",
                      tierColors[tier as keyof typeof tierColors]
                    )}
                    data-testid={`badge-tier-${mode}-${player.id}`}
                  >
                    <span className="mr-1">{gameModeIcons[mode as keyof typeof gameModeIcons]}</span>
                    {tier}
                  </Badge>
                ))}
              </div>
            </div>
            
            {isAdminLoggedIn && (
              <Button
                variant="destructive"
                size="icon"
                onClick={() => onDelete(player.id)}
                className="transition-colors"
                data-testid={`button-delete-${player.id}`}
              >
                <Trash2 size={16} />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
