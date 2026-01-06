import Link from "next/link";
import { Button } from "@/components/ui/button";

export function UserNav() {
  // In a real app, you'd check for an authenticated user here.
  const isLoggedIn = false;

  if (isLoggedIn) {
    // This would be a dropdown menu with user avatar
    return <div>User Menu</div>;
  }

  return (
    <Link href="/login">
      <Button variant="outline" className="text-primary border-primary hover:bg-primary/10 hover:text-primary">
        Login
      </Button>
    </Link>
  );
}
