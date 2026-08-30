import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLocation } from "wouter";
import { BrandWordmark } from "@/components/BrandWordmark";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="not-found-page">
      <header className="not-found-header">
        <button className="not-found-brand" onClick={() => setLocation("/")} aria-label="Go to mywebco. home"><BrandWordmark /></button>
        <a href="/">Back to home <ArrowUpRight size={15} /></a>
      </header>
      <main className="not-found-main">
        <span className="not-found-index">404 / Not found</span>
        <h1>This page took<br /><i>a wrong turn.</i></h1>
        <p>The link you followed is no longer here. Let’s get you back to the mywebco. homepage.</p>
        <button className="not-found-button" onClick={() => setLocation("/")}><ArrowLeft size={16} /> Return home</button>
      </main>
      <footer className="not-found-footer"><BrandWordmark className="not-found-footer-brand" /><span>Websites for local ambition.</span><span>© 2026 — All rights reserved</span></footer>
    </div>
  );
}
