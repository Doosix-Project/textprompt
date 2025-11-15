'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Wand2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generatePrompt } from '@/app/actions';
import { LoadingQuill } from '@/components/icons';
import PromptCard from '@/components/prompt-card';
import type { Prompt } from '@/lib/types';

const themes = ['Fantasy', 'Sci-Fi', 'Mystery', 'Horror', 'Romance', 'Adventure', 'Comedy', 'Drama', 'Slice of Life'];

const formSchema = z.object({
  keywords: z.string(),
  theme: z.string(),
});

export default function PromptGenerator() {
  const { toast } = useToast();
  const [isLoading, startTransition] = useTransition();
  const [generatedPrompt, setGeneratedPrompt] = useState<Prompt | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: '',
      theme: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setGeneratedPrompt(null);
    startTransition(async () => {
      const result = await generatePrompt(values.keywords, values.theme);
      if (result.success && result.prompt) {
        setGeneratedPrompt({
            id: crypto.randomUUID(),
            text: result.prompt,
            category: values.theme || undefined,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  }
  
  async function onFeelingLucky() {
    form.reset({ keywords: '', theme: '' });
    setGeneratedPrompt(null);
    startTransition(async () => {
        const randomTheme = themes[Math.floor(Math.random() * themes.length)];
        const result = await generatePrompt('', randomTheme);
        if (result.success && result.prompt) {
            setGeneratedPrompt({
                id: crypto.randomUUID(),
                text: result.prompt,
                category: randomTheme,
            });
        } else {
            toast({
              variant: 'destructive',
              title: 'Error',
              description: result.error,
            });
        }
    });
  }


  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., haunted library, ancient curse"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="theme"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Theme / Genre</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a theme" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {themes.map((theme) => (
                            <SelectItem key={theme} value={theme}>
                              {theme}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                 <Button type="submit" className="w-full sm:w-auto" disabled={isLoading}>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Prompt
                </Button>
                <Button variant="secondary" className="w-full sm:w-auto" onClick={onFeelingLucky} disabled={isLoading}>
                    Feeling Lucky?
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="mt-8">
        {isLoading && <LoadingQuill />}
        {generatedPrompt && (
            <div className="animate-in fade-in-50 duration-500">
                <PromptCard initialPrompt={generatedPrompt} />
            </div>
        )}
      </div>
    </div>
  );
}
