"use server";

import { generateCreativeWritingPrompt } from "@/ai/flows/generate-creative-writing-prompt";
import { expandPromptWithDetails } from "@/ai/flows/expand-prompt-with-details";

export async function generatePrompt(keywords: string, theme: string) {
  try {
    const result = await generateCreativeWritingPrompt({ keywords, theme });
    return { success: true, prompt: result.prompt };
  } catch (error) {
    console.error("Generation failed", error);
    return { success: false, error: "Failed to generate prompt. Please try again." };
  }
}

export async function expandPrompt(shortPrompt: string) {
  try {
    const result = await expandPromptWithDetails({ shortPrompt });
    return { success: true, expandedPrompt: result.expandedPrompt };
  } catch (error)
  {
    console.error("Expansion failed", error);
    return { success: false, error: "Failed to expand the prompt. Please try again." };
  }
}
