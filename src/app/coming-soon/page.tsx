"use client";

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ComingSoonPage() {
  const searchParams = useSearchParams();
  const item = searchParams.get('item') || 'This section';

  return (
    <div className="container mx-auto flex h-[calc(100vh-10rem)] flex-col items-center justify-center text-center">
      <div className="p-8 border-2 border-dashed border-border rounded-lg">
        <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl">
          Coming Soon
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          {item.charAt(0).toUpperCase() + item.slice(1)} will be available on Kicks Exchange in the near future. Stay tuned!
        </p>
        <div className="mt-8">
          <Link href="/">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Back to Feed
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
