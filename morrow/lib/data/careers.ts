export type Role = {
  id: string;
  title: string;
  studio: "Bengaluru" | "Hyderabad";
  type: string;
  discipline: string;
  experience: string;
  summary: string;
};

export type JoinBlock = { title: string; text: string };

export type TeamQuote = { name: string; role: string; since: number; quote: string };

export const careers = {
  heroLine1: "Careers",
  heroLine2: "Nothing great is made alone",
  intro: [
    "We are always looking for people who would rather make a building with others than make a name by themselves. If you like the sound of a studio that draws by hand, builds with local makers and measures how a room feels after it is handed over, we would like to hear from you.",
    "Morrow is an equal-opportunity employer. We actively encourage applications from women returning to practice, first-generation graduates and people from the neighbourhoods we build in.",
  ],
  joinBlocks: [
    {
      title: "We are ambitious for you.",
      text: "Every architect at Morrow runs a piece of a project from the first sketch. You will present to clients, draw on site and see your detailing built within your first year — because the best way to learn to build is to build.",
    },
    {
      title: "We will help you grow.",
      text: "Everyone is given a mentor, a yearly learning budget and time for one studio research week a year. We pay for the Council of Architecture registration and for at least one national conference or workshop annually.",
    },
    {
      title: "We will reward and support you.",
      text: "Pay is benchmarked annually and shared openly by band. We offer health cover for you and your dependents, a paid six-month parental leave for all parents, four weeks of paid leave, and a monthly allowance for the travel and books that keep you curious.",
    },
  ] as JoinBlock[],
  roles: [
    {
      id: "architect-campuses",
      title: "Project Architect — Campuses & Libraries",
      studio: "Bengaluru",
      type: "Full-time",
      discipline: "Architecture",
      experience: "4–7 years",
      summary: "Lead small teams from concept to site on school, campus and library projects. Strong hand drawing and a working knowledge of climate-responsive design are essential.",
    },
    {
      id: "urban-designer",
      title: "Urban Designer — Precincts & Transit",
      studio: "Hyderabad",
      type: "Full-time",
      discipline: "Urban Design",
      experience: "3–6 years",
      summary: "Work on station precincts, streets and lake edges with our urbanism team. You will be comfortable on the street with a notebook and at a table with municipal engineers.",
    },
    {
      id: "site-architect",
      title: "Site Architect",
      studio: "Hyderabad",
      type: "Full-time",
      discipline: "Architecture",
      experience: "2–5 years",
      summary: "Be the studio's eyes on construction sites across Telangana. You will check setting-out, help masons resolve details on the spot and keep the drawing set honest.",
    },
    {
      id: "research-fellow",
      title: "Research Fellow — The Ground Floor",
      studio: "Bengaluru",
      type: "1-year fellowship",
      discipline: "Research",
      experience: "Post-graduate",
      summary: "A funded fellowship for one researcher each year to measure how buildings really perform. Our current brief is on cool libraries, and we welcome applicants with their own questions too.",
    },
    {
      id: "craft-fabrication",
      title: "Craft & Fabrication Coordinator",
      studio: "Bengaluru",
      type: "Full-time",
      discipline: "Craft & Fabrication",
      experience: "3+ years",
      summary: "Run the studio's making yard and artisan residency, work with stone carvers, carpenters and weavers, and bring their knowledge into live project detailing.",
    },
  ] as Role[],
  teamQuotes: [
    {
      name: "Nandini Rao",
      role: "Associate Principal, Libraries",
      since: 2010,
      quote: "I came for a six-month contract to draw a library and stayed sixteen years. What kept me was the way everyone here — the principal, the librarian, the carpenter — is allowed to have the best idea in the room. I have never once been told to wait my turn to speak.",
    },
    {
      name: "Imran Sheikh",
      role: "Head of Transit & Infrastructure",
      since: 2013,
      quote: "On my first week we stood at a bus stop at seven in the morning counting how many people were waiting in the sun. I had studied transit for eight years and nobody had ever asked me to do that. It changed how I design every station since.",
    },
    {
      name: "Radhika Nair",
      role: "Senior Associate, Interiors",
      since: 2016,
      quote: "The studio paid for my registration, gave me a mentor and let me take a four-month sabbatical to study furniture-making in Channapatna. I came back with a craft partnership that has shaped three of our projects.",
    },
    {
      name: "Shruti Deshpande",
      role: "Head of Craft & Fabrication",
      since: 2015,
      quote: "I was a stone-carver before I was an architect, and Morrow was the first place where both mattered. Here, the person who cuts the stone sits in the design review, and the architect goes to the quarry. That is rare.",
    },
  ] as TeamQuote[],
} as const;

export const FULL_TIME_NOTE =
  "Roles listed here are illustrative examples of the kind of people we hire, kept on this concept site so that the careers page works end to end. Applications go by email.";
