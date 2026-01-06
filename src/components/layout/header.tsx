import { Logo } from "@/components/icons/logo";
import { MainNav } from "@/components/layout/main-nav";
import { UserNav } from "@/components/user-nav";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Link href="/" aria-label="Kicks Exchange Home">
          <Logo className="h-6 w-auto text-primary" />
        </Link>
        <MainNav className="mx-6" />
        <div className="ml-auto flex items-center space-x-4">
          <UserNav />
        </div>
      </div>
    </header>
  );
}
