import { promptCategories } from '@/lib/prompts';
import PromptCard from '@/components/prompt-card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata = {
  title: 'Prompt Library - Text Generator',
};

export default function LibraryPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2 tracking-tight">
          Prompt Library
        </h1>
        <p className="text-lg text-muted-foreground">
          Browse our curated collection of writing prompts.
        </p>
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full max-w-4xl mx-auto"
        defaultValue="Fantasy"
      >
        {promptCategories.map((category) => (
          <AccordionItem key={category.name} value={category.name}>
            <AccordionTrigger className="text-2xl font-headline hover:no-underline">
              {category.name}
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {category.prompts.map((prompt) => (
                  <PromptCard key={prompt.id} initialPrompt={prompt} />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
