"use client";

import { useState } from "react";
import { Wand2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { suggestContent, type ContentSuggestionOutput } from "@/ai/flows/content-suggestions-based-on-browsing-behavior";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedWrapper } from "../shared/animated-wrapper";

export function AiSuggester() {
  const [suggestions, setSuggestions] = useState<ContentSuggestionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const browsingHistory = "User spent time looking at abstract 3D renders and then checked out a project involving data visualization with React.";
      const interests = "3D art, data science, creative coding";
      
      const result = await suggestContent({ browsingHistory, interests });
      setSuggestions(result);
    } catch (e) {
      setError("Failed to get suggestions. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SectionWrapper id="ai-suggester" className="py-20 md:py-32">
      <div className="text-center max-w-3xl mx-auto">
        <AnimatedWrapper>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl gradient-text-cyan">
            Intelligent Content Suggestions
          </h2>
        </AnimatedWrapper>
        <AnimatedWrapper>
          <p className="mt-4 text-lg text-muted-foreground">
            Let our AI assistant suggest projects and notes you might find interesting based on your journey.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper>
          <Button onClick={handleSuggest} disabled={isLoading} size="lg" className="mt-8 bg-cyan-electric text-background hover:bg-cyan-electric/90 btn-glow-cyan transition-all transform hover:scale-105">
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-5 w-5" />
            )}
            Suggest Content
          </Button>
        </AnimatedWrapper>
      </div>

      <div className="mt-12 max-w-4xl mx-auto">
        {error && <p className="text-center text-destructive">{error}</p>}
        {suggestions && (
          <AnimatedWrapper>
            <Card className="bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                        <Sparkles className="text-accent" />
                        Here are your personalized suggestions
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-headline text-xl mb-4 text-accent">Suggested Projects</h3>
                            <p className="text-muted-foreground">{suggestions.suggestedProjects}</p>
                        </div>
                        <div>
                            <h3 className="font-headline text-xl mb-4 text-primary">Suggested Design Notes</h3>
                            <p className="text-muted-foreground">{suggestions.suggestedDesignNotes}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </AnimatedWrapper>
        )}
      </div>
    </SectionWrapper>
  );
}
