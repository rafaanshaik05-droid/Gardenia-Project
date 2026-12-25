import { resortNextDoor } from "@/data/properties";

/** Small print: the membership is never part of a purchase. */
export function MembershipNotice({ className = "" }: { className?: string }) {
  return <p className={`fine-note ${className}`}>*{resortNextDoor.membershipNote}</p>;
}
