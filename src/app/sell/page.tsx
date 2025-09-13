"use client";

import { useContext, useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { GameContext } from "@/context/GameContext";
import { GameHeader } from "@/components/game-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getWatchImage, getCustomerImage, Watch, Customer, CUSTOMER_PERSONAS } from "@/lib/game-data";
import { Tag, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

type HaggleState = "ready" | "success" | "failure";

const CLIENT_TIMER_DURATION = 60000; // 60 seconds

export default function SellPage() {
  const game = useContext(GameContext);
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [initialOfferPrice, setInitialOfferPrice] = useState(0);
  const [finalOfferPrice, setFinalOfferPrice] = useState(0);
  const [haggleState, setHaggleState] = useState<HaggleState>("ready");
  const [hasHaggled, setHasHaggled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(CLIENT_TIMER_DURATION);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const getNumberOfClients = useCallback(() => {
    if (!game) return 1;
    const hasLightingUpgrade = game.playerState.purchasedUpgrades.includes('upgrade001');
    return hasLightingUpgrade ? Math.floor(CUSTOMER_PERSONAS.length / 2) : 3;
  }, [game]);
  
  const [customerPool, setCustomerPool] = useState<Customer[]>([]);

  const resetOffer = useCallback(() => {
    setSelectedWatch(null);
    setInitialOfferPrice(0);
    setFinalOfferPrice(0);
    setHaggleState("ready");
    setHasHaggled(false);
    setTimeLeft(CLIENT_TIMER_DURATION);
  }, []);

  const getNextCustomer = useCallback(() => {
    if (game) {
       if (customerPool.length === 0) {
        const shuffled = [...CUSTOMER_PERSONAS].sort(() => 0.5 - Math.random());
        const pool = shuffled.slice(0, getNumberOfClients());
        setCustomerPool(pool);
        setCurrentCustomer(pool[0]);
      } else {
        const currentIndex = customerPool.findIndex(c => c.id === currentCustomer?.id);
        const nextIndex = (currentIndex + 1) % customerPool.length;
        setCurrentCustomer(customerPool[nextIndex]);
      }
      resetOffer();
    }
  }, [game, customerPool, currentCustomer, getNumberOfClients, resetOffer]);
  
    useEffect(() => {
    if (game && !currentCustomer) {
      const shuffled = [...CUSTOMER_PERSONAS].sort(() => 0.5 - Math.random());
      const pool = shuffled.slice(0, getNumberOfClients());
      setCustomerPool(pool);
      setCurrentCustomer(pool[0]);
      resetOffer();
    }
  }, [game, currentCustomer, getNumberOfClients, resetOffer]);

  useEffect(() => {
    if (!currentCustomer) return;
    
    setTimeLeft(CLIENT_TIMER_DURATION);
    
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1000) {
          getNextCustomer();
          return CLIENT_TIMER_DURATION;
        }
        return prevTime - 1000;
      });
    }, 1000);

    return () => {
        if(timerRef.current) clearInterval(timerRef.current)
    };
  }, [currentCustomer, getNextCustomer]);


  useEffect(() => {
    if (selectedWatch && game) {
       // Base multiplier
      let multiplier = 1.1; // 10% over base

      // Marketing campaign adds a 10% boost
      if (game.playerState.purchasedUpgrades.includes('upgrade003')) {
        multiplier += 0.1;
      }
      // Authentication tools add a 5% boost
      if (game.playerState.purchasedUpgrades.includes('upgrade004')) {
        multiplier += 0.05;
      }
      
      // Repair kit adds 10% to the base value first
      const watchValue = game.playerState.purchasedUpgrades.includes('upgrade002')
        ? selectedWatch.baseValue * 1.1 
        : selectedWatch.baseValue;

      const offer = Math.floor(watchValue * multiplier);
      setInitialOfferPrice(offer);
      setFinalOfferPrice(offer);
      setHaggleState("ready");
      setHasHaggled(false);
    }
  }, [selectedWatch, game]);

  if (!game || !currentCustomer) return null;

  const { inventory, sellWatch } = game;
  
  const customerRequest = currentCustomer.preferredStyle;
  const sellableWatches = inventory.filter(w => w.style === customerRequest);
  const customerImage = getCustomerImage(currentCustomer);

  const handleSell = () => {
    if (selectedWatch && finalOfferPrice > 0) {
      if (sellWatch(selectedWatch.id, finalOfferPrice)) {
          resetOffer();
          getNextCustomer();
      }
    }
  };

  const handleHaggle = () => {
    const isSuccess = Math.random() > 0.5; // 50% chance of success
    if (isSuccess) {
      const increase = Math.random() * 0.20; // 0% to 20% increase
      setFinalOfferPrice(Math.floor(finalOfferPrice * (1 + increase)));
      setHaggleState("success");
    } else {
      const decrease = Math.random() * 0.50; // 0% to 50% decrease
      setFinalOfferPrice(Math.floor(finalOfferPrice * (1 - decrease)));
      setHaggleState("failure");
    }
    setHasHaggled(true);
  };

  const progress = (timeLeft / CLIENT_TIMER_DURATION) * 100;

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
      <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight flex items-center gap-3">
              <Tag className="w-10 h-10" />
              Meet a Client
            </h1>
            <p className="mt-2 text-lg text-primary-foreground/80">
              A potential buyer has entered your shop. Don't keep them waiting!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20 border-2 border-primary-foreground/50">
                    <AvatarImage src={customerImage.imageUrl} alt={customerImage.description} />
                    <AvatarFallback>{currentCustomer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{currentCustomer.name}</CardTitle>
                    <CardDescription className="text-card-foreground/80">{currentCustomer.persona}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <blockquote className="text-xl font-semibold italic border-l-4 border-primary pl-4 text-left">
                  "I'm looking for a nice <span className="text-primary font-bold">{customerRequest}</span> watch. What have you got for me?"
                </blockquote>
                <div className="space-y-2 pt-4">
                    <Progress value={progress} className="w-full h-2" />
                    <p className="text-sm text-muted-foreground">Client will leave in {Math.ceil(timeLeft / 1000)}s</p>
                </div>
                {selectedWatch && (
                  <Card className="text-left bg-accent">
                    <CardHeader>
                        <CardTitle>Your Offer</CardTitle>
                        <CardDescription>{selectedWatch.brand} {selectedWatch.model}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p>The customer inspects the watch and makes an initial offer of <span className="font-bold text-secondary-foreground">${initialOfferPrice.toLocaleString()}</span>.</p>
                        {haggleState !== 'ready' && (
                          <Alert variant={haggleState === 'success' ? 'default' : 'destructive'} className="border-2">
                            <AlertTitle>{haggleState === 'success' ? 'Haggle Successful!' : 'Haggle Failed!'}</AlertTitle>
                            <AlertDescription>
                              {haggleState === 'success' 
                                ? `The customer agrees to a new price of $${finalOfferPrice.toLocaleString()}!`
                                : `The customer is offended and lowers their offer to $${finalOfferPrice.toLocaleString()}!`
                              }
                            </AlertDescription>
                          </Alert>
                        )}
                        <p className="text-lg font-bold">Final Offer: ${finalOfferPrice.toLocaleString()}</p>
                    </CardContent>
                    <CardFooter className="gap-4">
                         <Button onClick={handleSell}>Accept Offer</Button>
                         <Button onClick={handleHaggle} variant="outline" disabled={hasHaggled}>
                           Haggle
                         </Button>
                    </CardFooter>
                  </Card>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your {customerRequest} Watches</CardTitle>
                <CardDescription>Select a watch to offer to the client.</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  {sellableWatches.length > 0 ? (
                    <div className="space-y-4">
                      {sellableWatches.map((watch) => {
                        const image = getWatchImage(watch);
                        const baseValue = game.playerState.purchasedUpgrades.includes('upgrade002') 
                          ? Math.floor(watch.baseValue * 1.1)
                          : watch.baseValue;
                        return (
                          <div
                            key={watch.id}
                            className={`p-2 rounded-lg cursor-pointer border-2 ${selectedWatch?.id === watch.id ? 'border-primary bg-accent' : 'border-transparent hover:bg-accent'}`}
                            onClick={() => setSelectedWatch(watch)}
                          >
                            <div className="flex items-center gap-4">
                               <div className="relative w-24 h-16 rounded-md overflow-hidden border-2 border-primary-foreground/20">
                                <Image
                                    src={image.imageUrl}
                                    alt={watch.model}
                                    fill
                                    className="object-cover"
                                    sizes="96px"
                                />
                               </div>
                              <div>
                                <h3 className="font-semibold font-headline">{watch.brand} {watch.model}</h3>
                                <p className="text-sm text-card-foreground/80">Value: ${baseValue.toLocaleString()}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                     <div className="text-center py-16 border-2 border-dashed border-primary-foreground/20 rounded-xl bg-accent">
                        <Sparkles className="mx-auto h-12 w-12 text-primary-foreground/50" />
                        <h2 className="mt-2 text-xl font-semibold font-headline">No Matching Watches</h2>
                        <p className="text-primary-foreground/80 mt-2">
                           You have no <span className="font-semibold">{customerRequest}</span> watches.
                        </p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
