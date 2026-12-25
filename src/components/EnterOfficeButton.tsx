"use client";
import { privateOffice } from "@/data/properties";
import { useInquiry, type Interest } from "./InquiryContext";

export function EnterOfficeButton({ interest = "General inquiry", className = "" }: { interest?: Interest; className?: string }) {
  const { enterOffice } = useInquiry();
  return <button className={`btn ${className}`} onClick={() => enterOffice({ interest })}>{privateOffice.cta}</button>;
}
