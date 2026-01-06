import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Listing } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SneakerCardProps {
  listing: Listing;
}

export default function SneakerCard({ listing }: SneakerCardProps) {
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  const getIntentBadgeVariant = (intent: Listing['intent']) => {
    switch (intent) {
      case 'Sell':
        return 'default';
      case 'Trade':
        return 'secondary';
      case 'Swap':
        return 'outline';
      default:
        return 'default';
    }
  }

  return (
    <Link href={`/sneakers/${listing.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="aspect-square w-full overflow-hidden">
            <Image
              src={listing.photos[0]}
              alt={listing.sneakerName}
              width={600}
              height={600}
              className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint="blue sneaker"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-headline font-semibold leading-tight tracking-tight group-hover:text-primary">
              {listing.sneakerName}
            </h3>
            <div className="text-right">
              {listing.intent === 'Sell' && listing.price && (
                <p className="font-semibold text-lg text-accent">${listing.price}</p>
              )}
              <Badge variant={getIntentBadgeVariant(listing.intent)} className="mt-1">
                {listing.intent}
              </Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{listing.brand} - Size {listing.size}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={listing.seller.avatarUrl} alt={listing.seller.name} />
              <AvatarFallback>{getInitial(listing.seller.name)}</AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{listing.seller.name}</span>
          </div>
          <p className="text-xs text-muted-foreground">{listing.postedAt}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
