import { company, orchard, gardenia, resortNextDoor, privateOffice } from "@/data/properties";

const list = (xs: readonly string[]) => xs.map((x) => `- ${x}`).join("\n");

const orchardBlock = () => `## ${orchard.name}

**Type:** ${orchard.kind}
**Plot range:** ${orchard.sizeRange} ${orchard.unit}

${orchard.summary}

${orchard.bespoke}`;

const membership = () => `**Important:** ${resortNextDoor.membershipNote}`;

const resortBlock = (full: boolean) => `## ${resortNextDoor.name} (the heart of the retreat)

${resortNextDoor.privilege}

${resortNextDoor.summary}

${membership()}
${
  full
    ? `
${resortNextDoor.groups
  .map((g) => `### ${g.title}${g.tag ? ` (${g.tag})` : ""}\n${list(g.items)}`)
  .join("\n\n")}

### Amenities at The Hamlet (the resort, open now: ${resortNextDoor.siteUrl})
${list(resortNextDoor.amenities)}

### Wellness at The Hamlet
${list(resortNextDoor.wellness)}

### Seen in the resort film
${list(resortNextDoor.film.shows)}`
    : ""
}`;

const gardeniaSummary = () => `## ${gardenia.name}

**Type:** ${gardenia.kind}
**Access:** ${gardenia.access}
**Location:** ${gardenia.location.place}

${gardenia.summary} ${gardenia.tagline}

${gardenia.quote}`;

const gardeniaFull = () => `${gardeniaSummary()}

${resortBlock(true)}

## The villa
${gardenia.villa.map((v) => `- **${v.title}:** ${v.body}`).join("\n")}

## Floor plans and elevations
All five layouts are two-suite villas with a private swimming pool. Plans A1 and A2 mirror each other: A1 faces east, A2 faces west.
${gardenia.plans.map((p) => `### ${p.name}${p.facing ? ` (${p.facing.toLowerCase()})` : ""}\n${list(p.rooms)}${p.site ? "\n- Site plan available" : ""}`).join("\n\n")}

Plans, site plans and ${gardenia.elevations.length} elevation renders (artist's impressions) are shown on the website.

## Concierge and services
${gardenia.services.map((s) => `- **${s.title}:** ${s.body}`).join("\n")}
${gardenia.servicesNote}

## Community amenities (planned, subject to final design)
${list(gardenia.amenities)}

## Wellness and leisure at the club house
${list(gardenia.clubhouse)}

## Investment and ownership benefits
${gardenia.benefits.map((b) => `- **${b.title}:** ${b.body}`).join("\n")}

## Location
${gardenia.location.summary}
Map notes: ${gardenia.location.mapNotes.join("; ")}.

## ${gardenia.contact.invitation}
${gardenia.contact.body}
- Phone: ${gardenia.contact.phones.join(", ")}
- Email: ${gardenia.contact.email}

${gardenia.closing} ${gardenia.closingBody}`;

const contactBlock = () => `## ${privateOffice.name}

${privateOffice.description}

Inquiry form: ${company.siteUrl}/#private-office`;

const head = (title?: string) => `# ${title ?? company.name}\n\n> ${company.positioning}\n`;

const pages: Record<string, () => string> = {
  home: () =>
    [head(), `${company.name} offers estate plots and private serviced villas beside a resort that is already open. ${company.essence}`, orchardBlock(), gardeniaSummary(), resortBlock(false), contactBlock()].join("\n\n"),
  [orchard.slug]: () => [head(`${orchard.name} by ${company.name}`), orchardBlock(), contactBlock()].join("\n\n"),
  [gardenia.slug]: () => [head(`${gardenia.name} by ${company.name}`), gardeniaFull(), contactBlock()].join("\n\n"),
};

export function renderMarkdown(slug: string): string | null {
  const build = pages[slug];
  return build ? build().trim() + "\n" : null;
}
