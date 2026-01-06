import Image from "next/image";
import { listings, users } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Star, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function SneakerDetailPage({ params }: { params: { id: string } }) {
  const listing = listings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }
  
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 h-max">
          <Carousel className="w-full">
            <CarouselContent>
              {listing.photos.map((photo, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square w-full overflow-hidden rounded-lg border">
                    <Image
                      src={photo}
                      alt={`${listing.sneakerName} - view ${index + 1}`}
                      width={800}
                      height={800}
                      className="h-full w-full object-cover"
                      data-ai-hint="sneaker detail"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-primary">{listing.brand}</p>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              {listing.sneakerName}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {listing.intent === "Sell" && listing.price && (
              <p className="text-4xl font-bold text-accent">${listing.price}</p>
            )}
             <Badge variant={listing.intent === 'Sell' ? 'default' : 'secondary'} className="text-sm px-3 py-1">
              For {listing.intent}
            </Badge>
          </div>
          
          <Card>
            <CardContent className="p-6 grid grid-cols-2 gap-4 text-sm">
              <div className="font-semibold">Size (US)</div>
              <div>{listing.size}</div>
              <div className="font-semibold">Condition</div>
              <div>{listing.condition}</div>
              <div className="font-semibold">Posted</div>
              <div>{listing.postedAt}</div>
            </CardContent>
          </Card>

          <div>
            <h2 className="text-xl font-headline font-semibold mb-2">Description</h2>
            <p className="text-muted-foreground whitespace-pre-wrap">{listing.description}</p>
          </div>
          
          <Separator />
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
               <CardTitle className="text-lg font-headline">Seller Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                   <AvatarImage src={listing.seller.avatarUrl} alt={listing.seller.name} />
                   <AvatarFallback>{getInitial(listing.seller.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Link href={`/profile/${listing.seller.name}`} className="font-semibold text-lg hover:text-primary">{listing.seller.name}</Link>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                    <span>{listing.seller.rating} ({listing.seller.reviews} reviews)</span>
                  </div>
                   <p className="text-xs text-muted-foreground">Member since {new Date(listing.seller.memberSince).getFullYear()}</p>
                </div>
                 <Link href="/messages">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Message Seller
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
