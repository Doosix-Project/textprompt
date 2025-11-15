import { promptCategories } from '@/lib/prompts';
import PromptCard from '@/components/prompt-card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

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

      <Tabs defaultValue={promptCategories[0].name} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
          {promptCategories.map((category) => (
            <TabsTrigger key={category.name} value={category.name}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {promptCategories.map((category) => (
          <TabsContent key={category.name} value={category.name}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.prompts.map((prompt) => (
                <PromptCard key={prompt.id} initialPrompt={prompt} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
