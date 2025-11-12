import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { AnimatedWrapper } from '../shared/animated-wrapper';

export function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background opacity-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      
      <div className="container px-4 md:px-6 z-10">
        <AnimatedWrapper>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            Multiverse Portfolio
          </h1>
        </AnimatedWrapper>
        <AnimatedWrapper>
          <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
            A fusion of <span className="gradient-text-coral font-semibold">3D Design</span> and <span className="gradient-text-cyan font-semibold">Creative Programming</span>, exploring new dimensions of digital craftsmanship.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="#designs">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 btn-glow-coral transition-all transform hover:scale-105">
                Explore Designs
              </Button>
            </Link>
            <Link href="#code">
              <Button size="lg" variant="outline" className="bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground btn-glow-cyan transition-all transform hover:scale-105">
                See Code
              </Button>
            </Link>
          </div>
        </AnimatedWrapper>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
      </div>
    </section>
  );
}
