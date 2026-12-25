import * as L from "lucide-react";

/** Line icons for every amenity, looked up by its name in properties.ts. */
const icons: Record<string, L.LucideIcon> = {
  "Private gated community": L.DoorClosed, "Security around the clock": L.ShieldCheck, "Walking trails across the estate": L.Footprints, "Tree-lined avenues": L.TreePine, "Peacock trail": L.Feather,
  "EV charging station": L.PlugZap, "Renewable energy": L.Sun, "Rainwater harvesting": L.CloudRain, "Central facility management": L.Wrench,
  "Landscape parks": L.Trees, "Jogging and cycling track": L.Bike, "Children's play area": L.ToyBrick, "Seniors' corner": L.Armchair, "Meditation zone": L.Flower2, "Water bodies and fountains": L.Waves,
  "Horse ranch": L.Fence, "Lake view": L.Waves, "Luxury camping": L.Tent, "Air-conditioned rooms": L.BedDouble, "Holistic wellness": L.Flower2, "Fishing and grilling": L.Fish, "Stargazing": L.Telescope,
  "Local culinary experiences": L.CookingPot, "Petting zoo": L.Rabbit, "Kids' hobby clubs": L.Palette, "Herbs, rose beds and orchards": L.Rose, "Open-air movie screenings": L.Projector, "Farm weddings": L.Heart,
  "A grand banquet space": L.Wine, "Sustainable and eco-conscious": L.Leaf,
  "Earthing": L.Footprints, "Meditation": L.Flower2, "Yoga": L.PersonStanding, "Forest bathing": L.TreePine, "Pottery": L.Amphora, "Massage": L.HandHeart, "Planting": L.Sprout, "Animal therapy": L.Rabbit,
};

export function AmenityIcon({ name, size = 30 }: { name: string; size?: number }) {
  const I = icons[name] ?? L.Leaf;
  return <I size={size} strokeWidth={1.1} aria-hidden className="shrink-0 text-gold" />;
}
