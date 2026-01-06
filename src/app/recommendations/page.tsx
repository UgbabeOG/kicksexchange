import RecommendationTool from "@/components/ai/recommendation-tool";

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
          For You
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover sneaker matches tailored to your style. Our AI analyzes your profile, saved searches, and inventory to find your next favorite pair.
        </p>
      </header>
      <RecommendationTool />
    </div>
  );
}
