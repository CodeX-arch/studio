import { NotebookText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionWrapper } from '@/components/shared/section-wrapper';
import { AnimatedWrapper } from '../shared/animated-wrapper';

const notes = [
  {
    title: 'The Art of Micro-interactions',
    content: 'Exploring how small, delightful animations can significantly improve user experience and provide meaningful feedback.',
  },
  {
    title: 'Generative Art with p5.js',
    content: 'A deep dive into creating complex visual patterns and systems from simple rules using JavaScript and the p5.js library.',
  },
  {
    title: 'Optimizing WebGL Performance',
    content: 'Techniques for managing memory, reducing draw calls, and writing efficient shaders for smooth 60 FPS experiences.',
  },
  {
    title: 'The Power of a Good Font',
    content: 'An analysis of how typography choices impact readability, mood, and brand perception in digital design.',
  },
  {
    title: 'Dark Mode UI/UX Principles',
    content: 'Best practices for designing visually appealing and ergonomic dark interfaces that reduce eye strain.',
  },
  {
    title: 'From Figma to Code',
    content: 'A workflow for translating high-fidelity design mockups into pixel-perfect, responsive web components.',
  },
];

export function DesignNotes() {
  return (
    <SectionWrapper id="notes" className="py-20 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedWrapper>
            <div className="max-w-xl mx-auto text-center mb-12">
            <NotebookText className="mx-auto h-12 w-12 text-primary mb-4" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Design & Tech Notes
            </h2>
            <p className="mt-4 text-muted-foreground">
                A collection of my experiments, insights, and technical explorations in the world of design and code.
            </p>
            </div>
        </AnimatedWrapper>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {notes.map((note, index) => (
            <AnimatedWrapper key={index}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 card-glow-coral transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl font-headline">{note.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{note.content}</p>
                </CardContent>
              </Card>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
