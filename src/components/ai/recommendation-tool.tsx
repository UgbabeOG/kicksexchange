"use client";

import { useState } from "react";
import { suggestSneakerMatches } from "@/ai/flows/suggest-sneaker-matches";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, AlertTriangle } from "lucide-react";
import { listings, users } from "@/lib/data";

export default function RecommendationTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const mockUserProfile = `
        - Preferred Brands: Apex, Legacy
        - Style: High-tops, Retro
        - Size: 10.5
        - Past Purchases: Retro High OG 'Ignite'
      `;
      const mockSavedSearches = `
        - "Legacy high tops size 10.5"
        - "Blue Apex runners"
      `;
      const mockCurrentInventory = JSON.stringify(listings, null, 2);

      const result = await suggestSneakerMatches({
        userProfile: mockUserProfile,
        savedSearches: mockSavedSearches,
        currentInventory: mockCurrentInventory,
      });

      if (result.suggestedMatches) {
        setRecommendations(result.suggestedMatches);
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Recommendation Failed",
        description: "Could not fetch recommendations. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline">Your Personal Sneaker Scout</CardTitle>
        <CardDescription>Click the button to get AI-powered recommendations.</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button
          onClick={handleGetRecommendations}
          disabled={isLoading}
          className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
             <>
              <Sparkles className="mr-2 h-5 w-5" />
              Find My Matches
            </>
          )}
        </Button>

        {recommendations && (
           <Card className="mt-6 text-left bg-muted/50">
             <CardHeader>
               <CardTitle className="font-headline text-primary flex items-center">
                 <Sparkles className="mr-2 h-5 w-5" />
                 Here's what we found for you
                </CardTitle>
             </CardHeader>
             <CardContent>
               <p className="whitespace-pre-wrap">{recommendations}</p>
             </CardContent>
           </Card>
        )}

        {!isLoading && !recommendations && (
             <div className="mt-6 text-muted-foreground p-8 border border-dashed rounded-lg">
                <p>Your recommended kicks will appear here.</p>
             </div>
        )}
      </CardContent>
    </Card>
  );
}
