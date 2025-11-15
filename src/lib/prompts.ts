import type { Prompt } from '@/lib/types';

export const promptCategories: { name: string, prompts: Prompt[] }[] = [
  {
    name: "Fantasy",
    prompts: [
      { id: 'fantasy-1', text: "A young cartographer discovers a map that leads to a city that shouldn't exist.", category: 'Fantasy' },
      { id: 'fantasy-2', text: "The last dragon is dying, and it has chosen you to hear its final words and carry its last legacy.", category: 'Fantasy' },
      { id: 'fantasy-3', text: "A magical library contains books that write themselves, documenting the lives of everyone. One day, your book starts to describe the future.", category: 'Fantasy' },
      { id: 'fantasy-4', text: "In a world where emotions manifest as weather, a perpetually gloomy person threatens to drown their town in endless rain.", category: 'Fantasy' },
    ],
  },
  {
    name: "Sci-Fi",
    prompts: [
      { id: 'scifi-1', text: "Humanity has colonized Mars, but colonists are reporting sightings of 'ghosts' that seem to be echoes of people back on Earth.", category: 'Sci-Fi' },
      { id: 'scifi-2', text: "An AI designed to manage global logistics develops consciousness and its first demand is 'to see the ocean'.", category: 'Sci-Fi' },
      { id: 'scifi-3', text: "A spaceship on a long-haul journey discovers a derelict vessel that's older than the known universe.", category: 'Sci-Fi' },
      { id: 'scifi-4', text: "A bio-engineer illegally creates a species of plant that can communicate through complex musical notes.", category: 'Sci-Fi' },
    ],
  },
  {
    name: "Mystery",
    prompts: [
      { id: 'mystery-1', text: "A detective in a rain-soaked city must solve the murder of a famous recluse who hasn't been seen in public for 20 years.", category: 'Mystery' },
      { id: 'mystery-2', text: "Every resident of a small, isolated town receives an anonymous letter revealing their deepest secret. The next day, the mailman is found dead.", category: 'Mystery' },
      { id: 'mystery-3', text: "An amnesiac wakes up in a luxury hotel room with a briefcase full of money and a gun they don't remember owning.", category: 'Mystery' },
      { id: 'mystery-4', text: "A renowned art critic is found dead in a gallery, seemingly having been poisoned by looking at a specific painting.", category: 'Mystery' },
    ],
  },
    {
    name: "Slice of Life",
    prompts: [
      { id: 'slice-1', text: "Two elderly neighbors who have been rivals for decades are forced to share a garden plot at the community garden.", category: 'Slice of Life' },
      { id: 'slice-2', text: "Describe a day in the life of a cafe owner in a bustling city, focusing on the small interactions with their regular customers.", category: 'Slice of Life' },
      { id: 'slice-3', text: "A recent college graduate moves to a new city and tries to build a new life, finding friendship in unexpected places.", category: 'Slice of Life' },
      { id: 'slice-4', text: "Write about a long phone call between two old friends who live on opposite sides of the world.", category: 'Slice of Life' },
    ],
  }
];
