"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  Tag,
  LayoutGrid,
  Store,
  BookOpen,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import { ChronoShopIcon } from "@/components/icons";
import { Skeleton } from "../ui/skeleton";
import { useContext, useEffect, useRef } from "react";
import { GameContext } from "@/context/GameContext";
import React from 'react';
import anime from 'animejs';

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/buy", label: "The Market", icon: ShoppingBag },
  { href: "/sell", label: "Sell", icon: Tag },
  { href: "/inventory", label: "Inventory", icon: LayoutGrid },
  { href: "/quiz", label: "Quiz", icon: BookOpen },
  { href: "/shop", label: "Upgrades", icon: Store },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const game = useContext(GameContext);
  const loadingSpinnerRef = useRef(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (game?.isLoading && loadingSpinnerRef.current) {
        anime({
            targets: loadingSpinnerRef.current,
            rotate: '1turn',
            scale: [0.8, 1],
            loop: true,
            duration: 1500,
            direction: 'alternate',
            easing: 'easeInOutSine'
        });
    }
  }, [game?.isLoading]);

  useEffect(() => {
    if (iconRef.current) {
        const iconPaths = iconRef.current.querySelectorAll('.chrono-icon-paths path, .chrono-icon-paths circle, .chrono-icon-paths polyline');
        const timeline = anime.timeline({
            easing: 'easeInOutSine',
            duration: 500,
        });

        iconPaths.forEach(path => {
            const length = (path as SVGPathElement).getTotalLength();
            (path as SVGPathElement).style.strokeDasharray = `${length} ${length}`;
            (path as SVGPathElement).style.strokeDashoffset = anime.formatValue(length, 'px');
        });
        
        timeline.add({
            targets: iconPaths,
            strokeDashoffset: [anime.setDashoffset, 0],
            delay: anime.stagger(100)
        });
    }
  }, []);

  if (pathname === '/') {
    return <>{children}</>;
  }
  
  const showSidebar = !game?.isLoading;

  return (
    <SidebarProvider>
      {showSidebar && (
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center justify-center gap-2 p-2">
              <ChronoShopIcon ref={iconRef} className="w-10 h-10" />
              <div className="flex flex-col">
                <h2 className="font-headline text-2xl font-semibold">
                  ChronoShop
                </h2>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             {/* Footer content can be added here if needed in the future */}
          </SidebarFooter>
        </Sidebar>
      )}
      <SidebarInset className={showSidebar ? "" : "md:pl-0"}>
        {game?.isLoading ? <div className="flex items-center justify-center h-screen"><Skeleton ref={loadingSpinnerRef} className="w-64 h-64 rounded-full" /></div> : children}
      </SidebarInset>
    </SidebarProvider>
  );
}
