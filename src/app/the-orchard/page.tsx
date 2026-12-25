import { OrchardSection } from "@/components/Sections";
import { QuoteBand } from "@/components/QuoteBand";
import { SectionHead } from "@/components/SectionHead";

export const metadata = {
  title: "The Orchard | Estate Plots | Lifestyle Group",
  description: "A limited number of estate plots from 500 to 4,000 sq. yds. near Hyderabad. Your land. Your vision. Composed for you alone.",
};

export default function Page() {
  return (
    <div className="pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <SectionHead title="The" accent="Orchard" punch="Your land. Your light. Your own time.">
          Room to breathe, on land of your own.
        </SectionHead>
      </div>
      <OrchardSection intro={false} />
      <QuoteBand image="/images/r-fence.jpg" alt="White ranch fence and riding track" line="Ride horses. Fish the lake. Unwind by the water." cite="Resort Next Door, by yearly membership" shot />
    </div>
  );
}
