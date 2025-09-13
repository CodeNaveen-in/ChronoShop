"use client";

import React, { createContext, useState, ReactNode, useEffect } from "react";
import { Watch, ShopUpgrade } from "@/lib/game-data";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const GAME_STATE_KEY = "chronoShopGameState";

interface PlayerState {
  money: number;
  day: number;
  purchasedUpgrades: string[];
  watchesBought: number;
  watchesSold: number;
}

interface GameContextType {
  playerState: PlayerState;
  inventory: Watch[];
  buyWatch: (watch: Watch, price: number) => boolean;
  sellWatch: (watchId: string, price:number) => boolean;
  buyUpgrade: (upgrade: ShopUpgrade) => void;
  nextDay: () => void;
  resetGame: () => void;
  isLoading: boolean;
}

const defaultPlayerState: PlayerState = {
  money: 5000,
  day: 1,
  purchasedUpgrades: [],
  watchesBought: 0,
  watchesSold: 0,
};

export const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [playerState, setPlayerState] = useState<PlayerState>(defaultPlayerState);
  const [inventory, setInventory] = useState<Watch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    try {
      const savedState = localStorage.getItem(GAME_STATE_KEY);
      if (savedState) {
        const { playerState: savedPlayer, inventory: savedInventory } = JSON.parse(savedState);
        const validatedPlayerState = {
          ...defaultPlayerState,
          ...savedPlayer
        };
        setPlayerState(validatedPlayerState);
        setInventory(savedInventory);
      }
    } catch (error) {
      console.error("Failed to load game state from local storage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveState = (currentPlayerState: PlayerState, currentInventory: Watch[]) => {
     try {
      const stateToSave = JSON.stringify({ playerState: currentPlayerState, inventory: currentInventory });
      localStorage.setItem(GAME_STATE_KEY, stateToSave);
    } catch (error) {
      console.error("Failed to save game state to local storage", error);
    }
  }

  const buyWatch = (watch: Watch, price: number) => {
    if (playerState.money >= price) {
      const newPlayerState = { 
        ...playerState, 
        money: playerState.money - price,
        watchesBought: playerState.watchesBought + 1,
      };
      const newInventory = [...inventory, watch];
      setPlayerState(newPlayerState);
      setInventory(newInventory);
      saveState(newPlayerState, newInventory);
      toast({
        title: "Purchase Successful!",
        description: `You bought the ${watch.brand} ${watch.model} for $${price.toLocaleString()}.`,
      });
      return true;
    } else {
      toast({
        variant: "destructive",
        title: "Insufficient Funds",
        description: "You don't have enough money for this watch.",
      });
      return false;
    }
  };

  const sellWatch = (watchId: string, price: number) => {
    const watchToSell = inventory.find(w => w.id === watchId);
    if (!watchToSell) {
       toast({
        variant: "destructive",
        title: "Error",
        description: "Watch not found in inventory.",
      });
      return false;
    }

    const newPlayerState = { 
      ...playerState, 
      money: playerState.money + price,
      watchesSold: playerState.watchesSold + 1,
    };
    const newInventory = inventory.filter(w => w.id !== watchId);
    setPlayerState(newPlayerState);
    setInventory(newInventory);
    saveState(newPlayerState, newInventory);

    toast({
      title: "Sale Successful!",
      description: `You sold the ${watchToSell.brand} ${watchToSell.model} for $${price.toLocaleString()}.`,
    });
    return true;
  };
  
  const buyUpgrade = (upgrade: ShopUpgrade) => {
    if (playerState.money >= upgrade.cost && !playerState.purchasedUpgrades.includes(upgrade.id)) {
      const newPlayerState = { 
        ...playerState, 
        money: playerState.money - upgrade.cost,
        purchasedUpgrades: [...playerState.purchasedUpgrades, upgrade.id]
      };
      setPlayerState(newPlayerState);
      saveState(newPlayerState, inventory);
       toast({
        title: "Upgrade Purchased!",
        description: `You've acquired: ${upgrade.name}.`,
      });
    } else if (playerState.purchasedUpgrades.includes(upgrade.id)) {
       toast({
        variant: "destructive",
        title: "Already Owned",
        description: "You have already purchased this upgrade.",
      });
    } else {
        toast({
            variant: "destructive",
            title: "Insufficient Funds",
            description: "You don't have enough money for this upgrade.",
        });
    }
  };

  const nextDay = () => {
    const newPlayerState = {
        ...playerState,
        day: playerState.day + 1,
    };
    setPlayerState(newPlayerState);
    saveState(newPlayerState, inventory);
    toast({
      title: `Day ${playerState.day + 1}`,
      description: "A new day has begun.",
    });
  };

  const resetGame = () => {
    try {
      localStorage.removeItem(GAME_STATE_KEY);
      setPlayerState(defaultPlayerState);
      setInventory([]);
      toast({
        title: "Game Reset",
        description: "Your progress has been reset. Good luck!",
      });
      router.push("/");
    } catch (error) {
      console.error("Failed to reset game state", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not reset game progress. Please try again.",
      });
    }
  };


  const value: GameContextType = {
    playerState,
    inventory,
    buyWatch,
    sellWatch,
    buyUpgrade,
    nextDay,
    resetGame,
    isLoading
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};
