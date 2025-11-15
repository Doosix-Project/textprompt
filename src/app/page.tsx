import PromptGenerator from '@/components/prompt-generator';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-3 tracking-tight">
          Spark Your Imagination
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your personal muse for creative writing. Generate unique story ideas,
          characters, and scenarios with a little help from AI.
        </p>
      </div>
      <PromptGenerator />
    </div>
  );
}
