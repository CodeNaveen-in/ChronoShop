"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import anime from "animejs";

export default function WelcomePage() {
  const watchImageRef = useRef(null);
  const headlineRef = useRef(null);
  const buttonRef = useRef(null);
  const sparklesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    anime({
      targets: watchImageRef.current,
      rotate: [10, -6],
      scale: [0.8, 1],
      duration: 1500,
      easing: 'easeOutElastic(1, .8)'
    });

    if (headlineRef.current) {
        const textWrapper = headlineRef.current as HTMLElement;
        textWrapper.innerHTML = textWrapper.textContent!.replace(/\S/g, "<span class='letter'>$&</span>");

        anime.timeline({loop: false})
        .add({
            targets: '.letter',
            translateY: ["1.1em", 0],
            translateX: ["0.55em", 0],
            translateZ: 0,
            rotateZ: [180, 0],
            duration: 750,
            easing: "easeOutExpo",
            delay: (el, i) => 50 * i
        });
    }

    anime({
        targets: sparklesRef.current,
        scale: [0, 1],
        opacity: [0, 1],
        duration: 1000,
        delay: anime.stagger(200, {start: 500}),
        easing: 'easeOutExpo'
    });
    
    const timer = setTimeout(() => {
        setIsReady(true);
    }, 5000);

    return () => clearTimeout(timer);

  }, []);

  useEffect(() => {
      if (isReady) {
          anime({
            targets: buttonRef.current,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 1000,
            easing: 'easeOutExpo',
        });
      }
  }, [isReady]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-secondary text-foreground p-4 overflow-hidden">
      <div className="text-center space-y-4 max-w-md mx-auto relative">
         <div ref={el => sparklesRef.current[0] = el} className="absolute -top-10 -left-10 opacity-0">
            <Sparkles className="w-16 h-16 text-primary" />
         </div>
         <div ref={el => sparklesRef.current[1] = el} className="absolute -bottom-20 -right-10 opacity-0">
            <Sparkles className="w-24 h-24 text-primary/50" />
         </div>
         <div ref={el => sparklesRef.current[2] = el} className="absolute top-20 -right-20 opacity-0">
            <Sparkles className="w-12 h-12 text-primary/70" />
         </div>

        <div ref={watchImageRef} className="relative w-64 h-64 mx-auto rounded-lg border-2 border-primary-foreground overflow-hidden shadow-2xl transform -rotate-6">
           <Image
            src="/images/welcome.jpg"
            alt="Welcome to ChronoShop"
            fill
            className="object-cover"
            data-ai-hint="man wearing watch"
          />
        </div>

        <h1 ref={headlineRef} className="font-headline text-6xl md:text-7xl font-bold tracking-tighter">
          The Time is Yours
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80">
          An amazing watch collection at its best price.
        </p>
        <div className="pt-4 h-16">
            {isReady && (
                <div ref={buttonRef} className="opacity-0">
                    <Button asChild size="lg" className="w-full">
                        <Link href="/dashboard">
                            Shop Now <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </div>
            )}
        </div>
        <p className="text-sm text-primary-foreground/60 pt-8">
            Your progress is automatically saved.
        </p>
      </div>
       <style jsx>{`
        .letter {
            display: inline-block;
            line-height: 1em;
        }
      `}</style>
    </div>
  );
}
