import CreateListingForm from "@/components/sneakers/create-listing-form";

export default function CreateListingPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Create a New Listing
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Fill out the details below to list your sneakers.
        </p>
      </header>
      <CreateListingForm />
    </div>
  );
}
