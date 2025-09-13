import Image from "next/image";
import { Watch, getWatchImage } from "@/lib/game-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WatchCardProps {
  watch: Watch;
  children?: React.ReactNode;
}

export function WatchCard({ watch, children }: WatchCardProps) {
  const image = getWatchImage(watch);

  return (
    <Card className="flex flex-col group overflow-hidden">
      <CardHeader className="p-4">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg">
          <Image
            src={image.imageUrl}
            alt={watch.description}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2 p-4 pt-0">
        <CardTitle className="text-xl">{watch.brand} {watch.model}</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{watch.style}</Badge>
          <Badge variant="secondary">{watch.era}</Badge>
        </div>
        <p className="text-sm font-bold text-primary-foreground/80">${watch.baseValue.toLocaleString()}</p>
      </CardContent>
      {children && <CardFooter className="p-4">{children}</CardFooter>}
    </Card>
  );
}
