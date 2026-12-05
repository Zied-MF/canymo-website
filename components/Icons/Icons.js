// Lightweight stroke icon set (24x24) — replaces emojis for a more premium feel.
function Icon({ children, size = 24, strokeWidth = 1.7, ...props }) {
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
      {...props}
    >
      {children}
    </svg>
  )
}

export const PawIcon = (p) => (
  <Icon {...p}>
    <ellipse cx="12" cy="16.5" rx="4.2" ry="3.5" />
    <circle cx="6" cy="10.5" r="1.8" />
    <circle cx="9.6" cy="6.5" r="1.8" />
    <circle cx="14.4" cy="6.5" r="1.8" />
    <circle cx="18" cy="10.5" r="1.8" />
  </Icon>
)

export const SparkleIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" />
    <path d="M19 3v3M17.5 4.5h3M5 17v3M3.5 18.5h3" />
  </Icon>
)

export const ChartIcon = (p) => (
  <Icon {...p}>
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 3 3 6-7" />
    <path d="M16 7h4v4" />
  </Icon>
)

export const RunIcon = (p) => (
  <Icon {...p}>
    <circle cx="14" cy="4.5" r="1.8" />
    <path d="M7 21l3-6 3 2.5V21" />
    <path d="M6 12l3-4 4 1 2 3h3" />
    <path d="M10 15l3-6" />
  </Icon>
)

export const BowlIcon = (p) => (
  <Icon {...p}>
    <path d="M3 12h18a9 9 0 0 1-18 0z" />
    <path d="M8 8c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5M16 8c0-1.5 1-2 1-3.5" />
  </Icon>
)

export const DnaIcon = (p) => (
  <Icon {...p}>
    <path d="M7 3c0 6 10 6 10 12s-10 3-10 6" />
    <path d="M17 3c0 6-10 6-10 12s10 3 10 6" />
    <path d="M8.5 7h7M8.5 17h7M10 12h4" />
  </Icon>
)

export const SunIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icon>
)

export const DropIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
  </Icon>
)

export const BulbIcon = (p) => (
  <Icon {...p}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
  </Icon>
)

export const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icon>
)

export const ArrowIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const PinIcon = (p) => (
  <Icon {...p}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
)

export const MedalIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="15" r="5" />
    <path d="M8.5 11L6 3h4l2 5 2-5h4l-2.5 8" />
    <path d="M12 13v4M10.5 14l1.5-1" />
  </Icon>
)

export const HeartIcon = (p) => (
  <Icon {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z" />
  </Icon>
)
