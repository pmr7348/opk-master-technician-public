import type { ReactNode, SVGProps } from "react";

export type OpkIconName = "back" | "close" | "camera" | "check" | "pin" | "calendar" | "door" | "ruler" | "shield" | "wifi-off" | "clock" | "chevron-right" | "bell" | "home" | "list" | "money" | "user" | "phone" | "alert" | "chevron-down" | "filter" | "info" | "lock" | "send" | "chat" | "arrow-right";

const paths: Record<OpkIconName, ReactNode> = {
  back: <path d="M15 5l-7 7 7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  camera: <><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  pin: <><path d="M12 21s6-5.6 6-11a6 6 0 10-12 0c0 5.4 6 11 6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  door: <><path d="M6 20V4h12v16" /><path d="M3 20h18" /><circle cx="14.5" cy="12.5" r=".9" fill="currentColor" /></>,
  ruler: <><rect x="3" y="8" width="18" height="8" rx="1.5" /><path d="M7 8v3M11 8v4M15 8v3M19 8v4" /></>,
  shield: <><path d="M12 3l7 3v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  "wifi-off": <path d="M3 9a14 14 0 0118 0M6 12.5a9 9 0 012.5-1.7M12 18h.01M9.5 15.2a4.5 4.5 0 015 0M4 4l16 16" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  "chevron-right": <path d="M9 5l7 7-7 7" />,
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" /></>,
  filter: <path d="M4 7h16M7 12h10M10 17h4" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8v.01" /></>,
  bell: <path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 20h4" />,
  home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  money: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
  alert: <><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17h.01" /></>,
  phone: <path d="M7 4h3l1.5 4-2 1.5a11 11 0 005 5L16 12.5l4 1.5v3a2 2 0 01-2 2A14 14 0 014 6a2 2 0 013-2z" />,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  send: <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />,
  chat: <path d="M5 5.5h14a1 1 0 011 1V16a1 1 0 01-1 1H10l-4 3.5V17H5a1 1 0 01-1-1V6.5a1 1 0 011-1z" />,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
};

type Props = { name: OpkIconName; size?: 16 | 20 | 24; label?: string } & Omit<SVGProps<SVGSVGElement>, "name">;

export function OpkIcon({ name, size = 24, label, ...rest }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined} {...rest}>
      {paths[name]}
    </svg>
  );
}
