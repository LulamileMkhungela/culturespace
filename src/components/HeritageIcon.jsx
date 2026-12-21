import React from 'react';

const ICONS = {
  activity: <><circle cx="24" cy="8" r="3.5" /><path d="m22 14-5 9 7 5 7-5 5 2M17 23l-8 5M24 28l-4 11M31 23l3 12" /></>,
  history: <><circle cx="24" cy="24" r="16" /><path d="M24 14v11l8 5M8 10l5 1-1 5" /></>,
  language: <><path d="M6 9a5 5 0 0 1 5-5h17a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5H17l-7 5v-5.5A5 5 0 0 1 6 20V9Z" /><path d="M15 17h10M15 12h6" /><path d="M35 20h5v17l-5-4h-5" /></>,
  sign: <><path d="M14 25V13a2.2 2.2 0 0 1 4.4 0v10-14a2.2 2.2 0 0 1 4.4 0v14-11a2.2 2.2 0 0 1 4.4 0v12-8a2.2 2.2 0 0 1 4.4 0v12a13 13 0 0 1-13 13h-1c-5 0-8.5-3-10-7l-3-7a2.4 2.4 0 0 1 4.5-1.7L14 31" /></>,
  map: <><path d="m5 11 12-5 14 5 12-5v31l-12 5-14-5-12 5V11Z" /><path d="M17 6v31M31 11v31" /><path d="m10 18 3-3M36 20l3-3" /></>,
  place: <><path d="M39 20c0 11-15 23-15 23S9 31 9 20a15 15 0 1 1 30 0Z" /><circle cx="24" cy="20" r="5" /></>,
  music: <><path d="M19 34V10l20-4v24" /><circle cx="13" cy="35" r="6" /><circle cx="33" cy="31" r="6" /><path d="M19 16l20-4" /></>,
  dance: <><circle cx="25" cy="8" r="3.5" /><path d="m22 14-7 8 8 5 6-7 8 2M15 22l-7 3M23 27l-4 12M29 20l5 12 7 2" /></>,
  festival: <><path d="m24 5 3.5 10.5L38 12l-5 10 10 4-11 3 3 11-11-6-6 10-2-12-12 1 8-9-8-8 12 1 4-12 4 10Z" /><circle cx="24" cy="25" r="3" /></>,
  sport: <><circle cx="24" cy="24" r="18" /><path d="m24 14 8 6-3 10h-10l-3-10 8-6ZM8 18l8 2M32 20l8-2M19 30l-5 8M29 30l5 8" /></>,
  film: <><rect x="5" y="9" width="38" height="30" rx="3" /><path d="M5 17h38M5 31h38M14 9v8M24 9v8M34 9v8M14 31v8M24 31v8M34 31v8" /><path d="m21 20 10 5-10 5v-10Z" /></>,
  source: <><path d="M7 9c7-2 12-.5 17 3v28c-5-3-10-4.5-17-2V9Z" /><path d="M41 9c-7-2-12-.5-17 3v28c5-3 10-4.5 17-2V9Z" /><path d="M12 16c3-.5 6-.2 8 1M12 22c3-.5 6-.2 8 1M36 16c-3-.5-6-.2-8 1M36 22c-3-.5-6-.2-8 1" /></>,
  community: <><circle cx="24" cy="15" r="6" /><circle cx="10" cy="19" r="4" /><circle cx="38" cy="19" r="4" /><path d="M12 40v-4a12 12 0 0 1 24 0v4M3 39v-3a7 7 0 0 1 8-7M45 39v-3a7 7 0 0 0-8-7" /></>,
  living: <><path d="M24 42V23M24 31c-9 0-14-5-14-13 9 0 14 5 14 13ZM24 24c0-10 6-16 16-16 0 10-6 16-16 16Z" /><path d="M14 39h20" /></>,
  trade: <><circle cx="12" cy="15" r="5" /><circle cx="36" cy="33" r="5" /><path d="M18 15h17l-5-5M30 33H13l5 5" /></>,
  landscape: <><path d="m5 39 12-19 7 10 8-14 11 23H5Z" /><path d="m12 39 12-11 7 7M30 25l2-3 3 5" /><circle cx="36" cy="11" r="4" /></>,
  ship: <><path d="M8 29h32l-5 10H14L8 29Z" /><path d="M16 29V12h16v17M19 20h10M24 12V6M6 43c4-3 7 3 11 0s7 3 11 0 7 3 11 0" /></>,
  pickaxe: <><path d="m13 42 22-30M7 19 19 7c9 3 15 2 22-3-2 9-9 15-17 17L7 19Z" /></>,
  document: <><path d="M12 5h17l9 9v29H12V5Z" /><path d="M29 5v10h9M18 23h14M18 29h14M18 35h9" /></>,
  ballot: <><path d="M9 18h30v25H9V18ZM16 8h30v25" /><path d="m17 29 5 5 9-11" /><path d="M15 12h17" /></>,
  style: <><path d="M24 8a5 5 0 1 1 5 5H14a5 5 0 0 0 0 10h20a5 5 0 0 1 0 10H15" /><circle cx="11" cy="33" r="3" /></>,
  performance: <><path d="M7 11h34v27H7zM12 11V6h24v5M14 18c3 0 3 5 6 5s3-5 6-5 3 5 6 5 3-5 6-5M14 31c3 0 3-5 6-5s3 5 6 5 3-5 6-5 3 5 6 5" /></>,
  design: <><path d="M24 5 42 16v16L24 43 6 32V16L24 5Z" /><path d="M24 5v38M6 16l36 16M42 16 6 32" /></>,
  market: <><path d="M8 19h32l-3-11H11L8 19ZM11 19v21h26V19M18 40V27h12v13M8 19a5 5 0 0 0 10 0 5 5 0 0 0 10 0 5 5 0 0 0 10 0" /></>,
  archive: <><path d="M7 13h34v29H7V13ZM4 6h40v7H4V6Z" /><path d="M18 22h12v7H18zM14 36h20" /></>,
  shop: <><path d="M8 17h32l-3 26H11L8 17Z" /><path d="M16 17v-5a8 8 0 0 1 16 0v5" /></>,
  guide: <><circle cx="24" cy="24" r="18" /><path d="m31 16-5 13-13 5 5-13 13-5Z" /><circle cx="24" cy="24" r="2" /></>,
  heritage: <><path d="M24 5 29 17 42 18 32 27 35 41 24 34 13 41 16 27 6 18 19 17 24 5Z" /><path d="M24 14v8M24 28h.01" /></>,
};

export default function HeritageIcon({ type = 'heritage', className = '', size = 32 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
    >
      {ICONS[type] || ICONS.heritage}
    </svg>
  );
}
