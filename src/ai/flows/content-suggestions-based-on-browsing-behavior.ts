'use server';
/**
 * @fileOverview An AI agent that suggests relevant design notes and projects based on user browsing behavior.
 *
 * - suggestContent - A function that suggests content based on browsing behavior.
 * - ContentSuggestionInput - The input type for the suggestContent function.
 * - ContentSuggestionOutput - The return type for the suggestContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSuggestionInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A string containing the user browsing history, including visited pages and search queries.'
    ),
  interests: z
    .string()
    .optional()
    .describe('A string containing the user interests. Optional'),
});
export type ContentSuggestionInput = z.infer<typeof ContentSuggestionInputSchema>;

const ContentSuggestionOutputSchema = z.object({
  suggestedDesignNotes: z
    .string()
    .describe('Suggested design notes based on browsing behavior.'),
  suggestedProjects: z
    .string()
    .describe('Suggested projects based on browsing behavior.'),
});
export type ContentSuggestionOutput = z.infer<typeof ContentSuggestionOutputSchema>;

export async function suggestContent(input: ContentSuggestionInput): Promise<ContentSuggestionOutput> {
  return suggestContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentSuggestionPrompt',
  input: {schema: ContentSuggestionInputSchema},
  output: {schema: ContentSuggestionOutputSchema},
  prompt: `You are an AI assistant designed to suggest relevant content (design notes and projects) to users based on their browsing behavior and declared interests.

  Analyze the user's browsing history and interests to understand their preferences and needs. Then, suggest design notes and projects that align with their interests.

  User Browsing History: {{{browsingHistory}}}
  User Interests: {{{interests}}}

  Provide the suggestions in a clear and concise manner.
  `,
});

const suggestContentFlow = ai.defineFlow(
  {
    name: 'suggestContentFlow',
    inputSchema: ContentSuggestionInputSchema,
    outputSchema: ContentSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
