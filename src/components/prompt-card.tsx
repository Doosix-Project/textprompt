'use client';

import { useState, useTransition } from 'react';
import { Heart, Copy, Wand2, Check, Loader2 } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useFavorites } from '@/hooks/use-favorites';
import { expandPrompt } from '@/app/actions';
import type { Prompt } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type PromptCardProps = {
  initialPrompt: Prompt;
};

export default function PromptCard({ initialPrompt }: PromptCardProps) {
  const { toast } = useToast();
  const { favorites, addFavorite, removeFavorite, isLoaded } = useFavorites();
  const [isCopying, setIsCopying] = useState(false);
  const [prompt, setPrompt] = useState(initialPrompt);
  const [isExpanding, startExpansion] = useTransition();

  const isFavorited = favorites.some((p) => p.id === prompt.id);

  const handleFavoriteToggle = () => {
    if (isFavorited) {
      removeFavorite(prompt.id);
      toast({ description: 'Removed from favorites.' });
    } else {
      addFavorite(prompt);
      toast({ description: 'Added to favorites!' });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.text);
    setIsCopying(true);
    toast({ description: 'Prompt copied to clipboard!' });
    setTimeout(() => setIsCopying(false), 2000);
  };

  const handleExpand = () => {
    startExpansion(async () => {
      const result = await expandPrompt(prompt.text);
      if (result.success && result.expandedPrompt) {
        setPrompt({ ...prompt, text: result.expandedPrompt });
        toast({
          title: 'Prompt Expanded!',
          description: 'The prompt has been enhanced with more details.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  return (
    <Card className="flex h-full flex-col shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="flex-1 p-6">
        {prompt.category && <Badge variant="secondary" className="mb-4">{prompt.category}</Badge>}
        <p className="text-foreground/90 whitespace-pre-wrap">{prompt.text}</p>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50 flex justify-end gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFavoriteToggle}
          disabled={!isLoaded}
          aria-label="Favorite"
        >
          <Heart
            className={cn(
              'h-5 w-5 transition-all',
              isFavorited ? 'text-red-500 fill-current' : 'text-muted-foreground'
            )}
          />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleExpand}
          disabled={isExpanding}
          aria-label="Expand prompt"
        >
          {isExpanding ? (
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          ) : (
            <Wand2 className="h-5 w-5 text-muted-foreground" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          disabled={isCopying}
          aria-label="Copy prompt"
        >
          {isCopying ? (
            <Check className="h-5 w-5 text-green-500" />
          ) : (
            <Copy className="h-5 w-5 text-muted-foreground" />
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
