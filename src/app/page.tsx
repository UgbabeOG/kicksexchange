import { listings } from "@/lib/data";
import SneakerCard from "@/components/sneakers/sneaker-card";
import SneakerFilters from "@/components/sneakers/sneaker-filters";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Sneaker Feed
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse, buy, and trade the latest kicks.
        </p>
      </header>
      <div className="mb-8">
        <SneakerFilters />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {listings.map((listing) => (
          <SneakerCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
