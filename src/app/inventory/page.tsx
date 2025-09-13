"use client";

import { useContext } from "react";
import { GameContext } from "@/context/GameContext";
import { GameHeader } from "@/components/game-header";
import { WatchCard } from "@/components/watch-card";
import { LayoutGrid, Sparkles, TrendingUp, TrendingDown, Warehouse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventoryPage() {
  const game = useContext(GameContext);

  if (!game) {
    return null; // Or a loading indicator
  }

  const { inventory, playerState } = game;

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
      <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-3">
              <LayoutGrid className="w-10 h-10" />
              Your Inventory
            </h1>
            <p className="mt-2 text-lg text-primary-foreground/80">
              A collection of your finest timepieces.
            </p>
          </div>
          
           <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Watches Owned</CardTitle>
                <Warehouse className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{inventory.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Watches Bought</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{playerState.watchesBought}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Watches Sold</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{playerState.watchesSold}</div>
              </CardContent>
            </Card>
          </div>


          {inventory.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {inventory.map((watch) => (
                <WatchCard key={watch.id} watch={watch} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-primary-foreground/20 rounded-xl bg-accent">
              <Sparkles className="mx-auto h-12 w-12 text-primary-foreground/50" />
              <h2 className="mt-2 text-xl font-semibold font-headline">Your inventory is empty.</h2>
              <p className="text-primary-foreground/80 mt-2">
                Visit the market to start buying watches!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
