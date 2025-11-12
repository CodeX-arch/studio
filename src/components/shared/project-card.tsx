import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  tags: string[];
  codeSnippet?: string;
  accentClassName: 'coral' | 'cyan';
};

export function ProjectCard({
  title,
  description,
  imageUrl,
  imageHint,
  tags,
  codeSnippet,
  accentClassName,
}: ProjectCardProps) {
  const cardGlowClass = accentClassName === 'coral' ? 'card-glow-coral' : 'card-glow-cyan';
  const borderHoverClass = accentClassName === 'coral' ? 'hover:border-primary/50' : 'hover:border-accent/50';

  return (
    <Card className={cn("flex flex-col h-full bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300", cardGlowClass, borderHoverClass)}>
      <CardHeader>
        {imageUrl && (
          <div className="overflow-hidden rounded-lg mb-4 aspect-video">
            <Image
              src={imageUrl}
              alt={description}
              width={600}
              height={400}
              className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-300"
              data-ai-hint={imageHint}
            />
          </div>
        )}
        <CardTitle className="text-2xl font-headline">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {codeSnippet && (
            <div className="bg-background/50 rounded-md p-4 text-sm overflow-x-auto">
                <pre>
                    <code>{codeSnippet}</code>
                </pre>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant={accentClassName === 'coral' ? 'default' : 'secondary'} className={cn(
                accentClassName === 'cyan' && 'bg-accent/20 text-accent border-accent/30'
            )}>
              {tag}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
