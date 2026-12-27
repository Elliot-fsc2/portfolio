export function PencilDoodle() {
  return (
    <svg className="tape__pencil" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M5.8 21.8 8.4 15l9.6-9.6 3.3 3.3L11.7 18.3l-5.9 3.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="m15.4 8.2 3.3 3.3M8.4 15l3.3 3.3M18.9 8.5l2.1-2.1 3.3 3.3-2.1 2.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="m5.8 21.8 2.8-1.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function SleeperDoodle() {
  return (
    <div className="sleeper" aria-hidden="true">
      <span className="sleeper__z sleeper__z--1">z</span>
      <span className="sleeper__z sleeper__z--2">z</span>
      <span className="sleeper__z sleeper__z--3">z</span>
      <svg
        viewBox="0 0 72 104"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="43" cy="19" r="9.6" />
        <path
          d="M37.4 18c1.1 1.2 2.5 1.2 3.6 0M44.8 17.8c1.1 1.2 2.5 1.2 3.6 0"
          strokeWidth="1.7"
        />
        <path d="M40.4 22.4c1.6 1.2 3.5 1.2 5 0" strokeWidth="1.7" />
        <path d="M42.8 28.4c-1.5 4.2-2 9-1.5 14.6" />
        <path d="M44 32.4c4.6 3.4 9.6 6.2 12.8 11.4" />
        <path d="M42 32.6c-4.8 3.6-9.2 7-11.8 11.2" />
        <path d="M35.2 43h17.4" />
        <path d="M36.6 43c-1.2 12-4 25.4-6.8 46.8M47.4 43c1.2 12.6 3.8 26.6 6 47.8" />
        <path d="M27.8 88.6c2.4-.3 4.5.3 6.2 1.8M51 89.4c2.5-.5 4.7-.2 6.4.9" />
      </svg>
    </div>
  )
}

export function CircleDoodle() {
  return (
    <svg
      className="doodle doodle--circle"
      viewBox="0 0 120 56"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M62 5.5C36 4.2 10 12.8 5.5 27.5 1.4 41 24 50 58 50c31-.2 55.2-8.5 56.6-23C116 14 96 7 66 6.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M103 11.2c2.2-1.4 3.6-3.3 4.1-5.8M112.5 15.8c2.4-.2 4.5.1 6.2 1.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function UnderlineDoodle() {
  return (
    <svg
      className="doodle doodle--underline"
      viewBox="0 0 200 10"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6.2C34 2.9 68 7.2 102 5.1c31-1.9 63-.8 94 1.3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M108 8.6c14 .8 27 .7 40-.1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity=".55"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function SmileyDoodle() {
  return (
    <svg className="doodle doodle--smiley" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 3.4C7.8 3.1 3 7.5 3.1 13.8 3.2 20.2 7.8 24.8 14.2 24.7c6.2-.1 10.7-4.8 10.6-11C24.7 7.4 20.3 3.5 14 3.4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M9 11.6c.8 1.1 1.9 1.1 2.7 0M15.8 11.4c.8 1.1 1.9 1.1 2.7 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8.8 15.8c2.4 4 9.4 4.2 11.8-.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}
