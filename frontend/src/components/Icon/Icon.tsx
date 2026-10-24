import type { ReactElement } from 'react';
import type { IconName } from '../../content/wedding';

const paths: Record<IconName, ReactElement> = {
  bike: (
    <>
      <circle cx="5.5" cy="17" r="3.5" />
      <circle cx="18.5" cy="17" r="3.5" />
      <path d="M5.5 17 9 10h6.5l3 7M9 10l3 7 3.5-7M7.5 7h3M15.5 10l-1-3.5H17" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="14.5" r="5" />
      <circle cx="15" cy="14.5" r="5" />
      <path d="M9.5 3.5h5l1 1.5L12 8 8.5 5z" />
    </>
  ),
  glass: <path d="M7 3h10l-1 6a4 4 0 0 1-8 0zM12 13v7M8 21h8" />,
  dinner: <path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6M17 21V3c-2 1.5-3 4-3 7h3" />,
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />,
  flag: <path d="M5 21V4M5 4h12l-2.5 4L17 12H5" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  car: (
    <>
      <path d="M3 16v-3l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v3H3M3 13h18" />
      <circle cx="7.5" cy="17.5" r="1.8" />
      <circle cx="16.5" cy="17.5" r="1.8" />
    </>
  ),
  bed: (
    <>
      <path d="M3 19V6M3 13h18v6M21 13a3 3 0 0 0-3-3h-7v3" />
      <circle cx="7" cy="10" r="2" />
    </>
  ),
  shirt: <path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" />,
};

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

/** Small decorative stroke icon. Always aria-hidden – pair with visible text. */
export function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;
