'use server';

/**
 * @fileOverview Suggests sneaker matches based on user profile, saved searches, and current inventory.
 *
 * - suggestSneakerMatches - A function that suggests sneaker matches.
 * - SuggestSneakerMatchesInput - The input type for the suggestSneakerMatches function.
 * - SuggestSneakerMatchesOutput - The return type for the suggestSneakerMatches function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSneakerMatchesInputSchema = z.object({
  userProfile: z.string().describe('The user profile data, including preferences and past activity.'),
  savedSearches: z.string().describe('The user saved searches.'),
  currentInventory: z.string().describe('The current sneaker inventory available.'),
});

export type SuggestSneakerMatchesInput = z.infer<typeof SuggestSneakerMatchesInputSchema>;

const SuggestSneakerMatchesOutputSchema = z.object({
  suggestedMatches: z.string().describe('The suggested sneaker matches based on the user profile, saved searches and inventory.'),
});

export type SuggestSneakerMatchesOutput = z.infer<typeof SuggestSneakerMatchesOutputSchema>;

export async function suggestSneakerMatches(input: SuggestSneakerMatchesInput): Promise<SuggestSneakerMatchesOutput> {
  return suggestSneakerMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSneakerMatchesPrompt',
  input: {schema: SuggestSneakerMatchesInputSchema},
  output: {schema: SuggestSneakerMatchesOutputSchema},
  prompt: `You are a sneaker expert. Based on the user profile, their saved searches, and the current inventory, suggest sneaker matches that the user might be interested in.

User Profile: {{{userProfile}}}
Saved Searches: {{{savedSearches}}}
Current Inventory: {{{currentInventory}}}

Suggest sneaker matches:`,
});

const suggestSneakerMatchesFlow = ai.defineFlow(
  {
    name: 'suggestSneakerMatchesFlow',
    inputSchema: SuggestSneakerMatchesInputSchema,
    outputSchema: SuggestSneakerMatchesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
