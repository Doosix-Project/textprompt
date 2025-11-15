'use server';
/**
 * @fileOverview Creative writing prompt generator.
 *
 * - generateCreativeWritingPrompt - A function that generates a creative writing prompt based on keywords.
 * - GenerateCreativeWritingPromptInput - The input type for the generateCreativeWritingPrompt function.
 * - GenerateCreativeWritingPromptOutput - The return type for the generateCreativeWritingPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCreativeWritingPromptInputSchema = z.object({
  keywords: z.string().describe('Keywords to inspire the prompt, separated by commas. Can be empty for a random prompt.'),
});
export type GenerateCreativeWritingPromptInput = z.infer<typeof GenerateCreativeWritingPromptInputSchema>;

const GenerateCreativeWritingPromptOutputSchema = z.object({
  prompt: z.string().describe('A creative writing prompt.'),
});
export type GenerateCreativeWritingPromptOutput = z.infer<typeof GenerateCreativeWritingPromptOutputSchema>;

export async function generateCreativeWritingPrompt(
  input: GenerateCreativeWritingPromptInput
): Promise<GenerateCreativeWritingPromptOutput> {
  return generateCreativeWritingPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCreativeWritingPromptPrompt',
  input: {schema: GenerateCreativeWritingPromptInputSchema},
  output: {schema: GenerateCreativeWritingPromptOutputSchema},
  prompt: `You are a creative writing prompt generator. Generate a creative writing prompt. If keywords are provided, base the prompt on them.

Keywords: {{{keywords}}}

Prompt:`,
});

const generateCreativeWritingPromptFlow = ai.defineFlow(
  {
    name: 'generateCreativeWritingPromptFlow',
    inputSchema: GenerateCreativeWritingPromptInputSchema,
    outputSchema: GenerateCreativeWritingPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
