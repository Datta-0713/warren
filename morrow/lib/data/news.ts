export const NEWS_CATEGORIES = ["Awards", "News", "People", "Perspectives", "Studio"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsSection = {
  heading?: string;
  paragraphs: string[];
  quote?: { text: string; by: string };
};

export type NewsItem = {
  slug: string;
  title: string;
  category: NewsCategory;
  /** ISO date */
  date: string;
  /** Human date, e.g. "18 December 2026" */
  dateLabel: string;
  image: string;
  alt: string;
  /** Short standfirst used on cards and as the article lead */
  excerpt: string;
  author?: { name: string; role: string };
  readingTime?: string;
  /** Shown in the two-up featured row on /news */
  featured?: boolean;
  body: NewsSection[];
  /** Project slugs this item relates to */
  relatedProjects?: string[];
};

export const news: NewsItem[] = [
  {
    slug: "bengaluru-city-library-named-best-public-building",
    title: "Bengaluru City Library named Best Public Building at the Indian Architecture Awards 2026",
    category: "Awards",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    image: "library-ext.webp",
    alt: "A low red-brick library building with tall windows and a LIBRARY sign, framed by a leafy tree",
    excerpt:
      "The jury recognised the library's daylight-led reading courts, its restored 1915 stone shell and a public programme that keeps the doors open from eight in the morning until the last reader leaves.",
    author: { name: "Shalini Nair", role: "Communications Manager" },
    readingTime: "3 min read",
    featured: true,
    relatedProjects: ["bengaluru-city-library"],
    body: [
      {
        paragraphs: [
          "The Bengaluru City Library has been named Best Public Building at the Indian Architecture Awards 2026. The award, announced on Thursday evening in Delhi, recognised the project in the public and civic category for what the jury described as 'a rare act of civic generosity: a library that gives more back to its city than it takes.'",
          "The building reopened in early 2024 after a three-year programme of restoration and insertion. The 1915 stone shell was kept, later partitions were lifted out, and two new reading courts now bring daylight down through the centre of the plan.",
        ],
      },
      {
        heading: "A building that works without machines",
        paragraphs: [
          "Deep louvred verandahs on the east and west keep afternoon glare off the desks while letting the breeze pass through. For eight months of the year the library needs no air-conditioning at all, and it uses a third less energy than the building it replaced.",
          "Much of that work was done with the library's own staff. The team spent a year recording where readers sat, when they came and which corners were too hot or too dark before a single wall moved.",
        ],
        quote: {
          text: "A library is the most democratic building a city can own. Our job was simply to keep the door open and the light good.",
          by: "Nandini Rao, Associate Principal, Libraries",
        },
      },
      {
        heading: "What comes next",
        paragraphs: [
          "The award arrives as the library prepares to extend its evening hours and open a second children's room on the ground floor. The trust has also commissioned Morrow to study three branch libraries in the city's outer wards.",
          "We are grateful to the Bengaluru Metropolitan Library Trust, to the librarians and attendants who run the building every day, and to the readers who told us, patiently, what a library needs to be.",
        ],
      },
    ],
  },
  {
    slug: "morrow-joins-100-climate-resilient-practices",
    title: "Morrow joins the 100 Climate-Resilient Practices pledge",
    category: "News",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    image: "solar.webp",
    alt: "Rows of solar panels mounted across the rooftop of a modern building",
    excerpt:
      "We have signed a public pledge with 99 other Indian practices: measurable whole-life carbon targets on every project by 2028, and an annual report on how we are doing.",
    author: { name: "Lakshmi Iyer", role: "Principal, Sustainability" },
    readingTime: "2 min read",
    featured: true,
    body: [
      {
        paragraphs: [
          "Morrow Architects has joined 99 other Indian practices in signing the Climate-Resilient Practices pledge, launched this week in Ahmedabad. Signatories commit to publishing whole-life carbon targets on every project by 2028, to reporting progress annually, and to sharing what does not work as openly as what does.",
          "The pledge grew out of a series of workshops organised by practitioners across six cities who felt that climate commitments in our industry were too often statements of intent rather than measurable promises.",
        ],
      },
      {
        heading: "What we are committing to",
        paragraphs: [
          "By April 2027 we will publish the operational and embodied carbon of the twelve projects we completed over the past three years, the good results alongside the disappointing ones. By 2028 every new commission will open with a written carbon budget agreed with the client.",
          "We will also report the share of each project delivered by small and local makers — quarries, fabricators, carpenters and craft workshops — because low-carbon buildings are made by local hands as much as by design decisions.",
          "Our own studios will switch to renewable power and stop buying single-use site materials by the end of next year.",
        ],
        quote: {
          text: "The best air-conditioning is a well-shaded window. But saying that is easy; the pledge makes us prove it, building by building.",
          by: "Lakshmi Iyer, Principal, Sustainability",
        },
      },
    ],
  },
  {
    slug: "why-we-still-draw-by-hand",
    title: "Why we still draw by hand",
    category: "Perspectives",
    date: "2026-12-02",
    dateLabel: "2 December 2026",
    image: "jantar.webp",
    alt: "Ancient stone observatory structures with steps and grass under a bright sky",
    excerpt:
      "Meera Sahasrabudhe on graphite, tracing paper and the thirty minutes a day that have shaped every library the studio has built.",
    author: { name: "Meera Sahasrabudhe", role: "Founding Principal" },
    readingTime: "5 min read",
    body: [
      {
        paragraphs: [
          "Every project at Morrow begins the same way. Before the brief is typed up, before the site photographs are sorted, the team gathers around a long table with tracing paper and a box of pencils. Somebody puts a brick and a tile in the middle of the table, and we draw.",
          "It is not nostalgia. Drawing by hand is slow enough that everyone in the room can see an idea in the first few seconds of its life, when it can still be changed by the person standing next to you. On a screen, the idea arrives finished. On paper, it arrives as a question.",
        ],
      },
      {
        heading: "The hand knows the site",
        paragraphs: [
          "When we drew the reading courts of the Bengaluru City Library, we drew them from the point of view of someone sitting at a desk. That is a hard thing to do on a computer without setting up a camera; on paper, you simply turn the sheet around and imagine leaning on your elbows.",
          "The same is true of shadows. A pencil line left deliberately thick where the afternoon sun lands is quicker and more honest than any rendering, and the mason on site can read it.",
          "Our building in Patan, the visitor centre for Rani ki Vav, was drawn almost entirely on site, sitting on the top step of the stepwell. The drawings are full of sand, and we keep the stones that came loose in a jar in the studio.",
        ],
        quote: {
          text: "A drawing is a conversation with the person who will build it. A screen is usually a conversation with a machine that has never held a trowel.",
          by: "Meera Sahasrabudhe",
        },
      },
      {
        heading: "Making room for the first draft",
        paragraphs: [
          "Young architects arrive at the studio able to model anything and draw almost nothing. We give them a month of pencil work: a chair, a window, a courtyard, five drawings of each. Most of them resent it for the first week and thank us for it later.",
          "We still build models and still use computers for everything that makes a building safer and more efficient. But the pencil comes first, because it is the only tool that makes it easy to be wrong.",
        ],
      },
    ],
  },
  {
    slug: "designing-with-ease",
    title: "Designing with ease: the case for a slower architecture",
    category: "Perspectives",
    date: "2026-11-20",
    dateLabel: "20 November 2026",
    image: "tiled-roof.webp",
    alt: "Overlapping dark tiled roofs on old whitewashed buildings, one frame edged with climbing vines",
    excerpt:
      "Our name means natural, unforced, with ease. Devraj Naik, who leads The Ground Floor, asks what 'ease' could mean for a building — and for the people who use it.",
    author: { name: "Devraj Naik", role: "Principal, Research" },
    readingTime: "7 min read",
    body: [
      {
        paragraphs: [
          "Morrow is an old word for tomorrow. When we named the practice in 1994, we were making a promise to design for the people who will live with a building long after the opening photographs are forgotten. The buildings took longer to catch up.",
          "This essay is an attempt to take the word seriously as a design brief. What would a building look like if its first duty were to put people at ease? Not to impress them, not to photograph well, but to make them feel that they can stay a while.",
        ],
      },
      {
        heading: "Ease is not laziness",
        paragraphs: [
          "There is a misunderstanding, common in our profession, that ease is the opposite of rigour. That an easy building must be a careless one. In our experience the reverse is true. Ease is the most difficult thing to design, because it is invisible when it works.",
          "Think of the verandah of an old Kerala house. It is a simple thing: a roof that extends beyond the wall, a raised floor, a bench. Yet it does four jobs at once. It shades the wall, it keeps the rain off the threshold, it gives visitors a place to wait before they are invited in, and it gives the family a place to sit when the evening cools. It is a piece of climate engineering that is also a piece of social engineering, and it never once draws attention to itself.",
          "That is the standard we hold our own work to. Not 'does it look like anything?' but 'does it do more than one job, quietly, every day?'",
        ],
        quote: {
          text: "Ease is invisible when it works. You notice ease only when you come across its opposite — a glass lobby in May, a corridor with no window, a step where there should be a ramp.",
          by: "Devraj Naik",
        },
      },
      {
        heading: "Four kinds of ease",
        paragraphs: [
          "The first is climate ease. A building in India that depends on machines to be usable for ten months of the year has already failed. Shade, cross-ventilation, high roofs, thick walls and, above all, trees are older and less fragile technologies than any chiller. When we reopened the jharokhas and air shafts of Patwon ki Haveli, the haveli started cooling itself again as it had for two hundred years. We had not improved it; we had stopped interfering.",
          "The second is movement ease. An 88-year-old should be able to reach the reading room of a library without asking for help, and a parent with a pram should be able to do the same without using a lift. At the Soudha Precinct we removed the fence and the car park and gave the whole foreground back to people on foot. The easiest route should also be the most dignified one.",
          "The third is social ease. Courts, verandahs, wide steps, benches at the right height and at the right distance from one another: these are the furnishings of a civil society. They let you be among other people without being forced to talk to them. The banyan court at our school in southern Bengaluru has become the school's assembly hall, dining room and rainy-day library, none of which we designed it to be.",
          "The fourth is making ease. A building that can be repaired by a local mason with local stone is easier to love and easier to keep. Every time we specify a finish that nobody in a day's drive can source or mend, we are making a building that will age badly.",
        ],
      },
      {
        heading: "Slowness is a method",
        paragraphs: [
          "Ease in a building usually begins with slowness in the studio. We spend longer than most practices measuring a site before we draw: where the sun is at three in the afternoon in May, which way the rain comes in, who walks through at what time. On the Kaveri campus we followed students for two days before we chose a single column position. That is not a luxury; it is the cheapest part of the project.",
          "Slowness also means letting a building settle. We revisit most projects a year after handover and ask the caretakers and the people who clean it what is working. Their answers have changed the way we detail almost everything.",
          "None of this is an argument against technology. We use computers, sensors and simulation like everyone else. But we try to use them to test an idea that is already human-sized, rather than to generate one.",
        ],
      },
      {
        heading: "In closing",
        paragraphs: [
          "Ease is not a style. It cannot be photographed easily, and it does not win competitions on the strength of a single image. It shows up in small things: a child who reads for an extra twenty minutes because the light is good; a passenger who reaches the metro platform without being rained on; a teacher who opens a window instead of a switch.",
          "Our name is a promise to keep working that way — naturally, without forcing it, with everyone. That is what designing with ease means to us.",
        ],
      },
    ],
    relatedProjects: ["bengaluru-city-library", "soudha-precinct-redesign", "patwon-haveli-retrofit"],
  },
  {
    slug: "the-bus-stop-test",
    title: "The bus-stop test: how we judge a transit project",
    category: "Perspectives",
    date: "2026-10-09",
    dateLabel: "9 October 2026",
    image: "bus-station.webp",
    alt: "A modern bus station with a sweeping glass canopy over the stands and a city bus at the kerb",
    excerpt:
      "Kabir Rao argues that the quality of a city's transit is decided in the first and last fifty metres of every journey — and that is where designers should start.",
    author: { name: "Kabir Rao", role: "Founding Principal" },
    readingTime: "4 min read",
    body: [
      {
        paragraphs: [
          "Whenever I am asked to judge a transit project, I do not begin in the concourse. I stand at the bus stop outside and watch for twenty minutes. Does the queue have shade? Can a wheelchair reach the platform without entering the traffic lane? Is there somewhere to sit? Is there a dustbin, and does anyone walk to it? In twenty minutes you will know more about the project than in any presentation.",
          "That is the bus-stop test, and it has guided our transit work from the Nampally interchange to the street around the Jayanagar metro.",
        ],
      },
      {
        heading: "The first and the last fifty metres",
        paragraphs: [
          "Big infrastructure projects are judged by their longest span and their most impressive roof. But the passenger experiences only the first and last fifty metres of the journey: the walk from home to the stop, the wait, the climb up the stairs. If those metres are hot, unsafe or hard to reach, the fastest train in the country cannot rescue the trip.",
          "At Nampally, placing the bus bay ninety metres from the platform — and covering all of it — did more for passengers than any change to the trains themselves. That was not a grand gesture. It was a matter of counting steps and shading them.",
        ],
        quote: {
          text: "A city is only as good as its bus stops. Everything else is a bonus.",
          by: "Kabir Rao",
        },
      },
      {
        heading: "Design for the slowest person",
        paragraphs: [
          "Transit design has a simple rule: the system moves at the speed of its slowest user. If a design works for an elderly person carrying a bag, or a parent with two children, it works for everybody. Every time we make a transit space generous for the slowest person, we discover that everyone uses the convenience we created.",
          "The next time you pass a metro station, look at the street around it rather than the station itself. The future of the city is being decided there.",
        ],
      },
    ],
    relatedProjects: ["nampally-transit-interchange", "jayanagar-metro-quarter"],
  },
  {
    slug: "go-natural-guide",
    title: "Our 'Go Natural' guide: a practical fieldbook for climate-responsive buildings",
    category: "News",
    date: "2026-11-12",
    dateLabel: "12 November 2026",
    image: "banyan.webp",
    alt: "The dense curtain of hanging aerial roots and trunks of an enormous old tree",
    excerpt:
      "Forty-eight pages, no jargon: shade, air, water, stone and trees — what we have learned about keeping buildings comfortable without machines, now free to download.",
    author: { name: "Lakshmi Iyer", role: "Principal, Sustainability" },
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "Today we are publishing 'Go Natural', a short practical guide to designing buildings that stay comfortable through an Indian summer without relying on air-conditioning. It gathers ideas we have tested across 30 years of practice: verandah depths, roof heights, courtyard proportions, breezes, water bodies and trees.",
        ],
      },
      {
        heading: "What is inside",
        paragraphs: [
          "The guide is written for clients, students and young practices as much as for architects. Each chapter opens with a question a client has actually asked us — 'Why can't we just put in air-conditioning?' 'How thick does the wall need to be?' — and answers it with a drawing and a minimum of arithmetic.",
          "There are five chapters: Shade before glass; Let the air out at the top; Keep the water on your land; Build with what is close; and Plant first. Each is illustrated with sketches in pencil by the studio.",
        ],
        quote: {
          text: "We wrote this guide because the most sustainable building in India is the one that does not need to be cooled by a machine.",
          by: "Lakshmi Iyer",
        },
      },
      {
        heading: "Get a copy",
        paragraphs: [
          "A PDF edition is free to read and share. Printed copies in English, Kannada and Telugu are being distributed to librarians and school principals over the coming months. Write to hello@morrowarchitects.in and we will send a set.",
        ],
      },
    ],
  },
  {
    slug: "kangra-cricket-ground-opens",
    title: "Kangra Cricket Ground opens to the hills",
    category: "News",
    date: "2026-10-28",
    dateLabel: "28 October 2026",
    image: "stadium.webp",
    alt: "An empty cricket stadium with sweeping blue stands around a green oval field",
    excerpt:
      "The hillside ground in Dharamshala has been handed over, with stands that follow the slope and an outfield shared with a local school.",
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "The Kangra Cricket Ground has opened in Dharamshala after four years of construction. The 18,000-seat ground is set into the natural fall of the hillside, so that spectators arrive at the top of the slope and look out over the pitch to the snow line.",
        ],
      },
      {
        heading: "Built with the hill",
        paragraphs: [
          "Cut and fill was balanced on site, and the concrete was made with aggregate crushed from the excavated stone. Drainage and the outfield are shared with the lower school ground, which means the facility is used every day of the year rather than on match days alone.",
          "The stands have deep canopies shading the seats, and the public walk from the town road climbs through a pine grove and a series of rain gardens before reaching the gate.",
        ],
        quote: {
          text: "The hill is the main event. If the design does anything, it should make sure that nobody can look at the seats without seeing past them.",
          by: "Rohan Kulkarni, Principal, Design",
        },
      },
      {
        paragraphs: [
          "Morrow led the architecture and landscape design with the Himachal Pradesh Cricket Association. The first match is due to be played in the spring.",
        ],
      },
    ],
    relatedProjects: ["kangra-cricket-ground"],
  },
  {
    slug: "hussain-sagar-promenade-opens",
    title: "Hussain Sagar promenade reopens with 2.6 km of new public edge",
    category: "News",
    date: "2026-10-14",
    dateLabel: "14 October 2026",
    image: "hussain-sagar.webp",
    alt: "A city skyline seen across calm water at golden sunset",
    excerpt:
      "A continuous accessible route, a separated cycle track and ten kiosks run by women's self-help groups now line the lake's southern shore.",
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "The southern promenade at Hussain Sagar reopened this week after eighteen months of work. The 2.6-kilometre route widens and narrows along the water, with ghats, seats under existing trees and small kiosks run by local self-help groups.",
        ],
      },
      {
        heading: "A walk that is actually continuous",
        paragraphs: [
          "Before the redesign, the lake edge was interrupted by parking, compound walls and a drain. The new promenade gives pedestrians a continuous, step-free route from the boat jetty to the Buddha statue and separates cyclists from walkers by a planted strip.",
          "The trees that mattered were kept. Three hundred and twenty were transplanted or protected in place, and the rest of the planting is native to the Deccan plateau.",
        ],
        quote: {
          text: "A lake edge belongs to everyone. The only thing a design needs to do is get out of the way of people wanting to use it.",
          by: "Fatima Begum, Principal, Urbanism",
        },
      },
      {
        paragraphs: [
          "The project was delivered with the Greater Hyderabad Municipal Corporation and funded under the state's lake revitalisation programme.",
        ],
      },
    ],
    relatedProjects: ["hussain-sagar-promenade"],
  },
  {
    slug: "library-reading-room-morning",
    title: "A morning in the city library reading room",
    category: "Studio",
    date: "2026-09-30",
    dateLabel: "30 September 2026",
    image: "reading-room.webp",
    alt: "A timber-panelled reading room with carved wooden tables, chairs and tall leaded windows",
    excerpt:
      "Photographer's notes: eight o'clock, opening time, and the community of readers who make the reading room their own.",
    author: { name: "Shalini Nair", role: "Communications Manager" },
    readingTime: "3 min read",
    body: [
      {
        paragraphs: [
          "They arrive before the doors open. The tailor who reads the newspapers on the north side, the two sisters who study for the civil services exams, the retired postman who sits by the window and reads travel writing, the man who sleeps for half an hour and then opens a book.",
          "By half past eight the long tables near the windows are full, and the room has a sound all its own — the rustle of pages, a chair being adjusted, a pencil, and the ceiling fans that turn slowly overhead to keep the air moving.",
        ],
      },
      {
        heading: "Light as furniture",
        paragraphs: [
          "The reading room is lit almost entirely by daylight for most of the day. The two new reading courts are whitewashed and bring the sun down into the middle of the plan, while the tall windows on the north side give the tables even light without glare.",
          "The tables are solid, with lamps at intervals, and are deep enough for a newspaper spread out in two parts. The chairs are made of locally sourced rosewood and are comfortable, because a library that wants people to stay all day has to earn it.",
        ],
        quote: {
          text: "People think of a library as a place for books. It is really a room that makes a city's quiet hours possible.",
          by: "Nandini Rao, Associate Principal, Libraries",
        },
      },
      {
        paragraphs: [
          "The reading room is free and open to all. It opens at eight every morning except Mondays.",
        ],
      },
    ],
    relatedProjects: ["bengaluru-city-library"],
  },
  {
    slug: "campus-lakefront-campus-handed-over",
    title: "Kaveri Lakefront Campus handed over ahead of the new term",
    category: "News",
    date: "2026-09-16",
    dateLabel: "16 September 2026",
    image: "thejas-campus.webp",
    alt: "Brick university buildings with steep gables reflected in a still ornamental lake",
    excerpt:
      "The 62,000-square-metre campus near Hyderabad steps down to the lake in four terraces, with a rebuilt nala that now feeds the lake instead of silting it.",
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "The Kaveri Lakefront Campus has been handed over to the Kaveri Education Society. The first cohort of 2,400 students will arrive in January.",
        ],
      },
      {
        heading: "A campus that follows the water",
        paragraphs: [
          "Four terraces step down to the lake, each one shaded by the one above and linked by a broad ramped street. The library sits at the top, classrooms in the middle, and the workshops and canteen at the water.",
          "Forty-two per cent of the campus is shaded outdoor space, and a rebuilt nala now carries storm water cleanly into the lake. Students can reach the lakefront from the hostels without crossing an open road.",
        ],
        quote: {
          text: "We wanted the campus to feel like it had been grown from the slope, not dropped on it.",
          by: "Rohan Kulkarni, Principal, Design",
        },
      },
      {
        paragraphs: [
          "The project was designed with landscape architects and hydrologists working as a single team from the first day.",
        ],
      },
    ],
    relatedProjects: ["kaveri-lakefront-campus"],
  },
  {
    slug: "metro-quarter-wins-urbanism-prize",
    title: "Jayanagar Metro Quarter wins the Urbanism Prize 2026",
    category: "Awards",
    date: "2026-09-03",
    dateLabel: "3 September 2026",
    image: "blr-metro.webp",
    alt: "Black-and-white view of an elevated metro train rounding a curve on a concrete viaduct",
    excerpt:
      "The 12-hectare street and precinct plan around three new metro stations has won this year's national prize for public-space design.",
    author: { name: "Shalini Nair", role: "Communications Manager" },
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "The Jayanagar Metro Quarter has won the Urbanism Prize 2026. The jury praised the project for treating the elevated line as 'a piece of the street rather than a scar across it' and for the way the plan reconnects two neighbourhood parks cut in half by the viaduct.",
        ],
      },
      {
        heading: "The street is the project",
        paragraphs: [
          "Working with the Bangalore Metro Rail Corporation and the neighbourhood associations of Jayanagar, the studio planned the 12 hectares around three stations: widened granite footpaths, a shaded route between bus stops and platforms, cycle stands, and a simple facade code that keeps the awnings, signboards and thinnai platforms that make a Jayanagar street recognisable.",
          "The prize is the second this year for the studio's urbanism team, after the Hussain Sagar promenade.",
        ],
        quote: {
          text: "The metro did not need another flyover. It needed the street around it to work again.",
          by: "Fatima Begum, Principal, Urbanism",
        },
      },
    ],
    relatedProjects: ["jayanagar-metro-quarter"],
  },
  {
    slug: "meera-sahasrabudhe-thirty-years-of-libraries",
    title: "Meera Sahasrabudhe on thirty years of drawing libraries",
    category: "People",
    date: "2026-08-20",
    dateLabel: "20 August 2026",
    image: "campus-lib.webp",
    alt: "A long, low concrete campus building with balconies overlooking a lawn and trees",
    excerpt:
      "Our founding principal spoke to the studio about the first library she ever drew, and why public reading rooms are still the work she cares about most.",
    author: { name: "Thomas Varghese", role: "Head of Communications" },
    readingTime: "4 min read",
    body: [
      {
        paragraphs: [
          "Before she co-founded Morrow in 1994, Meera Sahasrabudhe drew a branch library in a small town near Mysuru. It was never built. She still keeps the six sheets, folded in a brown envelope, in her bottom drawer.",
          "'It was a good library,' she says. 'It had a courtyard and a ramp and a room for the librarian to have her lunch in the shade. I learned more from those six sheets than from anything I have built since.'",
        ],
      },
      {
        heading: "The reading rooms",
        paragraphs: [
          "In the thirty-two years since, she has led the design of eleven public libraries and reading rooms, including the Bengaluru City Library, which earlier this year was named Best Public Building at the Indian Architecture Awards.",
          "'I am interested in the reading room, not the building. A library is really one room with lots of smaller rooms around it. If the reading room is right — the light, the chairs, the distance between one reader and the next — the rest follows.'",
        ],
        quote: {
          text: "I am interested in the reading room, not the building. If the reading room is right, the rest follows.",
          by: "Meera Sahasrabudhe, Founding Principal",
        },
      },
      {
        paragraphs: [
          "Asked what has changed in three decades, she says: 'Nothing, really. Readers still want a quiet corner, a good light and a way in that does not make them feel they need permission. What has changed is that we now build buildings that keep their doors open all day without costing the earth.'",
        ],
      },
    ],
    relatedProjects: ["bengaluru-city-library", "vidya-campus-bengaluru"],
  },
  {
    slug: "the-ground-floor-brief-cool-schools",
    title: "The Ground Floor publishes its brief on cool schools",
    category: "Studio",
    date: "2026-08-05",
    dateLabel: "5 August 2026",
    image: "classroom.webp",
    alt: "An empty classroom with rows of wooden desks and chairs beside tall windows",
    excerpt:
      "Our research cell's new brief finds that simple shade, ventilation and roof insulation can keep classrooms comfortable for most of the school year without air-conditioning.",
    author: { name: "Devraj Naik", role: "Principal, Research" },
    readingTime: "3 min read",
    body: [
      {
        paragraphs: [
          "The Ground Floor, the studio's in-house research cell, has published its third research brief: Cool Schools. Working with teachers and students in sixteen schools across Karnataka, Telangana and Kerala, the team measured classroom temperatures through a full school year.",
        ],
      },
      {
        heading: "What keeps a classroom cool",
        paragraphs: [
          "The findings are encouraging. A high, insulated roof, windows on two sides for cross-ventilation, a shaded verandah on the afternoon side, and trees west of the room together kept temperatures within the comfortable range on most school days, even in the hottest months.",
          "Air-conditioning was needed only in the two weeks before the monsoon, in rooms without afternoon shade. The full brief, with measured data and simple details, is being distributed free to school administrators and architects.",
        ],
        quote: {
          text: "Teachers already know this. A classroom with a cross breeze and a tree outside it is a better classroom. We just measured it.",
          by: "Devraj Naik, Principal, Research",
        },
      },
      {
        paragraphs: [
          "The brief is the first output of a two-year programme supported by the studio's research fund. A second brief on cool libraries is due next summer.",
        ],
      },
    ],
  },
  {
    slug: "channapatna-residency-opens-teaching-studios",
    title: "Channapatna Craft Residency opens two teaching studios",
    category: "News",
    date: "2026-07-22",
    dateLabel: "22 July 2026",
    image: "pottery.webp",
    alt: "Clay-covered hands shaping a pot on a spinning potter's wheel",
    excerpt:
      "The new studios at the entrance of the residency let artisan-residents host school groups without disturbing the workshops above.",
    readingTime: "2 min read",
    body: [
      {
        paragraphs: [
          "The Channapatna Craft Residency has opened two new teaching studios in its entrance block. The rooms allow resident artisans to run workshops in lacquer ware for visiting school groups while the studios and homes above continue their normal work.",
        ],
      },
      {
        heading: "A lane, not a corridor",
        paragraphs: [
          "The residency was designed as a short shaded gully with studios on the ground floor and rooms above. Laterite walls, left unplastered, and Mangalore tiles keep the rooms cool, and large timber shutters open the workshops straight onto the court so that visitors see the work from the courtyard.",
          "The teaching studios use the same materials and were built by the same masons who built the residency.",
        ],
        quote: {
          text: "The point of the residency was never to put the craft on display. It was to make sure the craft could keep going.",
          by: "Shruti Deshpande, Head of Craft & Fabrication",
        },
      },
    ],
    relatedProjects: ["channapatna-craft-residency"],
  },
  {
    slug: "hyderabad-studio-fifteen-years",
    title: "Fifteen years of the Hyderabad studio",
    category: "People",
    date: "2026-07-08",
    dateLabel: "8 July 2026",
    image: "charminar.webp",
    alt: "The granite arches and four minarets of the Charminar in Hyderabad against a cloudy sky",
    excerpt:
      "What began as four desks above a bookshop in Banjara Hills is now the home of our transit, urbanism and conservation teams, with 52 colleagues.",
    author: { name: "Kavya Reddy", role: "Head of People & Culture" },
    readingTime: "3 min read",
    body: [
      {
        paragraphs: [
          "In 2011 the studio opened its second home: four desks above a bookshop in Banjara Hills, Hyderabad, with a ceiling fan that made a sound like a scooter starting up. Kabir Rao had moved from Bengaluru to lead the studio's first transit project.",
          "Fifteen years later the Hyderabad studio has fifty-two colleagues across transit, urbanism, conservation and architecture, and has delivered some of the practice's best-known public work, including the Nampally Transit Interchange and the Hussain Sagar promenade.",
        ],
      },
      {
        heading: "The studio on the street",
        paragraphs: [
          "The Hyderabad studio is arranged around an open court with a stepwell-style tank that collects rainwater. Every Friday afternoon the whole studio stops for chai and a walk to the local bookshop — a tradition from 2011 that has outlasted the scooter-sound ceiling fan.",
          "The studio is home to the practice's largest group of women in transit and urban design roles, and hosts a yearly open studio for planning students from across Telangana.",
        ],
        quote: {
          text: "We wanted a studio that people could walk into from the street and feel that it belonged to the city. Fifteen years on, I think we got there.",
          by: "Kabir Rao, Founding Principal",
        },
      },
    ],
  },
];

export const featuredNews = news.filter((n) => n.featured);
export const perspectives = news.filter((n) => n.category === "Perspectives");

export function getNewsItem(slug: string): NewsItem | undefined {
  return news.find((n) => n.slug === slug);
}

export function relatedNews(slug: string, limit = 3): NewsItem[] {
  const current = getNewsItem(slug);
  if (!current) return news.slice(0, limit);
  const sameCategory = news.filter((n) => n.slug !== slug && n.category === current.category);
  const others = news.filter((n) => n.slug !== slug && n.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}
