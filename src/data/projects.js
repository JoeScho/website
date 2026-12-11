// Side projects, in the order shown. get-ip-range leads because it has real outside users.
// Taglines are drawn from each project's README; health details are kept general on
// purpose.

export const projects = [
  {
    id: 'get-ip-range',
    name: 'get-ip-range',
    tagline:
      'An npm package that turns CIDR notation, a range, or two IP addresses into the list of addresses between them.',
    tech: ['TypeScript', 'Node.js', 'npm', 'Open source'],
    links: [
      { label: 'GitHub', href: 'https://github.com/JoeScho/get-ip-range' },
      { label: 'npm', href: 'https://www.npmjs.com/package/get-ip-range' },
    ],
    playground: true,
  },
  {
    id: 'schoceries',
    name: 'Schoceries',
    tagline: 'A recipe box and shared shopping list.',
    tech: ['React', 'Vite', 'Firebase', 'Cloud Functions', 'PWA'],
    links: [
      { label: 'Open the demo', href: 'https://schoceries-fa7e8.web.app/?demo' },
      { label: 'GitHub', href: 'https://github.com/JoeScho/Schoceries' },
    ],
    screenshots: [
      {
        src: '/projects/schoceries/recipes.png',
        alt: "The recipe box: a grid of recipes with search, labels and which ones are in this week's shop",
      },
      {
        src: '/projects/schoceries/cooking.png',
        alt: 'Cooking a recipe: each step shows the ingredients it uses, and times become tappable timers',
      },
      {
        src: '/projects/schoceries/shop.png',
        alt: 'The shopping list, merged from every recipe and sorted by supermarket aisle',
      },
      {
        src: '/projects/schoceries/week.png',
        alt: 'The week plan: meals dragged onto days and ticked off once cooked',
      },
    ],
    demo: { url: 'https://schoceries-fa7e8.web.app/?demo' },
  },
  {
    id: 'food-diary',
    name: 'Food diary',
    tagline: 'A food and symptom diary that looks for links between what you eat and how you feel.',
    tech: ['React', 'Vite', 'Firebase', 'Statistics', 'PWA'],
    links: [{ label: 'Open the demo', href: 'https://food-diary-770cf.web.app/?demo' }],
    screenshots: [
      {
        src: '/projects/food-diary/day.png',
        alt: 'A day in the diary: five foods logged with times, each tagged with food groups such as Dairy and Caffeine',
      },
      {
        src: '/projects/food-diary/patterns.png',
        alt: 'The patterns screen, showing food groups linked with worse days, each with a strength label and before and after averages',
      },
      {
        src: '/projects/food-diary/add.png',
        alt: 'Adding food: type it, pick a recipe or paste a link, with recent meals as one-tap chips',
      },
      {
        src: '/projects/food-diary/history.png',
        alt: 'History: a list of days with what was eaten and a score for each',
      },
    ],
    demo: { url: 'https://food-diary-770cf.web.app/?demo' },
  },
  {
    id: 'boydget',
    name: 'Boydget',
    tagline: 'A shared budget that answers one question each payday: what money needs moving where?',
    tech: ['React', 'Vite', 'TypeScript', 'Firebase'],
    links: [{ label: 'Open the demo', href: 'https://watsonator-budget.web.app/?demo' }],
    screenshots: [
      {
        src: '/projects/boydget/dashboard.png',
        alt: 'Home: who still has money to move this month, what is due next, and what each person and the joint account have left',
      },
      {
        src: '/projects/boydget/payday.png',
        alt: 'Payday checklist: each transfer to make, ticked off as it is done, including paying the other person back for a shared loan',
      },
      {
        src: '/projects/boydget/calendar.png',
        alt: 'Calendar: every payment and transfer for the month, colour-coded by account',
      },
      {
        src: '/projects/boydget/what-if.png',
        alt: 'What if: try a scenario, such as a four-day week, and see how much each person would have left',
      },
    ],
    demo: { url: 'https://watsonator-budget.web.app/?demo' },
  },
  {
    id: 'watsonator',
    name: 'Watsonator',
    tagline: 'A 3D browser game about a black labrador looking for his family.',
    tech: ['Three.js', 'JavaScript', 'Web Audio', 'Supabase', 'Vercel'],
    links: [
      { label: 'Play it', href: 'https://watsonator.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/JoeScho/watsonator' },
    ],
    screenshots: [
      { src: '/projects/watsonator/start.jpg', alt: 'The start screen: Watson, Mumma and Dadda, and the two modes' },
      {
        src: '/projects/watsonator/town.jpg',
        alt: 'Running through town towards the seafront, with the map in the corner',
      },
      { src: '/projects/watsonator/harbour.jpg', alt: 'Swimming past the boats moored along the harbour' },
      { src: '/projects/watsonator/wardrobe.jpg', alt: 'The wardrobe: ten outfits, each unlocked by an achievement' },
    ],
    demo: { url: 'https://watsonator.vercel.app/' },
    wide: true,
  },
];
