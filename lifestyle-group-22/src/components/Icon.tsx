const paths = {
  key: <><circle cx="8" cy="8" r="4.5" /><path d="m11.2 11.2 9 9M17 17l2.5-2.5M14.5 14.5 16.5 12.5" /></>,
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.8V20h13V9.8M10 20v-5.5h4V20" /></>,
  leaf: <><path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15Z" /><path d="M4 21 14 10" /></>,
  star: <path d="M12 3c.6 5.2 3.8 8.4 9 9-5.2.6-8.4 3.8-9 9-.6-5.2-3.8-8.4-9-9 5.2-.6 8.4-3.8 9-9Z" />,
  water: <path d="M3 8c2.2-2 4-2 6 0s3.8 2 6 0 4-2 6 0M3 13c2.2-2 4-2 6 0s3.8 2 6 0 4-2 6 0M3 18c2.2-2 4-2 6 0s3.8 2 6 0 4-2 6 0" />,
  lounge: <><path d="M4 11V7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5V11" /><path d="M3 11h3v4h12v-4h3v7H3zM6 18v2M18 18v2" /></>,
  wine: <><path d="M7 3h10c.6 6-1.4 9.5-5 9.5S6.4 9 7 3ZM12 12.5V21M8 21h8M7.2 7.5h9.6" /></>,
  gym: <path d="M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10M2 12h2M20 12h2" />,
  stage: <path d="M3 19c0-6 4-10 9-10s9 4 9 10M7 19c0-3.5 2.2-6 5-6s5 2.5 5 6M2 19h20M12 5V3" />,
  spa: <><path d="M12 20c-5 0-9-3-9-8 3.5 0 6.5 1.5 9 5 2.5-3.5 5.5-5 9-5 0 5-4 8-9 8Z" /><path d="M12 17c-3-4-3-9 0-13 3 4 3 9 0 13Z" /></>,
} as const;
export type IconName = keyof typeof paths;

export function Icon({ name, size = 38 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-gold">{paths[name]}</svg>;
}
