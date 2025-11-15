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
  },
  {
    name: "Horror",
    prompts: [
      { id: 'horror-1', text: "You find an old music box that plays a beautiful tune, but every time it finishes, something in your house moves on its own.", category: 'Horror' },
      { id: 'horror-2', text: "A child's imaginary friend starts giving them instructions to do terrible things.", category: 'Horror' },
      { id: 'horror-3', text: "While exploring an abandoned hospital, you find a patient's diary. The last entry reads: 'The sickness isn't in my body. It's in the walls.'", category: 'Horror' },
      { id: 'horror-4', text: "Your reflection starts smiling back at you, even when you're not smiling.", category: 'Horror' },
    ],
  },
  {
    name: "Romance",
    prompts: [
      { id: 'romance-1', text: "Two people who can only communicate through letters left in a library book fall in love, but they've never met.", category: 'Romance' },
      { id: 'romance-2', text: "A time traveler keeps meeting the same person in different eras, falling in love with them each time.", category: 'Romance' },
      { id: 'romance-3', text: "A baker and a florist who work across the street from each other secretly admire one another, communicating through their creations.", category: 'Romance' },
      { id: 'romance-4', text: "After a magical mishap, two sworn enemies are forced to share each other's thoughts for 24 hours.", category: 'Romance' },
    ],
  },
  {
    name: "Thriller",
    prompts: [
      { id: 'thriller-1', text: "You receive a phone call from your own number. A voice that sounds exactly like yours says, 'Don't go to work tomorrow.'", category: 'Thriller' },
      { id: 'thriller-2', text: "A journalist discovers a massive government conspiracy but is publicly discredited and must clear their name while on the run.", category: 'Thriller' },
      { id: 'thriller-3', text: "During a routine flight, a passenger realizes the pilot is not who he says he is.", category: 'Thriller' },
      { id: 'thriller-4', text: "A group of friends on a remote cabin getaway find a hidden room with a live feed of them from a hidden camera.", category: 'Thriller' },
    ],
  },
  {
    name: "Comedy",
    prompts: [
      { id: 'comedy-1', text: "A wizard's apprentice accidentally turns their master into a talking squirrel right before a major magical inspection.", category: 'Comedy' },
      { id: 'comedy-2', text: "The world's most feared supervillain has to take a day off to attend their child's parent-teacher conference.", category: 'Comedy' },
      { id: 'comedy-3', text: "A ghost is trying to haunt their old house but the new tenants are professional comedians who think the haunting is an elaborate prank.", category: 'Comedy' },
      { id: 'comedy-4', text: "Due to a clerical error, a powerful demon is summoned to work in a customer service call center.", category: 'Comedy' },
    ],
  },
  {
    name: "Web Development",
    prompts: [
        { id: 'webdev-1', text: "Build a portfolio website for a freelance photographer, with a gallery and contact form.", category: 'Web Development' },
        { id: 'webdev-2', text: "Create a single-page application for a recipe blog, including search and filtering functionality.", category: 'Web Development' },
        { id: 'webdev-3', text: "Develop an e-commerce site for a small business selling handmade soaps, with a shopping cart and checkout process.", category: 'Web Development' },
        { id: 'webdev-4', text: "Design and code a weather app that uses a public API to display the current weather and a 5-day forecast.", category: 'Web Development' },
        { id: 'webdev-5', text: "Build a real-time chat application using WebSockets.", category: 'Web Development' },
        { id: 'webdev-6', text: "Create a to-do list app with features for adding, editing, and deleting tasks.", category: 'Web Development' },
        { id: 'webdev-7', text: "Develop a markdown previewer that converts markdown text into HTML in real-time.", category: 'Web Development' },
        { id: 'webdev-8', text: "Code a simple Pomodoro timer to help with productivity.", category: 'Web Development' },
    ],
  }
];
