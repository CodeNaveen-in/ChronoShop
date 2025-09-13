"use client";

import { useContext } from "react";
import { GameContext } from "@/context/GameContext";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import Link from 'next/link';
import { ChronoShopIcon } from './icons';

export function GameHeader() {
  const game = useContext(GameContext);

  if (game?.isLoading) {
      return (
          <header className="p-4 border-b border-primary-foreground/20">
              <div className="flex items-center justify-between">
                <Skeleton className="h-8 w-24" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-8 w-32" />
                </div>
              </div>
          </header>
      )
  }

  if (!game) return null;

  const { playerState } = game;

  return (
    <header className="p-4 border-b border-primary-foreground/20 bg-secondary/50 sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <Link href="/dashboard" className="flex items-center gap-2">
            <ChronoShopIcon className="w-8 h-8" />
            <h1 className="font-headline text-2xl font-bold tracking-tight hidden md:block">
                ChronoShop
            </h1>
        </Link>
        <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-lg p-2 px-4 border-2">
            <Calendar className="mr-2 h-5 w-5" />
            Day: {playerState.day}
            </Badge>
            <Badge variant="outline" className="text-lg p-2 px-4 border-2">
            <DollarSign className="mr-2 h-5 w-5" />
            ${playerState.money.toLocaleString()}
            </Badge>
        </div>
      </div>
    </header>
  );
}
