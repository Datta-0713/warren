export const POSITION_GROUPS = ["Leadership", "Principals", "Associates", "Studio"] as const;
export type PositionGroup = (typeof POSITION_GROUPS)[number];

export const DISCIPLINES = [
  "Architecture",
  "Urban Design",
  "Interiors",
  "Sustainability",
  "Research",
  "Craft & Fabrication",
  "Transit",
  "People & Culture",
  "Communications",
] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export type Person = {
  name: string;
  role: string;
  group: PositionGroup;
  discipline: Discipline;
  studio: "Bengaluru" | "Hyderabad";
  /** Year joined Morrow */
  since: number;
  note?: string;
};

export const people: Person[] = [
  { name: "Meera Sahasrabudhe", role: "Founding Principal", group: "Leadership", discipline: "Architecture", studio: "Bengaluru", since: 1994, note: "Co-founded Morrow in 1994 above a printing press on Avenue Road. Still draws every library the studio builds, by hand, before anyone opens a laptop." },
  { name: "Kabir Rao", role: "Founding Principal", group: "Leadership", discipline: "Urban Design", studio: "Hyderabad", since: 1994, note: "Runs the Hyderabad studio and its transit work. Believes a city is only as good as its bus stops." },
  { name: "Ananya Hegde", role: "Managing Principal", group: "Leadership", discipline: "Architecture", studio: "Bengaluru", since: 2003, note: "Leads practice operations and the studio's climate commitments. Keeps the 2030 targets honest." },
  { name: "Rohan Kulkarni", role: "Principal, Design", group: "Leadership", discipline: "Architecture", studio: "Hyderabad", since: 2007, note: "Design lead on the Kaveri Lakefront Campus and Kala Sangam; teaches a studio at Hyderabad." },
  { name: "Fatima Begum", role: "Principal, Urbanism", group: "Leadership", discipline: "Urban Design", studio: "Hyderabad", since: 2009, note: "Heads precinct and street work, including the Jayanagar Metro Quarter and the Hussain Sagar promenade." },
  { name: "Devraj Naik", role: "Principal, Research", group: "Leadership", discipline: "Research", studio: "Bengaluru", since: 2012, note: "Leads The Ground Floor, the studio's in-house research cell, and the Perspectives programme." },
  { name: "Lakshmi Iyer", role: "Principal, Sustainability", group: "Leadership", discipline: "Sustainability", studio: "Bengaluru", since: 2014, note: "Building-physics lead. Says the best air-conditioning is a well-shaded window." },
  { name: "Arjun Menon", role: "Principal, Interiors", group: "Leadership", discipline: "Interiors", studio: "Bengaluru", since: 2011, note: "Interiors lead across civic, workplace and hospitality; a collector of local furniture makers." },
  { name: "Shruti Deshpande", role: "Head of Craft & Fabrication", group: "Leadership", discipline: "Craft & Fabrication", studio: "Bengaluru", since: 2015, note: "Runs the making studio and the artisan residency programme; trained as a stone-carver before she trained as an architect." },
  { name: "Imran Sheikh", role: "Head of Transit & Infrastructure", group: "Leadership", discipline: "Transit", studio: "Hyderabad", since: 2013, note: "Transit lead for the Nampally interchange and the Kempegowda terminal." },
  { name: "Kavya Reddy", role: "Head of People & Culture", group: "Leadership", discipline: "People & Culture", studio: "Hyderabad", since: 2016, note: "Looks after 120+ colleagues, from internships to parental leave." },
  { name: "Thomas Varghese", role: "Head of Communications", group: "Leadership", discipline: "Communications", studio: "Bengaluru", since: 2018, note: "Edits Perspectives and writes the studio's annual climate report." },

  { name: "Nandini Rao", role: "Associate Principal, Libraries", group: "Principals", discipline: "Architecture", studio: "Bengaluru", since: 2010 },
  { name: "Siddharth Joshi", role: "Associate Principal, Campuses", group: "Principals", discipline: "Architecture", studio: "Hyderabad", since: 2011 },
  { name: "Priyanka Shetty", role: "Associate Principal, Urbanism", group: "Principals", discipline: "Urban Design", studio: "Bengaluru", since: 2013 },
  { name: "Vivek Anand", role: "Associate Principal, Sustainability", group: "Principals", discipline: "Sustainability", studio: "Bengaluru", since: 2014 },
  { name: "Zoya Khan", role: "Associate Principal, Conservation", group: "Principals", discipline: "Architecture", studio: "Hyderabad", since: 2012 },
  { name: "Harish Gowda", role: "Associate Principal, Transit", group: "Principals", discipline: "Transit", studio: "Hyderabad", since: 2015 },
  { name: "Radhika Nair", role: "Senior Associate, Interiors", group: "Associates", discipline: "Interiors", studio: "Bengaluru", since: 2016 },
  { name: "Manoj Patil", role: "Senior Associate, Architecture", group: "Associates", discipline: "Architecture", studio: "Bengaluru", since: 2014 },
  { name: "Aparna Krishnan", role: "Senior Associate, Research", group: "Associates", discipline: "Research", studio: "Bengaluru", since: 2017 },
  { name: "Faizal Ahmed", role: "Senior Associate, Architecture", group: "Associates", discipline: "Architecture", studio: "Hyderabad", since: 2013 },
  { name: "Deepa Kamath", role: "Senior Associate, Urban Design", group: "Associates", discipline: "Urban Design", studio: "Bengaluru", since: 2016 },
  { name: "Sandeep Kulkarni", role: "Senior Associate, Craft", group: "Associates", discipline: "Craft & Fabrication", studio: "Bengaluru", since: 2015 },
  { name: "Tara Menon", role: "Associate, Architecture", group: "Associates", discipline: "Architecture", studio: "Hyderabad", since: 2018 },
  { name: "Yashaswini B", role: "Associate, Sustainability", group: "Associates", discipline: "Sustainability", studio: "Bengaluru", since: 2019 },
  { name: "Nikhil Chandra", role: "Associate, Transit", group: "Associates", discipline: "Transit", studio: "Hyderabad", since: 2018 },
  { name: "Pooja Bhandari", role: "Associate, Interiors", group: "Associates", discipline: "Interiors", studio: "Bengaluru", since: 2019 },

  { name: "Ravi Teja", role: "Architect", group: "Studio", discipline: "Architecture", studio: "Hyderabad", since: 2020 },
  { name: "Sana Fatima", role: "Architect", group: "Studio", discipline: "Architecture", studio: "Bengaluru", since: 2021 },
  { name: "Girish Hegde", role: "Urban Designer", group: "Studio", discipline: "Urban Design", studio: "Bengaluru", since: 2020 },
  { name: "Anjali Verma", role: "Research Associate", group: "Studio", discipline: "Research", studio: "Bengaluru", since: 2022 },
  { name: "Kiran Kumar", role: "Interior Designer", group: "Studio", discipline: "Interiors", studio: "Hyderabad", since: 2021 },
  { name: "Meghana Joshi", role: "Architect", group: "Studio", discipline: "Architecture", studio: "Bengaluru", since: 2022 },
  { name: "Om Prakash", role: "Craft Supervisor", group: "Studio", discipline: "Craft & Fabrication", studio: "Bengaluru", since: 2019 },
  { name: "Shalini Nair", role: "Communications Manager", group: "Studio", discipline: "Communications", studio: "Bengaluru", since: 2021 },
  { name: "Uday Kiran", role: "Transit Planner", group: "Studio", discipline: "Transit", studio: "Hyderabad", since: 2022 },
  { name: "Varsha Prasad", role: "People & Culture Partner", group: "Studio", discipline: "People & Culture", studio: "Hyderabad", since: 2023 },
];

export const leadership = people.filter((p) => p.group === "Leadership");

/** Deterministic monogram-tile colour (index into the palette tints). */
export const PERSON_TINTS = ["monsoon", "laterite", "marigold", "teal", "khaki"] as const;

export function initials(name: string): string {
  const parts = name.replace(/[^A-Za-z .]/g, "").split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}

export function personTint(name: string): (typeof PERSON_TINTS)[number] {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PERSON_TINTS[h % PERSON_TINTS.length]!;
}
