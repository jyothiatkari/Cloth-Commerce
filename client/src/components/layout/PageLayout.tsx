import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartSheet } from "../cart/CartSheet";

export function PageLayout({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartSheet />
      <main className={`flex-grow ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
