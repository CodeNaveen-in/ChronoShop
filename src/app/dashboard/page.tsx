"use client";

import Link from "next/link";
import { useContext, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GameContext } from "@/context/GameContext";
import {
  ShoppingBag,
  Tag,
  LayoutGrid,
  Store,
  ArrowRight,
  BookOpen,
  RefreshCcw,
} from "lucide-react";
import { GameHeader } from "@/components/game-header";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import anime from "animejs";

const navItems = [
  {
    href: "/buy",
    label: "Buy Watches",
    description: "Visit the market to acquire new timepieces.",
    icon: ShoppingBag,
    color: "bg-blue-100",
  },
  {
    href: "/sell",
    label: "Sell Watches",
    description: "Meet clients and sell watches from your inventory.",
    icon: Tag,
    color: "bg-green-100",
  },
  {
    href: "/inventory",
    label: "View Inventory",
    description: "Manage your collection of watches.",
    icon: LayoutGrid,
    color: "bg-yellow-100",
  },
   {
    href: "/shop",
    label: "Upgrade Shop",
    description: "Invest in your business to attract more clients.",
    icon: Store,
    color: "bg-purple-100",
  },
  {
    href: "/quiz",
    label: "Watch Quiz",
    description: "Test your horological knowledge.",
    icon: BookOpen,
    color: "bg-red-100",
  },
];

export default function DashboardPage() {
  const game = useContext(GameContext);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    anime({
      targets: cardRefs.current,
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100, { start: 200 }),
      easing: "easeOutExpo",
    });
  }, []);

  if (!game) {
    return null;
  }

  const { nextDay, resetGame } = game;

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
       <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8 space-y-8">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
            The Future is on Your Wrist
          </h1>
          <p className="mt-2 text-lg text-primary-foreground/80">
            Your journey to becoming a master horologist starts now.
          </p>
        </div>

        <section>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {navItems.map((item, index) => (
              <div key={item.href} ref={el => cardRefs.current[index] = el}>
                <Card className="hover:shadow-lg transition-shadow bg-card text-card-foreground border-2 border-primary-foreground/20 rounded-xl h-full">
                  <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                    <div className={`p-3 rounded-lg ${item.color}`}>
                      <item.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="font-headline text-2xl">
                      {item.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-card-foreground/80">{item.description}</p>
                    <Button asChild className="w-full">
                      <Link href={item.href}>
                        Go <ArrowRight className="ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-center items-center gap-4 pt-8">
          <Button size="lg" variant="outline" onClick={nextDay}>
            End Day & Save Progress
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="lg" variant="destructive">
                <RefreshCcw className="mr-2" /> Reset Progress
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your game progress and reset your data to the beginning.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={resetGame}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </main>
    </div>
  );
}
