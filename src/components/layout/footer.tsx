import { Gem } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 py-8 mt-24">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <Gem className="h-6 w-6 text-primary" />
          <p className="text-lg font-bold font-headline">Multiverse Portfolio</p>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Multiverse Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
