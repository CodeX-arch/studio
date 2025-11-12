import { Box } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ProjectCard } from '@/components/shared/project-card';
import { SectionWrapper } from '@/components/shared/section-wrapper';
import { AnimatedWrapper } from '../shared/animated-wrapper';

const projects = [
  {
    title: 'Project Hyperion',
    description: 'A series of abstract explorations into form and light, rendered with Octane.',
    imageUrl: PlaceHolderImages.find(img => img.id === '3d-1')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === '3d-1')?.imageHint ?? '',
    tags: ['3D', 'Abstract', 'Octane Render'],
  },
  {
    title: 'Cyber-Cityscape',
    description: 'Architectural visualization of a futuristic metropolis, blending organic and brutalist styles.',
    imageUrl: PlaceHolderImages.find(img => img.id === '3d-2')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === '3d-2')?.imageHint ?? '',
    tags: ['Architecture', 'Sci-Fi', 'Blender'],
  },
  {
    title: 'Android G-23',
    description: 'A high-poly character model designed for a next-generation video game cinematic.',
    imageUrl: PlaceHolderImages.find(img => img.id === '3d-3')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === '3d-3')?.imageHint ?? '',
    tags: ['Character Art', 'Hard Surface', 'ZBrush'],
  },
];

export function ThreeDShowcase() {
  return (
    <SectionWrapper id="designs" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedWrapper>
            <div className="max-w-xl mx-auto text-center mb-12">
            <Box className="mx-auto h-12 w-12 text-digital-coral mb-4" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl gradient-text-coral">
                3D Design Showcase
            </h2>
            <p className="mt-4 text-muted-foreground">
                Bringing ideas to life in three dimensions, from concept to final render.
            </p>
            </div>
        </AnimatedWrapper>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <AnimatedWrapper key={project.title}>
                <ProjectCard
                {...project}
                accentClassName="coral"
                />
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
