const links = [
  ["residences", "The villas"],
  ["floor-plans", "Floor plans"],
  ["amenities", "Amenities"],
  ["services", "Services"],
  ["club-house", "Club house"],
  ["resort-next-door", "The resort"],
  ["location", "Location"],
  ["ownership", "Ownership"],
  ["invitation", "Invitation"],
] as const;

export function GardeniaNav() {
  return (
    <nav className="subnav" aria-label="The Gardenia sections">
      <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-6 md:px-16">
        {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
    </nav>
  );
}
