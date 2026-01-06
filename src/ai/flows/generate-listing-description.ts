'use server';

/**
 * @fileOverview A flow for generating sneaker listing descriptions.
 *
 * - generateListingDescription - A function that generates a sneaker listing description.
 * - GenerateListingDescriptionInput - The input type for the generateListingDescription function.
 * - GenerateListingDescriptionOutput - The return type for the generateListingDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateListingDescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the sneakers, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  sneakerName: z.string().describe('The name of the sneaker.'),
  brand: z.string().describe('The brand of the sneaker.'),
  condition: z
    .string()
    .describe(
      'The condition of the sneaker (e.g., new, like new, used, etc.)'
    ),
  size: z.string().describe('The size of the sneaker.'),
  intent: z
    .enum(['sell', 'trade', 'swap'])
    .describe('The intent of the listing (sell, trade, or swap).'),
  additionalDetails: z
    .string()
    .optional()
    .describe('Any additional details about the sneaker.'),
});
export type GenerateListingDescriptionInput = z.infer<
  typeof GenerateListingDescriptionInputSchema
>;

const GenerateListingDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('The generated listing description for the sneaker.'),
});
export type GenerateListingDescriptionOutput = z.infer<
  typeof GenerateListingDescriptionOutputSchema
>;

export async function generateListingDescription(
  input: GenerateListingDescriptionInput
): Promise<GenerateListingDescriptionOutput> {
  return generateListingDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateListingDescriptionPrompt',
  input: {schema: GenerateListingDescriptionInputSchema},
  output: {schema: GenerateListingDescriptionOutputSchema},
  prompt: `You are an expert in writing compelling and engaging sneaker listing descriptions. Use the information provided to create a description that will attract potential buyers or traders.

Sneaker Name: {{sneakerName}}
Brand: {{brand}}
Condition: {{condition}}
Size: {{size}}
Intent: {{intent}}
Additional Details: {{additionalDetails}}
Photo: {{media url=photoDataUri}}

Write a detailed and appealing listing description for the sneaker. Focus on highlighting its key features, condition, and any unique aspects. Tailor the description to the specified intent (sell, trade, or swap) to maximize its effectiveness. The description should be concise and no more than 200 words. Use language that appeals to sneaker enthusiasts and collectors.
`,
});

const generateListingDescriptionFlow = ai.defineFlow(
  {
    name: 'generateListingDescriptionFlow',
    inputSchema: GenerateListingDescriptionInputSchema,
    outputSchema: GenerateListingDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
