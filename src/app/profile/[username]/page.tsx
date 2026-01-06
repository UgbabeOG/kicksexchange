import Image from "next/image";
import { users, listings } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SneakerCard from "@/components/sneakers/sneaker-card";
import { Star, Calendar, MessageSquare, Edit } from "lucide-react";
import Link from "next/link";

export default function ProfilePage({ params }: { params: { username: string } }) {
  const user = users.find((u) => u.name === params.username);

  if (!user) {
    notFound();
  }

  const userListings = listings.filter((l) => l.seller.id === user.id);
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/50 to-accent/50" />
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col md:flex-row items-start md:items-end -mt-16">
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="text-4xl">{getInitial(user.name)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 md:ml-6 flex-1">
              <h1 className="font-headline text-3xl font-bold tracking-tighter">{user.name}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1.5 text-yellow-400 fill-yellow-400" />
                  <span>{user.rating} ({user.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5" />
                  <span>Joined in {new Date(user.memberSince).getFullYear()}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 md:mt-0 space-x-2">
              <Button variant="outline"><Edit className="mr-2 h-4 w-4"/> Edit Profile</Button>
              <Link href="/messages">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90"><MessageSquare className="mr-2 h-4 w-4"/> Message</Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="listings" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="listings">Active Listings</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
        </TabsList>
        <TabsContent value="listings" className="mt-6">
          {userListings.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {userListings.map((listing) => (
                <SneakerCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-lg border-2 border-dashed">
              <h3 className="text-xl font-semibold">No Active Listings</h3>
              <p className="text-muted-foreground mt-2">This user hasn't listed any sneakers yet.</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="history" className="mt-6">
           <div className="text-center py-16 rounded-lg border-2 border-dashed">
              <h3 className="text-xl font-semibold">No Trade History</h3>
              <p className="text-muted-foreground mt-2">Completed trades will appear here.</p>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
