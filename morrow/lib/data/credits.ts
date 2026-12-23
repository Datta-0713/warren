export type Credit = {
  /** File name in /public/images */
  file: string;
  /** Short key used by the data files (e.g. "solar") */
  key: string;
  /** Title / description given on Unsplash */
  original: string;
  /** Alt text used when the image is rendered without its own description */
  alt: string;
  /** Photographer's name as shown on Unsplash */
  author: string;
  license: string;
  licenseUrl: string;
  sourcePage: string;
  originalSize: string;
};

/**
 * Every photograph in /public/images is from Unsplash and is used under the
 * Unsplash License. Images were resized to 1600 px and converted to WebP; no
 * other changes were made. See CREDITS.md for the full statement.
 */
export const credits: Credit[] = [
  {
    "file": "hero-campus.webp",
    "key": "hero-campus",
    "original": "a set of stairs leading to a building",
    "alt": "Concrete steps climbing between planted beds to the entrance of a modern building",
    "author": "zihao0310",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-set-of-stairs-leading-to-a-building-PjRdGQzAGC8",
    "originalSize": "1600x1200"
  },
  {
    "file": "library-ext.webp",
    "key": "library-ext",
    "original": "A brick library building with large windows framed by green trees",
    "alt": "A low red-brick library building with tall windows and a LIBRARY sign, framed by a leafy tree",
    "author": "naturalist_boat",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/brick-library-building-with-windows-C_UVOYPnAJ0",
    "originalSize": "1600x1064"
  },
  {
    "file": "library-int.webp",
    "key": "library-int",
    "original": "Grand library interior with many bookshelves and arched windows",
    "alt": "A grand multi-storey library hall lined with tall wooden bookshelves beneath arched skylights",
    "author": "mdbeckwith",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/grand-library-interior-with-many-bookshelves-and-arched-windows-kJl-ZtcO5Lc",
    "originalSize": "1600x1046"
  },
  {
    "file": "reading-room.webp",
    "key": "reading-room",
    "original": "Ornate library with wooden tables and chairs",
    "alt": "A timber-panelled reading room with carved wooden tables, chairs and tall leaded windows",
    "author": "mdbeckwith",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ornate-library-with-wooden-tables-and-chairs-EyF0iLIzLW0",
    "originalSize": "1600x1066"
  },
  {
    "file": "campus-lib.webp",
    "key": "campus-lib",
    "original": "Modern concrete building with balconies and trees",
    "alt": "A long, low concrete campus building with balconies overlooking a lawn and trees",
    "author": "xiaoxxww",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-concrete-building-with-balconies-and-trees--6zUtwBF_20",
    "originalSize": "1600x1067"
  },
  {
    "file": "academic-block.webp",
    "key": "academic-block",
    "original": "Modern building facade with reflective glass panels",
    "alt": "A close view of a modern facade of pale metal panels and glass fins against a clear sky",
    "author": "sgao",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-building-facade-with-reflective-glass-panels-edqArvm5kxU",
    "originalSize": "1600x1067"
  },
  {
    "file": "hostel-block.webp",
    "key": "hostel-block",
    "original": "a tall building with lots of windows and trees in front of it",
    "alt": "A tall residential block with brightly coloured window panels rising above a line of trees",
    "author": "benjaminelliott",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-tall-building-with-lots-of-windows-and-trees-in-front-of-it-JTkxk5AfsGk",
    "originalSize": "1600x1067"
  },
  {
    "file": "thejas-campus.webp",
    "key": "thejas-campus",
    "original": "University buildings are reflected in the water",
    "alt": "Brick university buildings with steep gables reflected in a still ornamental lake",
    "author": "zoshuacolah",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/university-buildings-are-reflected-in-the-water-SMOJPpQUEnE",
    "originalSize": "1600x1067"
  },
  {
    "file": "thejas-building.webp",
    "key": "thejas-building",
    "original": "landscape photography of gray concrete building",
    "alt": "Low concrete campus buildings with angular volumes under a pale, even sky",
    "author": "heysupersimi",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ",
    "originalSize": "1600x983"
  },
  {
    "file": "iim-a.webp",
    "key": "iim-a",
    "original": "Modern brick building facade with repeating window patterns",
    "alt": "A brick facade of projecting frames and deep-set windows arranged in a repeating grid",
    "author": "exoloomx",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-brick-building-facade-with-repeating-window-patterns-UB3OnMyaFuc",
    "originalSize": "1600x1073"
  },
  {
    "file": "hyd-metro.webp",
    "key": "hyd-metro",
    "original": "a train station with a train on the tracks",
    "alt": "A vaulted glass-and-steel canopy arching over railway platforms and tracks",
    "author": "hamburgmeinefreundin",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-train-station-with-a-train-on-the-tracks-xYWadxuqS5o",
    "originalSize": "1600x1067"
  },
  {
    "file": "hyd-metro-b.webp",
    "key": "hyd-metro-b",
    "original": "A London Underground train at a platform with a digital arrival sign",
    "alt": "A red-doored metro train waiting at an underground platform beneath an arrivals board",
    "author": "joeldevriend",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/london-underground-train-at-station-platform-qZ6if8WXl7E",
    "originalSize": "1600x1067"
  },
  {
    "file": "blr-metro.webp",
    "key": "blr-metro",
    "original": "Black and white elevated train on curved track with overpasses",
    "alt": "Black-and-white view of an elevated metro train rounding a curve on a concrete viaduct",
    "author": "cam_ballard",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/black-and-white-elevated-train-on-curved-track-with-overpasses-EhKNbU1E52g",
    "originalSize": "1600x1067"
  },
  {
    "file": "blr-metro-b.webp",
    "key": "blr-metro-b",
    "original": "A metro train traveling on an elevated concrete track above a dense city street",
    "alt": "A metro train crossing an elevated concrete track above a dense cluster of city rooftops",
    "author": "perksofdcity",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/metro-train-on-elevated-city-track-y5_mlrro9-I",
    "originalSize": "1600x1189"
  },
  {
    "file": "metro-cubbon.webp",
    "key": "metro-cubbon",
    "original": "Orange subway station interior with stairs and signs",
    "alt": "A subway concourse in vivid orange with a staircase, escalators and wayfinding signs",
    "author": "caipod",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/orange-subway-station-interior-with-stairs-and-signs-Rz9KzyIh88c",
    "originalSize": "1600x832"
  },
  {
    "file": "airport.webp",
    "key": "airport",
    "original": "Modern airport terminal with illuminated ceiling design",
    "alt": "A vast terminal ceiling of repeating honeycomb coffers glowing with light above the concourse",
    "author": "eprouzet",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-airport-terminal-with-illuminated-ceiling-design-NOBWh4g7ggM",
    "originalSize": "1600x1066"
  },
  {
    "file": "airport-b.webp",
    "key": "airport-b",
    "original": "Modern airport terminal interior with people walking and bright lights",
    "alt": "A bright airport departures hall with a sweeping slatted ceiling and rows of check-in desks",
    "author": "ep_petrus",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-airport-terminal-interior-with-people-walking-and-bright-lights-sfmbSDq6F9Y",
    "originalSize": "1600x901"
  },
  {
    "file": "kala-academy.webp",
    "key": "kala-academy",
    "original": "landscape photography of gray concrete building",
    "alt": "Grey concrete campus buildings with blocky, stepped volumes under an overcast sky",
    "author": "heysupersimi",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ",
    "originalSize": "1600x983"
  },
  {
    "file": "kala-academy-b.webp",
    "key": "kala-academy-b",
    "original": "Modern brutalist building with geometric facade details",
    "alt": "A brutalist concrete facade of projecting geometric boxes and deep shadows",
    "author": "insolitus",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-brutalist-building-with-geometric-facade-details-L1pwryldshI",
    "originalSize": "1600x1067"
  },
  {
    "file": "bharat-bhavan.webp",
    "key": "bharat-bhavan",
    "original": "Empty modern art gallery with concrete floors and white walls",
    "alt": "An empty contemporary gallery with polished concrete floors and white walls",
    "author": "justmejuliee",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/empty-modern-art-gallery-with-concrete-floors-and-white-walls-_KHZjL-92UM",
    "originalSize": "1600x1067"
  },
  {
    "file": "assembly.webp",
    "key": "assembly",
    "original": "Modernist building with water reflection under a cloudy sky",
    "alt": "A modernist pavilion of folded concrete planes beside a still reflecting pool, under a cloudy sky",
    "author": "justmejuliee",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modernist-building-with-water-reflection-under-a-cloudy-sky-0iRxzw_S6ZE",
    "originalSize": "1600x1067"
  },
  {
    "file": "chandigarh-museum.webp",
    "key": "chandigarh-museum",
    "original": "Modern museum building with curved glass roof",
    "alt": "A modern museum with a sweeping curved roof above pale walls, against a deep blue sky",
    "author": "lii_raw",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-museum-building-with-curved-glass-roof-LYiRyJDxMLc",
    "originalSize": "1600x1067"
  },
  {
    "file": "hampi.webp",
    "key": "hampi",
    "original": "Carved stone pillars supporting a heavy roof in an ancient temple structure",
    "alt": "Carved stone pillars and beams of an ancient temple hall, lit from the side",
    "author": "suhashanjar",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/stone-pillars-in-ancient-temple--UuPodA_sR8",
    "originalSize": "1600x1067"
  },
  {
    "file": "hampi-ornaments.webp",
    "key": "hampi-ornaments",
    "original": "A stone relief carving of a figure with an ornate headdress in a niche",
    "alt": "A weathered stone relief of a figure wearing an ornate headdress, set in a niche",
    "author": "suhashanjar",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/stone-relief-carving-of-figure-MBEAfACknMY",
    "originalSize": "1600x1067"
  },
  {
    "file": "vidhana.webp",
    "key": "vidhana",
    "original": "Ancient dome structure with ornate stonework and weathered facade",
    "alt": "A weathered stone temple dome with carved figures and a small tree growing from its top",
    "author": "zoshuacolah",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ancient-dome-structure-with-ornate-stonework-and-weathered-facade-uh0NS01BeU4",
    "originalSize": "1600x1068"
  },
  {
    "file": "vidhana-b.webp",
    "key": "vidhana-b",
    "original": "Ornate building illuminated at night with cars passing",
    "alt": "An ornate historic building lit up at night, with traffic passing in front",
    "author": "novaframes",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ornate-building-illuminated-at-night-with-cars-passing-caeUqJ4_cow",
    "originalSize": "1600x1064"
  },
  {
    "file": "rani-ki-vav.webp",
    "key": "rani-ki-vav",
    "original": "The geometric stone steps of Chand Baori stepwell in Rajasthan, India",
    "alt": "A dense geometry of triangular stone steps descending into Chand Baori stepwell, Rajasthan",
    "author": "mmmartin",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/chand-baori-stone-stepwell-in-rajasthan-VHzWuTFvCcQ",
    "originalSize": "1600x1067"
  },
  {
    "file": "rani-ki-vav-b.webp",
    "key": "rani-ki-vav-b",
    "original": "Ancient stone stepwell with a clear pool of water",
    "alt": "An ancient stone stepwell of overlapping stairways descending to a clear green pool",
    "author": "lensfables",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ancient-stone-stepwell-with-a-clear-pool-of-water-HBQ4gBW4qz8",
    "originalSize": "1600x1067"
  },
  {
    "file": "jantar.webp",
    "key": "jantar",
    "original": "Ancient stone observatory building with stairs and grass",
    "alt": "Ancient stone observatory structures with steps and grass under a bright sky",
    "author": "lukearam",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ancient-stone-observatory-building-with-stairs-and-grass-c7_urbZ8w-A",
    "originalSize": "1600x1068"
  },
  {
    "file": "jaali.webp",
    "key": "jaali",
    "original": "Intricate marble jali screen with geometric patterns backlit by bright daylight",
    "alt": "An intricately carved marble lattice screen set in a dark frame, backlit by daylight",
    "author": "iaamsiddharth",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/intricate-marble-jali-screen-with-patterns-hv5k08g6Slk",
    "originalSize": "1600x1067"
  },
  {
    "file": "golconda.webp",
    "key": "golconda",
    "original": "The stone ruins of Tughlaqabad Fort in Delhi with green vegetation and a distant city skyline",
    "alt": "Ruined stone walls of a hill fort spreading across green scrubland with a city skyline beyond",
    "author": "zoshuacolah",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/stone-ruins-of-tughlaqabad-fort-in-delhi-1B37d3HDAqk",
    "originalSize": "1600x811"
  },
  {
    "file": "golconda-b.webp",
    "key": "golconda-b",
    "original": "People walking through a stone archway at the historic Daulatabad Fort in Maharashtra",
    "alt": "Visitors walking through a weathered stone archway into a historic fort",
    "author": "zoshuacolah",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/people-walking-through-daulatabad-fort-gateway-A41HGdDLeUw",
    "originalSize": "1600x901"
  },
  {
    "file": "hussain-sagar.webp",
    "key": "hussain-sagar",
    "original": "City skyline across the water at sunset",
    "alt": "A city skyline seen across calm water at golden sunset",
    "author": "dannyshives",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/city-skyline-across-the-water-at-sunset-HNaDx7K1Eew",
    "originalSize": "1600x1200"
  },
  {
    "file": "hussain-buddha.webp",
    "key": "hussain-buddha",
    "original": "A large stone Buddha statue sitting on a circular platform in the middle of a lake",
    "alt": "A large stone Buddha statue seated on a circular platform in the middle of a misty lake",
    "author": "iamwanderingkhan",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/stone-buddha-statue-on-lake-2kzW3pya8UM",
    "originalSize": "1600x1067"
  },
  {
    "file": "charminar.webp",
    "key": "charminar",
    "original": "The Charminar monument with four ornate minarets against a cloudy sky in Hyderabad",
    "alt": "The granite arches and four minarets of the Charminar in Hyderabad against a cloudy sky",
    "author": "mrcoolhitman",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/charminar-monument-in-hyderabad-hpiF_RVROwc",
    "originalSize": "1600x1200"
  },
  {
    "file": "ashram.webp",
    "key": "ashram",
    "original": "Historic thatched-roof house with white walls and green lawn",
    "alt": "A whitewashed house with a deep thatched roof and a green lawn",
    "author": "buduczki",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/historic-thatched-roof-house-with-white-walls-and-green-lawn-5EsfRpw9iSY",
    "originalSize": "1600x1065"
  },
  {
    "file": "ashram-b.webp",
    "key": "ashram-b",
    "original": "black and gray 2-storey house",
    "alt": "A two-storey half-timbered heritage house with a grey gabled roof",
    "author": "flovayn",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/black-and-gray-2-storey-house-awBsXJlakXk",
    "originalSize": "1600x1067"
  },
  {
    "file": "patwon.webp",
    "key": "patwon",
    "original": "Ornate sandstone building with intricate carvings under blue sky",
    "alt": "An ornate golden-sandstone haveli facade covered in carved balconies, under a clear sky",
    "author": "armastus",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/ornate-sandstone-building-with-intricate-carvings-under-blue-sky-9CH8eyqlYgE",
    "originalSize": "1600x1067"
  },
  {
    "file": "khazanchi.webp",
    "key": "khazanchi",
    "original": "an old building with a stone wall in front of it",
    "alt": "A weathered old courtyard haveli with carved balconies behind a stone wall",
    "author": "vikramudaipur",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/an-old-building-with-a-stone-wall-in-front-of-it-zGHL-8P3OZM",
    "originalSize": "1600x900"
  },
  {
    "file": "courtyard.webp",
    "key": "courtyard",
    "original": "An ancient stone temple courtyard with a colonnade and a person in pink",
    "alt": "A sunlit stone temple courtyard ringed by carved colonnades, with a visitor in pink",
    "author": "suhashanjar",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/stone-temple-courtyard-with-colonnade-coByLsvNHvw",
    "originalSize": "1600x1067"
  },
  {
    "file": "banyan.webp",
    "key": "banyan",
    "original": "a very large tree with very long roots",
    "alt": "The dense curtain of hanging aerial roots and trunks of an enormous old tree",
    "author": "simonedna",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-very-large-tree-with-very-long-roots-rnNt1y4kMiE",
    "originalSize": "1600x1067"
  },
  {
    "file": "solar.webp",
    "key": "solar",
    "original": "Modern building exterior with many windows and solar panels",
    "alt": "Rows of solar panels mounted across the rooftop of a modern building",
    "author": "ledc",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-building-exterior-with-many-windows-and-solar-panels-7jBRloLPGt4",
    "originalSize": "1600x1067"
  },
  {
    "file": "stadium.webp",
    "key": "stadium",
    "original": "Empty cricket stadium with blue seats and green field",
    "alt": "An empty cricket stadium with sweeping blue stands around a green oval field",
    "author": "zoshuacolah",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/empty-cricket-stadium-with-blue-seats-and-green-field-C9DZFvVu1jg",
    "originalSize": "1600x938"
  },
  {
    "file": "stadium-b.webp",
    "key": "stadium-b",
    "original": "Modern stadium architecture against a twilight sky",
    "alt": "A modern stadium with curving white roof trusses lit against a twilight sky",
    "author": "jasont378",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-stadium-architecture-against-a-twilight-sky-QuT1R8FbQCw",
    "originalSize": "1600x1205"
  },
  {
    "file": "sea-link.webp",
    "key": "sea-link",
    "original": "Modern cable-stayed bridge spans blue water with distant mountains",
    "alt": "A cable-stayed bridge stretching across bright blue water towards distant mountains",
    "author": "mis_hik",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-cable-stayed-bridge-spans-blue-water-with-distant-mountains-WIPXtMBzaSM",
    "originalSize": "1600x900"
  },
  {
    "file": "weaver.webp",
    "key": "weaver",
    "original": "A man with a mustache weaving a patterned textile on a wooden loom",
    "alt": "A weaver seated at a wooden handloom, working a blue-and-white patterned textile",
    "author": "apek20",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/man-weaving-textile-on-wooden-loom-BaoQqcXusxE",
    "originalSize": "1600x900"
  },
  {
    "file": "weaver-b.webp",
    "key": "weaver-b",
    "original": "A person weaving orange fabric on a traditional wooden loom with colorful threads",
    "alt": "A craftsperson weaving vivid orange fabric on a traditional wooden loom with coloured threads",
    "author": "soham1991",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/person-weaving-orange-fabric-on-loom-9ULY3BnMCWI",
    "originalSize": "1600x1067"
  },
  {
    "file": "stone-carver.webp",
    "key": "stone-carver",
    "original": "A man carves stone in an outdoor setting",
    "alt": "A stone carver at work outdoors, shaping a block with hand tools",
    "author": "wietsej",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-man-carves-stone-in-an-outdoor-setting-9CjUvDCTpJk",
    "originalSize": "1600x1067"
  },
  {
    "file": "pottery.webp",
    "key": "pottery",
    "original": "Hands shaping clay on a pottery wheel",
    "alt": "Clay-covered hands shaping a pot on a spinning potter's wheel",
    "author": "tuan0_12",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/hands-shaping-clay-on-a-pottery-wheel-_fxvuMucGDs",
    "originalSize": "1600x1067"
  },
  {
    "file": "bamboo.webp",
    "key": "bamboo",
    "original": "a pile of bamboo baskets sitting on top of a street",
    "alt": "A stack of woven bamboo baskets and trays in different sizes",
    "author": "gurthb",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-pile-of-bamboo-baskets-sitting-on-top-of-a-street-5sijKMXOXQ4",
    "originalSize": "1600x985"
  },
  {
    "file": "terracotta.webp",
    "key": "terracotta",
    "original": "Row of small clay pots and artwork in window",
    "alt": "A row of small terracotta pots and painted folk artwork displayed in a window",
    "author": "yasinonus",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/row-of-small-clay-pots-and-artwork-in-window-_YGE01gq7Aw",
    "originalSize": "1600x1067"
  },
  {
    "file": "school-kids.webp",
    "key": "school-kids",
    "original": "a group of young children sitting in a classroom",
    "alt": "Schoolchildren in blue uniforms sitting attentively at their desks in a classroom",
    "author": "swastikarora",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-group-of-young-children-sitting-in-a-classroom-nFx5TuNxz64",
    "originalSize": "1600x900"
  },
  {
    "file": "classroom.webp",
    "key": "classroom",
    "original": "Empty classroom with desks and chairs by windows",
    "alt": "An empty classroom with rows of wooden desks and chairs beside tall windows",
    "author": "yanahd",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/empty-classroom-with-desks-and-chairs-by-windows-rkH8YVmjQ4w",
    "originalSize": "1600x1067"
  },
  {
    "file": "campus-idukki.webp",
    "key": "campus-idukki",
    "original": "A green campus with buildings and a mountain in the background",
    "alt": "A green campus of low buildings with a mountain rising behind it under a cloudy sky",
    "author": "zihao_wang",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-green-campus-with-buildings-and-a-mountain-in-the-background-yN9j3oyBXRE",
    "originalSize": "1600x800"
  },
  {
    "file": "campus-delhi.webp",
    "key": "campus-delhi",
    "original": "University College building with stone towers and arched windows in Toronto",
    "alt": "A collegiate stone building with towers and arched windows beside a paved quadrangle",
    "author": "bellevasiliki",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/university-college-building-in-toronto-aAZCHoUUOUY",
    "originalSize": "1600x1067"
  },
  {
    "file": "tiled-roof.webp",
    "key": "tiled-roof",
    "original": "Traditional tiled roofs on old buildings withering vines",
    "alt": "Overlapping dark tiled roofs on old whitewashed buildings, one frame edged with climbing vines",
    "author": "starsang",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/traditional-tiled-roofs-on-old-buildings-withering-vines-kVu8OjzrhTc",
    "originalSize": "1600x1067"
  },
  {
    "file": "tiled-roof-b.webp",
    "key": "tiled-roof-b",
    "original": "Red-roofed village houses blend into a lush, mountainous landscape",
    "alt": "Red-tiled roofs of village houses scattered across a lush green mountainside",
    "author": "almahphotos",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/red-roofed-village-houses-blend-into-a-lush-mountainous-landscape-kAUjbeqvNAA",
    "originalSize": "1600x1067"
  },
  {
    "file": "lake.webp",
    "key": "lake",
    "original": "Fountains spray water in a lake with trees and buildings",
    "alt": "Fountains playing in a city lake ringed by trees and apartment blocks",
    "author": "seandogjani",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/fountains-spray-water-in-a-lake-with-trees-and-buildings-IyaY4rxLAig",
    "originalSize": "1600x1067"
  },
  {
    "file": "lake-b.webp",
    "key": "lake-b",
    "original": "silhouette of trees and body of water in sunrise background",
    "alt": "Still water reflecting silhouetted trees in the mist at sunrise",
    "author": "agregoire",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/silhouette-of-trees-and-body-of-water-in-sunrise-background-w-EAWnIgoM0",
    "originalSize": "1600x1200"
  },
  {
    "file": "monsoon.webp",
    "key": "monsoon",
    "original": "person walking on street and holding umbrella while raining with vehicle nearby",
    "alt": "A person with an umbrella crossing a rain-soaked street at dusk, car lights blurred behind",
    "author": "osmanrana",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/person-walking-on-street-and-holding-umbrella-while-raining-with-vehicle-nearby-GXEZuWo5m4I",
    "originalSize": "1600x1067"
  },
  {
    "file": "workers.webp",
    "key": "workers",
    "original": "Construction worker inspects rebar on a building site",
    "alt": "A worker in a hard hat and hi-vis vest inspecting steel reinforcement mesh at a building site",
    "author": "trfotos",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/construction-worker-inspects-rebar-on-a-building-site-dSjrv4w1g1Q",
    "originalSize": "1600x1063"
  },
  {
    "file": "workers-b.webp",
    "key": "workers-b",
    "original": "a group of construction workers working on a construction site",
    "alt": "A team of construction workers in hard hats and hi-vis vests working around a concrete footing",
    "author": "sfkopstein",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-group-of-construction-workers-working-on-a-construction-site-YoQjyA44DL4",
    "originalSize": "1600x1067"
  },
  {
    "file": "bus-station.webp",
    "key": "bus-station",
    "original": "Modern bus station with a parked bus and waiting passengers",
    "alt": "A modern bus station with a sweeping glass canopy over the stands and a city bus at the kerb",
    "author": "fonsheijnsbroek_amsterdam_photos",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-bus-station-with-a-parked-bus-and-waiting-passengers-ZkHSIl_0Oek",
    "originalSize": "1600x1202"
  },
  {
    "file": "rail-station.webp",
    "key": "rail-station",
    "original": "Empty train station platform with tracks and overhead structure",
    "alt": "An empty, sunlit railway platform with tracks running beneath an arched steel canopy",
    "author": "kaciwwicak",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/empty-train-station-platform-with-tracks-and-overhead-structure-tr3NsNf7e7o",
    "originalSize": "1600x1068"
  },
  {
    "file": "hospital.webp",
    "key": "hospital",
    "original": "Modern hospital building with large windows and tall windows",
    "alt": "A modern multi-storey hospital building with bands of windows behind leafy branches",
    "author": "ledc",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/modern-hospital-building-with-large-windows-and-tall-windows-RYGYueour3Q",
    "originalSize": "1600x1067"
  },
  {
    "file": "library-kannur.webp",
    "key": "library-kannur",
    "original": "a building with a sign that reads public library",
    "alt": "The pediment of a classical building lettered PUBLIC LIBRARY in carved capitals, against a clear sky",
    "author": "chris_robert",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "sourcePage": "https://unsplash.com/photos/a-building-with-a-sign-that-reads-public-library-E933tEDII1k",
    "originalSize": "1600x1124"
  }
];
