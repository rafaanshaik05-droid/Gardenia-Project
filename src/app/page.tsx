import { Hero } from "@/components/Hero";
import { Partnership } from "@/components/Partnership";
import { ResortGallery } from "@/components/Frames";
import { ClubHouse, CommunityAmenities, Experiences, GardeniaSection, HamletAmenities, Homes, Location, OrchardSection, Pillars, ResortIntro, Services } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Partnership />
      {/* The resort */}
      <ResortIntro />
      <ResortGallery />
      <HamletAmenities />
      <Experiences />
      {/* What is for sale */}
      <GardeniaSection />
      <Homes />
      <OrchardSection />
      <Pillars />
      {/* Living there */}
      <Services />
      <CommunityAmenities />
      <ClubHouse />
      <Location />
    </>
  );
}
