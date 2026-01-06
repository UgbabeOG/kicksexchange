"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function MainNav({ className, ...props }: HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  const routes = [
    { href: "/", label: "Feed" },
    { href: "/create-listing", label: "Create Listing" },
    { href: "/recommendations", label: "For You" },
    { href: "/messages", label: "Messages" },
    { href: "/profile/SoleCollector", label: "Profile" },
  ];

  const futureRoutes = [
    { href: "/coming-soon?item=antiques", label: "Antiques" },
    { href: "/coming-soon?item=thrift", label: "Thrift" },
  ];

  return (
    <nav
      className={cn("hidden items-center space-x-4 md:flex lg:space-x-6", className)}
      {...props}
    >
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            pathname === route.href ? "text-primary" : "text-muted-foreground"
          )}
        >
          {route.label}
        </Link>
      ))}
      <span className="text-sm font-medium text-muted-foreground/50">|</span>
      {futureRoutes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className="text-sm font-medium text-muted-foreground/60 transition-colors hover:text-primary"
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}
