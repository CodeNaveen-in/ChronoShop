"use client";

import { useContext, useState, useEffect, useCallback } from "react";
import { GameContext } from "@/context/GameContext";
import { GameHeader } from "@/components/game-header";
import { WatchCard } from "@/components/watch-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Watch, WATCH_CATALOG } from "@/lib/game-data";
import { ShoppingBag, Wallet, RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function BuyPage() {
  const game = useContext(GameContext);
  const [marketWatches, setMarketWatches] = useState<Watch[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMarket = useCallback(() => {
    setIsLoading(true);
    if (game) {
      setTimeout(() => {
        const shuffled = [...WATCH_CATALOG].sort(() => 0.5 - Math.random());
        setMarketWatches(shuffled.slice(0, 6));
        setIsLoading(false);
      }, 500); // Simulate network delay
    }
  }, [game]);

  useEffect(() => {
    refreshMarket();
  }, [refreshMarket]);

  const renderSkeleton = () => (
    <Card className="flex flex-col group overflow-hidden">
      <CardHeader className="p-4">
        <Skeleton className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-gray-300" />
      </CardHeader>
      <CardContent className="flex-grow space-y-3 p-4 pt-0">
        <Skeleton className="h-6 w-3/4 bg-gray-300" />
        <div className="flex flex-wrap gap-2">
           <Skeleton className="h-5 w-16 bg-gray-300 rounded-lg" />
           <Skeleton className="h-5 w-16 bg-gray-300 rounded-lg" />
        </div>
        <Skeleton className="h-5 w-1/3 bg-gray-300" />
      </CardContent>
      <CardFooter className="p-4">
        <Skeleton className="h-10 w-full bg-gray-300" />
      </CardFooter>
    </Card>
  );

  if (!game) {
    return null;
  }
  
  const { buyWatch, inventory } = game;

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
      <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-3">
                <ShoppingBag className="w-10 h-10" />
                The Market
              </h1>
              <p className="mt-2 text-lg text-primary-foreground/80">
                A selection of fine watches available for purchase.
              </p>
            </div>
            <Button onClick={refreshMarket} variant="outline" disabled={isLoading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              <>
                {renderSkeleton()}
                {renderSkeleton()}
                {renderSkeleton()}
                {renderSkeleton()}
                {renderSkeleton()}
                {renderSkeleton()}
              </>
            ) : (
              marketWatches.map((watch) => {
                const customerAskingPrice = Math.floor(watch.baseValue * 1.1);
                const isOwned = inventory.some(w => w.id === watch.id);
                return (
                  <WatchCard key={watch.id} watch={watch}>
                    <div className="w-full">
                      <Button
                        className="w-full"
                        onClick={() => buyWatch(watch, customerAskingPrice)}
                        disabled={isOwned || game.playerState.money < customerAskingPrice}
                      >
                        <Wallet className="mr-2" /> {isOwned ? "Owned" : `Buy for $${customerAskingPrice.toLocaleString()}`}
                      </Button>
                    </div>
                  </WatchCard>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
