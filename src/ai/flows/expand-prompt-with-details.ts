'use server';
/**
 * @fileOverview This file defines a Genkit flow that expands a short prompt with additional details and suggestions.
 *
 * - `expandPromptWithDetails`: A function that takes a short prompt and expands it into a more detailed one.
 * - `ExpandPromptInput`: The input type for the `expandPromptWithDetails` function.
 * - `ExpandPromptOutput`: The output type for the `expandPromptWithDetails` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExpandPromptInputSchema = z.object({
  shortPrompt: z
    .string()
    .describe('A short, concise writing prompt to be expanded.'),
});
export type ExpandPromptInput = z.infer<typeof ExpandPromptInputSchema>;

const ExpandPromptOutputSchema = z.object({
  expandedPrompt: z
    .string()
    .describe('A more detailed and elaborate writing prompt.'),
});
export type ExpandPromptOutput = z.infer<typeof ExpandPromptOutputSchema>;

export async function expandPromptWithDetails(
  input: ExpandPromptInput
): Promise<ExpandPromptOutput> {
  return expandPromptFlow(input);
}

const expandPromptPrompt = ai.definePrompt({
  name: 'expandPromptPrompt',
  input: {schema: ExpandPromptInputSchema},
  output: {schema: ExpandPromptOutputSchema},
  prompt: `You are a creative writing assistant. Your task is to take a short prompt and expand it with details and suggestions to help the writer get started.

Short Prompt: {{{shortPrompt}}}

Expanded Prompt:`,
});

const expandPromptFlow = ai.defineFlow(
  {
    name: 'expandPromptFlow',
    inputSchema: ExpandPromptInputSchema,
    outputSchema: ExpandPromptOutputSchema,
  },
  async input => {
    const {output} = await expandPromptPrompt(input);
    return output!;
  }
);
