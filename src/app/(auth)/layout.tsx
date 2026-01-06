import Link from "next/link";
import { Logo } from "@/components/icons/logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="absolute top-8">
        <Link href="/" aria-label="Kicks Exchange Home">
          <Logo className="h-8 w-auto text-primary" />
        </Link>
      </div>
      {children}
    </div>
  );
}
