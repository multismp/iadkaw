import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Settings, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GameMode } from "@shared/schema";

interface NavbarProps {
  currentGameMode: GameMode;
  onGameModeChange: (mode: GameMode) => void;
  isAdminLoggedIn: boolean;
  onAdminClick: () => void;
}

const gameModes: { mode: GameMode; label: string; icon: string }[] = [
  { mode: "overall", label: "Overall", icon: "👑" },
  { mode: "ltm", label: "LTMs", icon: "🎯" },
  { mode: "vanilla", label: "Vanilla", icon: "⚔️" },
  { mode: "uhc", label: "UHC", icon: "❤️" },
  { mode: "pot", label: "Pot", icon: "🧪" },
  { mode: "nethop", label: "NethOP", icon: "🔥" },
  { mode: "smp", label: "SMP", icon: "🏠" },
  { mode: "sword", label: "Sword", icon: "🗡️" },
  { mode: "axe", label: "Axe", icon: "🪓" },
  { mode: "mace", label: "Mace", icon: "🔨" },
];

export default function Navbar({ currentGameMode, onGameModeChange, isAdminLoggedIn, onAdminClick }: NavbarProps) {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary flex items-center">
                <Trophy className="mr-2" size={24} />
                StarTiers
              </h1>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {gameModes.map(({ mode, label, icon }) => (
                <Button
                  key={mode}
                  variant={currentGameMode === mode ? "default" : "secondary"}
                  size="sm"
                  onClick={() => onGameModeChange(mode)}
                  className="transition-colors"
                  data-testid={`button-gamemode-${mode}`}
                >
                  <span className="mr-1">{icon}</span>
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              variant={isAdminLoggedIn ? "default" : "secondary"}
              size="sm"
              onClick={onAdminClick}
              className="transition-colors"
              data-testid="button-admin"
            >
              {isAdminLoggedIn ? <Check className="mr-2" size={16} /> : <Settings className="mr-2" size={16} />}
              Admin
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile game mode selector */}
      <div className="md:hidden border-t border-border">
        <div className="px-4 py-2">
          <div className="flex space-x-1 overflow-x-auto">
            {gameModes.map(({ mode, label, icon }) => (
              <Button
                key={mode}
                variant={currentGameMode === mode ? "default" : "secondary"}
                size="sm"
                onClick={() => onGameModeChange(mode)}
                className="flex-shrink-0 transition-colors"
                data-testid={`button-gamemode-mobile-${mode}`}
              >
                <span className="mr-1">{icon}</span>
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
