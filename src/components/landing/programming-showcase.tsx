import { Code2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ProjectCard } from '@/components/shared/project-card';
import { SectionWrapper } from '@/components/shared/section-wrapper';
import { AnimatedWrapper } from '../shared/animated-wrapper';

const projects = [
  {
    title: 'Nebula Data Visualizer',
    description: 'A React-based platform for visualizing complex datasets using interactive D3.js charts and graphs.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'prog-2')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'prog-2')?.imageHint ?? '',
    tags: ['React', 'D3.js', 'TypeScript'],
    codeSnippet: `import { scaleLinear } from 'd3-scale';
const xScale = scaleLinear()
  .domain([0, 100])
  .range([10, 490]);
    `,
  },
  {
    title: 'AI-Powered Chatbot API',
    description: 'A Node.js backend service using Genkit AI to provide intelligent, context-aware conversational experiences.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'prog-1')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'prog-1')?.imageHint ?? '',
    tags: ['Node.js', 'Genkit', 'API'],
    codeSnippet: `const llm = googleAI('models/gemini-pro');
const response = await generate({
  model: llm,
  prompt: 'Tell me a story about a robot.',
});`,
  },
  {
    title: 'Real-time Multiplayer Game Engine',
    description: 'A lightweight game server built with WebSockets and an entity-component system for browser-based games.',
    imageUrl: PlaceHolderImages.find(img => img.id === 'prog-3')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find(img => img.id === 'prog-3')?.imageHint ?? '',
    tags: ['WebSockets', 'ECS', 'Gaming'],
    codeSnippet: `wss.on('connection', ws => {
  ws.on('message', message => {
    // Broadcast to all clients
  });
});`,
  },
];

export function ProgrammingShowcase() {
  return (
    <SectionWrapper id="code" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedWrapper>
            <div className="max-w-xl mx-auto text-center mb-12">
            <Code2 className="mx-auto h-12 w-12 text-cyan-electric mb-4" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl gradient-text-cyan">
                Programming Projects
            </h2>
            <p className="mt-4 text-muted-foreground">
                Crafting robust and elegant solutions with code.
            </p>
            </div>
        </AnimatedWrapper>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <AnimatedWrapper key={project.title}>
                <ProjectCard
                {...project}
                accentClassName="cyan"
                />
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
