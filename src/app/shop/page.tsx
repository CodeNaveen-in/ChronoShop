"use client";

import { useContext } from "react";
import { GameContext } from "@/context/GameContext";
import { GameHeader } from "@/components/game-header";
import { SHOP_UPGRADES } from "@/lib/game-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Store, CheckCircle, Lightbulb, Wrench, Megaphone, ShieldCheck } from "lucide-react";

const icons: { [key: string]: React.ElementType } = {
  upgrade001: Lightbulb,
  upgrade002: Wrench,
  upgrade003: Megaphone,
  upgrade004: ShieldCheck
};

export default function ShopPage() {
  const game = useContext(GameContext);

  if (!game) return null;

  const { playerState, buyUpgrade } = game;

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
      <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-3">
              <Store className="w-10 h-10" />
              Shop Upgrades
            </h1>
            <p className="mt-2 text-lg text-primary-foreground/80">
              Invest your profits to grow your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {SHOP_UPGRADES.map((upgrade) => {
              const isPurchased = playerState.purchasedUpgrades.includes(upgrade.id);
              const Icon = icons[upgrade.id] || Store;
              return (
              <Card key={upgrade.id} className="flex flex-col">
                <CardHeader>
                   <div className="flex items-center gap-4">
                    <Icon className="w-8 h-8 text-primary" />
                    <CardTitle>{upgrade.name}</CardTitle>
                  </div>
                  <CardDescription className="text-card-foreground/80 pt-2">{upgrade.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-3xl font-bold">
                    ${upgrade.cost.toLocaleString()}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => buyUpgrade(upgrade)}
                    disabled={isPurchased || playerState.money < upgrade.cost}
                  >
                    {isPurchased ? (
                      <>
                      <CheckCircle className="mr-2"/>
                       Owned
                      </>
                    ) : playerState.money < upgrade.cost ? (
                      "Insufficient Funds"
                    ) : (
                      "Buy Upgrade"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </main>
    </div>
  );
}
