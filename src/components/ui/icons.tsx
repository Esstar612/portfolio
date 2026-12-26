type IconProps = { size?: number; className?: string };

function Svg({ size = 15, className, d, strokeWidth = 2.1 }: IconProps & { d: string; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

export const ICON_PATHS = {
  external: 'M7 17 17 7M8 7h9v9',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 18l-6-6 6-6',
  boards: 'M4 3h7v9H4zM15 3h5v5h-5zM15 12h5v9h-5zM4 16h7v5H4z',
  larger: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
  smaller: 'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
  github:
    'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4M9 18c-4.51 2-5-2-7-2',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
} as const;

export type IconName = keyof typeof ICON_PATHS;

export function Icon({ name, size, className }: IconProps & { name: IconName }) {
  return <Svg d={ICON_PATHS[name]} size={size} className={className} strokeWidth={name === 'sun' || name === 'moon' ? 2 : 2.1} />;
}
