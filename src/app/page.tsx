import { Hero } from '@/components/landing/hero';
import { ThreeDShowcase } from '@/components/landing/three-d-showcase';
import { ProgrammingShowcase } from '@/components/landing/programming-showcase';
import { DesignNotes } from '@/components/landing/design-notes';
import { AiSuggester } from '@/components/landing/ai-suggester';
import { ContactForm } from '@/components/landing/contact-form';

export default function Home() {
  return (
    <>
      <Hero />
      <ThreeDShowcase />
      <ProgrammingShowcase />
      <DesignNotes />
      <AiSuggester />
      <ContactForm />
    </>
  );
}
