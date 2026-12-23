export type Pillar = {
  id: string;
  title: string;
  statement: string;
  paragraphs: string[];
  quote: { text: string; by: string; role: string };
  image: string;
  alt: string;
  link: { label: string; href: string };
};

export type PracticeStat = { label: string; value: string };

export type PracticeImage = { image: string; alt: string; caption: string };

export const practice = {
  intro: [
    "We are a practice of 120+ architects, urbanists, researchers, interior designers and makers, working from two studios in Bengaluru and Hyderabad.",
    "Morrow is an old word for tomorrow. We took the name in 1994 because we wanted to make buildings for the people who will live with them long after we are gone: the way a good street works, useful, generous and a little in love with ordinary life. Thirty-two years on, that is still the test we apply to every project.",
    "We work with — not for — the people who will use what we make. That means listening first, measuring the site before we draw, and designing with culture, climate and craft as our three working materials.",
  ],
  pillars: [
    {
      id: "climate",
      title: "Climate",
      statement: "Comfort that does not depend on machines.",
      paragraphs: [
        "An Indian building that needs air-conditioning for ten months of the year has already failed its first responsibility. We begin with shade, air, water and trees, and only then decide which machines, if any, are still needed.",
        "Every project carries a written carbon budget from the first meeting, and we report its operational and embodied carbon after a year of use.",
      ],
      quote: {
        text: "The best air-conditioning is a well-shaded window.",
        by: "Lakshmi Iyer",
        role: "Principal, Sustainability",
      },
      image: "monsoon.webp",
      alt: "A person with an umbrella crossing a rain-soaked street at dusk, car lights blurred behind",
      link: { label: "Read our 'Go Natural' guide", href: "/news/go-natural-guide" },
    },
    {
      id: "culture",
      title: "Culture",
      statement: "Buildings that belong where they stand.",
      paragraphs: [
        "We design with the grain of a place — its streets, its crafts, its rituals of sitting, eating and waiting. That means courtyards and verandahs before glass lobbies, and local makers before imported finishes.",
        "Our residency programmes and craft studio keep stone carvers, weavers, carpenters and potters inside the design conversation from the first sketch.",
      ],
      quote: {
        text: "The easiest way to honour a place is to let the people who already know it build it with you.",
        by: "Shruti Deshpande",
        role: "Head of Craft & Fabrication",
      },
      image: "weaver.webp",
      alt: "A weaver seated at a wooden handloom, working a blue-and-white patterned textile",
      link: { label: "Explore the Channapatna Craft Residency", href: "/work/channapatna-craft-residency" },
    },
    {
      id: "technology",
      title: "Technology",
      statement: "Tools that serve the slow and the careful.",
      paragraphs: [
        "We use every tool that makes a building safer, cooler or more efficient — simulation, sensors, prefabrication, digital documentation — but always to test an idea that is already human-sized.",
        "The Ground Floor, our in-house research cell founded in 2016, measures what buildings actually do after handover and feeds the findings back into the details.",
      ],
      quote: {
        text: "Technology is most useful when it helps us prove something a mason already suspected.",
        by: "Devraj Naik",
        role: "Principal, Research",
      },
      image: "solar.webp",
      alt: "Rows of solar panels mounted across the rooftop of a modern building",
      link: { label: "Visit The Ground Floor's research", href: "/news/the-ground-floor-brief-cool-schools" },
    },
  ] as Pillar[],
  approach: {
    paragraphs: [
      "Our approach is simple to describe and slow to do. We listen to the people who will use the building and the people who will keep it running. We measure the site before we draw. We draw by hand first so that everyone in the room can change the idea. Then we build with local stone, local hands and as little machinery as comfort allows.",
      "We are a partnership in the literal sense: every project team includes a principal, a site engineer and at least one person from the community or institution we are building for.",
    ],
    always: [
      "Open to the people in the room",
      "Curious about the site before we draw",
      "Pragmatic about budgets and buildability",
      "Empathetic to the person with the least power",
      "Generous with verandahs, steps and shade",
      "Local in material and in making",
      "Patient in the first month",
      "Honest about carbon",
      "Optimistic about what easy can mean",
    ],
    never: [
      "In a hurry to be photographed",
      "Complacent about the climate",
      "Dogmatic about a style",
      "Egotistical about authorship",
      "Conformist about the big glass box",
      "Defensive about mistakes",
      "Biased towards the car",
      "Rigid about a drawing",
      "Pessimistic about the city",
    ],
  },
  stats: [
    { label: "Founded", value: "1994" },
    { label: "Studios", value: "2" },
    { label: "People", value: "120+" },
    { label: "Built works", value: "60+" },
    { label: "Awards", value: "38" },
    { label: "Craft partners", value: "45" },
  ] as PracticeStat[],
  slider: [
    { image: "hero-campus.webp", alt: "Concrete steps climbing between planted beds to the entrance of a modern building", caption: "Bengaluru studio, reviewing drawings for a campus in Mysuru" },
    { image: "stone-carver.webp", alt: "A stone carver at work outdoors, shaping a block with hand tools", caption: "Working with stone carvers in Khajuraho on a new pavilion for a craft school" },
    { image: "reading-room.webp", alt: "A timber-panelled reading room with carved wooden tables, chairs and tall leaded windows", caption: "Morning in the reading room of a public library we restored in Bengaluru" },
    { image: "workers.webp", alt: "A worker in a hard hat and hi-vis vest inspecting steel reinforcement mesh at a building site", caption: "Site visit, second floor slab, in the week before the monsoon" },
    { image: "courtyard.webp", alt: "A sunlit stone temple courtyard ringed by carved colonnades, with a visitor in pink", caption: "A courtyard study for the Jayanagar homes, drawn on site" },
  ] as PracticeImage[],
  researchNote: {
    name: "The Ground Floor",
    founded: 2016,
    line: "Our in-house research cell, named for the room where the day begins.",
    paragraphs: [
      "The Ground Floor studies what buildings and spaces actually do after they are handed over. It publishes short, plain-language briefs on shade, water, classrooms, libraries and transit, and shares them freely with schools, librarians, students and other architects.",
      "It is led by Devraj Naik and supports two research fellows each year from the practice's own research fund.",
    ],
    link: { label: "Read the latest brief", href: "/news/the-ground-floor-brief-cool-schools" },
  },
} as const;
