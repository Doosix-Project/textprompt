'use client';

import { Heart } from 'lucide-react';
import PromptCard from '@/components/prompt-card';
import { useFavorites } from '@/hooks/use-favorites';
import { Skeleton } from '@/components/ui/skeleton';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();

  const renderContent = () => {
    if (!isLoaded) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      );
    }

    if (favorites.length === 0) {
      return (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-headline font-bold mb-2">
            No Favorites Yet
          </h2>
          <p className="text-muted-foreground">
            Click the heart on any prompt to save it here for later.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((prompt) => (
          <PromptCard key={prompt.id} initialPrompt={prompt} />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2 tracking-tight">
          Your Favorites
        </h1>
        <p className="text-lg text-muted-foreground">
          A collection of your most-loved writing prompts.
        </p>
      </div>
      {renderContent()}
    </div>
  );
}
