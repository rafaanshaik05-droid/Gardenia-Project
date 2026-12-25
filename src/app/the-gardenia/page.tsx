import { GardeniaHero, GardeniaBody } from "@/components/GardeniaSections";

export const metadata = {
  title: "The Gardenia | Private Serviced Villas | Lifestyle Group",
  description: "A limited number of private serviced villas near Hyderabad, by invitation only, with privileged access to the Resort Next Door through a separate yearly membership.",
};

export default function Page() {
  return (
    <>
      <GardeniaHero />
      <GardeniaBody />
    </>
  );
}
