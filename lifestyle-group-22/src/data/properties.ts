/**
 * Single source of truth: the human UI and the AI-agent Markdown routes
 * both read from this file. Edit copy here only.
 */
export const company = {
  name: "Lifestyle Group",
  positioning: "Estate plots and private serviced villas in a quiet valley near Hyderabad, beside a resort that is already open.",
  headline: "A private wellness retreat, for the few who live unhurried.",
  essence: "Forest, stillness and quiet service, a short drive from the city.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lifestylegroup.example",
} as const;

export const orchard = {
  slug: "the-orchard",
  path: "/the-orchard",
  name: "The Orchard",
  kind: "Estate Plots",
  summary:
    "A limited number of estate plots from 500 to 4,000 sq. yds., set among green and quiet.",
  sizeRange: "500 to 4,000",
  unit: "sq. yds.",
  bespoke: "Your land. Your vision. Composed for you alone.",
} as const;

export const gardenia = {
  slug: "the-gardenia",
  path: "/the-gardenia",
  name: "The Gardenia",
  kind: "Private Serviced Villas",
  access: "By invitation only",
  summary:
    "A limited number of turnkey private villas, fully serviced, so you only ever arrive and rest.",
  tagline: "Private. Personal. Perfect.",
  quote: "Beyond ownership lies a lifestyle curated exclusively for you.",
  closing: "Find your space where luxury meets serenity.",
  closingBody:
    "Every villa is crafted for comfort, privacy, and timeless living. With Resort Next Door it is also connected to everything that matters.",
  villa: [
    { title: "Architectural Brilliance", body: "Contemporary tropical design with open layouts, private plunge pools, and panoramic decks." },
    { title: "Smart Living", body: "Home automation for lighting, climate, entertainment, and security. Working towards creating a NetZero Sustainable Community." },
    { title: "Premium Interiors", body: "Bespoke furniture, designer lighting, and floor-to-ceiling glass framing nature views." },
  ],
  services: [
    { title: "Personal Concierge", image: "/images/concierge.jpg", body: "The concierge team manages every detail, from airport transfers to personal chef dinners, ensuring that every moment at The Gardenia feels effortless." },
    { title: "Housekeeping & Linen", image: "/images/housekeeping.jpg", body: "Your home is maintained even when you are away." },
    { title: "Hire a Chef", image: "/images/chef.jpg", body: "Hire a personal chef to host a party for your guests at your villa." },
  ],
  servicesNote: "The above services at the Private Serviced Residences are offered through a paid annual membership, renewable each year.",
  clubhouse: [
    "Infinity pool with horizon views",
    "Cigar lounge",
    "On-demand curated wine tasting sessions",
    "Convenient gym access",
    "Outdoor amphitheatre for intimate concerts",
    "Spa pavilion with nature-inspired treatments",
  ],
  benefits: [
    { title: "Exclusivity", body: "A limited release, offered by invitation only." },
    { title: "Personal use, or rental", body: "Personal use plus an optional rental management program." },
    { title: "Premium upkeep", body: "Premium upkeep and capital appreciation potential." },
    { title: "Resident privileges", body: "Exclusive resident privileges, including curated lifestyle experiences." },
  ],
  /** Community amenities, as chosen by Rafaan. */
  amenities: [
    "Private gated community", "Security around the clock", "Landscape parks", "Walking trails across the estate", "Tree-lined avenues",
    "Peacock trail", "Jogging and cycling track", "Children's play area", "Seniors' corner", "Meditation zone",
    "Water bodies and fountains", "EV charging station", "Renewable energy", "Rainwater harvesting", "Central facility management",
  ],
  plans: [
    { id: "a1", name: "Plan A1", facing: "East facing", image: "/images/plan-a1.jpg", site: null,
      rooms: ["Living room", "Kitchen and dining", "Royal Suite and Signature Suite, each with a bathroom", "A planted court beside each bathroom", "Swimming pool and sun deck", "Fire pit in the garden"] },
    { id: "a2", name: "Plan A2", facing: "West facing", image: "/images/plan-a2.jpg", site: null,
      rooms: ["Living room", "Kitchen and dining", "Royal Suite and Signature Suite, each with a bathroom", "A planted court beside each bathroom", "Swimming pool and sun deck", "Fire pit in the garden"] },
    { id: "b", name: "Plan B", facing: null, image: "/images/plan-b.jpg", site: "/images/site-b.jpg",
      rooms: ["Circular forecourt and entry foyer", "Living and dining with kitchenette", "Two suites, each with a bath and garden court", "Swimming pool", "Buggy provided"] },
    { id: "c", name: "Plan C", facing: null, image: "/images/plan-c.jpg", site: null,
      rooms: ["Two suites with baths opening to a garden court", "Central swimming pool", "Living and dining with pantry", "Buggy provided"] },
    { id: "d", name: "Plan D", facing: null, image: "/images/plan-d.jpg", site: null,
      rooms: ["Entry foyer and kitchenette", "Living and dining", "Two suites, each with a bath", "Backyard and swimming pool", "Buggy provided"] },
  ],
  /** Pictures by plan; the Elevations carousel shows a plan once it has pictures here.
   *  render-01 to render-04 show the earlier Plan A, which A1 and A2 replaced, so they are not listed. */
  elevations: [
    { plan: "a1", src: "/images/view-pool-terrace.jpg", alt: "Pool terrace beside the two suites" },
    { plan: "a1", src: "/images/hero-garden.jpg", alt: "Open villa, with a stone garden path leading through the living room to the pool" },
    { plan: "a1", src: "/images/view-entrance.jpg", alt: "Villa entrance, with a stone path to a timber door" },
    { plan: "a1", src: "/images/view-from-above.jpg", alt: "Villa from above without its roof, showing two suites, the living and dining rooms, the pool and the garden" },
    { plan: "a2", src: "/images/a2-pool-terrace.jpg", alt: "Pool terrace beside the two suites" },
    { plan: "a2", src: "/images/a2-open-villa.jpg", alt: "Open villa, with a stone garden path leading through the living room to the pool" },
    { plan: "a2", src: "/images/a2-entrance.jpg", alt: "Villa entrance, with a stone path to a timber door" },
    { plan: "b", src: "/images/render-05.jpg", alt: "Pool deck from above, with flat-roofed wings" },
    { plan: "b", src: "/images/render-06.jpg", alt: "Pool side, with flat-roofed wings" },
    { plan: "b", src: "/images/render-07.jpg", alt: "Straight-on view, with flat-roofed wings" },
    { plan: "b", src: "/images/render-08.jpg", alt: "Garden corner, with flat-roofed wings" },
    { plan: "b", src: "/images/render-09.jpg", alt: "Pool deck from above, with pitched-roof wings" },
    { plan: "b", src: "/images/render-10.jpg", alt: "Pool side, with pitched-roof wings" },
    { plan: "c", src: "/images/render-11.jpg", alt: "Pool courtyard between the two blocks" },
    { plan: "c", src: "/images/render-12.jpg", alt: "Pool beside the glass doors, with a slatted garden screen" },
    { plan: "d", src: "/images/render-hero.jpg", alt: "Pool corner, with the terrace behind" },
  ],
  location: {
    place: "The Gardenia, Hyderabad, Telangana",
    summary:
      "20 minutes from Mokila, Hyderabad's luxury residential zone, and 45 minutes from Neopolis, the upcoming business hub.",
    mapNotes: ["Proposed Regional Ring Road", "Proposed 150 ft. road connecting to ORR and RRR"],
  },
  contact: {
    desk: "Private Client Relations Desk",
    invitation: "Invitation: Your Private World Awaits",
    body: "Contact our Private Client Relations Desk to schedule a personalized viewing or stay experience.",
    phones: ["+91 87903 86666", "+91 90002 52745"],
    email: "info@thehamlet.club",
  },
} as const;

export const resortNextDoor = {
  name: "Resort Next Door",
  usp: "The Resort Next Door is the heart of The Gardenia: a working wellness resort beside your residence.",
  privilege: "The Gardenia Residents' Privilege: VIP resort access at special prices.",
  summary:
    "As a resident of The Gardenia, you gain privileged access to the Resort Next Door: forest bathing, guided mindfulness, private yoga and meditation, farm-to-table dining and unhurried days outdoors, at subsidised pricing with a yearly membership.",
  membershipTitle: "Membership is separate",
  membershipNote:
    "The horse ranch, the lake and the Resort Next Door come with a separate yearly membership.",
  groups: [
    { id: "curated", title: "Mind & body", tag: "", image: "/images/r-buddha.jpg",
      items: ["Forest bathing and guided mindfulness walks", "Animal therapy with gentle companions", "Private yoga, meditation and forest bathing"] },
    { id: "culinary", title: "Culinary & Cultural", tag: "On demand", image: "/images/r-dinner.jpg",
      items: ["Farm-to-table dining and organic garden walks", "Bespoke wine tastings, bonfire dinners and cooking sessions", "Craft workshops, pottery circles and cultural storytelling"] },
    { id: "outdoor", title: "Outdoor adventures", tag: "", image: "/images/r-fishing.jpg",
      items: ["A graceful ride along idyllic farm trails", "Fishing on the deck at the lake front", "Cycling, buggy rides and nature hikes"] },
    { id: "family", title: "Family & social", tag: "", image: "/images/r-geese.jpg",
      items: ["Nature hunts, animal feeding and a pet zoo", "Stargazing and board games", "Customised offsites, wellness retreats and private events"] },
  ],
  siteUrl: "https://www.thehamlet.club/",
  /** Facts from thehamlet.club, read on 24 Dec 2026. */
  amenities: ["Horse ranch", "Lake view", "Luxury camping", "Air-conditioned rooms", "Holistic wellness", "Fishing and grilling", "Stargazing", "Local culinary experiences", "Petting zoo", "Kids' hobby clubs", "Herbs, rose beds and orchards", "Open-air movie screenings", "Farm weddings", "A grand banquet space", "Sustainable and eco-conscious"],
  wellness: ["Earthing", "Meditation", "Yoga", "Forest bathing", "Pottery", "Massage", "Planting", "Animal therapy"],
  highlights: [
    { src: "/images/resort-1-sign.jpg", alt: "The Hamlet sign on the lawn", label: "" },
    { src: "/images/resort-riding-vibrant.jpg", alt: "Two riders on a bay horse by the restaurant", label: "Horse riding" },
    { src: "/images/resort-fishing-vibrant.jpg", alt: "Landing a fish at the lake", label: "Fishing" },
    { src: "/images/resort-kitchen-vibrant.jpg", alt: "Chefs cooking over an open flame at the live kitchen", label: "Live kitchen" },
    { src: "/images/resort-petting-zoo-vibrant.jpg", alt: "A child feeding a rabbit at the petting zoo", label: "Petting zoo" },
    { src: "/images/resort-gardening-vibrant.jpg", alt: "A family picking greens in the garden", label: "Gardening" },
  ],
  photos: [
    { src: "/images/r-lakeside.jpg", alt: "Lantern-lit tables beside the lake" },
    { src: "/images/r-track.jpg", alt: "Riding track along the white ranch fence" },
    { src: "/images/r-fishing.jpg", alt: "Friends fishing from the deck on the lake" },
    { src: "/images/r-tent-room.jpg", alt: "Inside a glamping tent" },
    { src: "/images/r-rider.jpg", alt: "Rider on a bay horse at sunset" },
    { src: "/images/r-terrace.jpg", alt: "Lake terrace at sunset" },
    { src: "/images/r-fountain.jpg", alt: "Lake and fountain framed by trees" },
    { src: "/images/r-hammock.jpg", alt: "Hammock between two lantern trees" },
    { src: "/images/r-grill.jpg", alt: "Grilling beside the lake at dusk" },
    { src: "/images/r-lake-sunset.jpg", alt: "Sunset over the lake" },
    { src: "/images/r-room.jpg", alt: "Resort room with a four-poster bed" },
    { src: "/images/r-tents.jpg", alt: "Glamping tents glowing under the stars" },
    { src: "/images/r-buddha.jpg", alt: "Flowers and candles by the restaurant" },
    { src: "/images/r-pavilion.jpg", alt: "Stone path to the pavilion in morning sun" },
    { src: "/images/r-pond-tent.jpg", alt: "Glamping tent beside the lily pond" },
    { src: "/images/r-lily.jpg", alt: "Water lilies on the pond" },
    { src: "/images/r-dinner.jpg", alt: "Dinner by the lake at dusk" },
  ],
  film: {
    src: "/video/resort-next-door.mp4",
    poster: "/images/poster-resort.jpg",
    caption: "A look at the resort",
    shows: ["Premium rooms", "Glamping tents", "Horse riding", "Adventure camping", "Corporate outbound programme", "Team-building activities", "Waterfront wedding concept"],
  },
} as const;

export const privateOffice = {
  name: "Request an invitation",
  cta: "Request an invitation",
  description:
    "A limited number of estate plots and private serviced villas are offered by invitation only. Leave your details and our team will be in touch, discreetly.",
} as const;
