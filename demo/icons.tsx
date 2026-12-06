/* Glyphs drawn here for the demo pages: simple strokes, nobody's artwork. */
const paths = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm4.6 11.1L20 20',
  back: 'M14.5 5 8 12l6.5 7',
  forward: 'M9.5 5 16 12l-6.5 7',
  plus: 'M12 5v14M5 12h14',
  share: 'M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11v9h12v-9',
  star: 'm12 3.5 2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4.1 6-.7Z',
  house: 'M4 11 12 4l8 7v9h-5v-6H9v6H4Z',
  grid: 'M4 4h7v7H4Zm9 0h7v7h-7ZM4 13h7v7H4Zm9 0h7v7h-7Z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  gear: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  wifi: 'M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01',
  bluetooth: 'm7 7 10 10-5 4V3l5 4L7 17',
  plane: 'M10 21v-2l2-1 2 1v2l-2-.7ZM12 18V13l9 3v-2l-9-6V4.5a1.5 1.5 0 0 0-3 0V8l-9 6v2l9-3v5',
  antenna: 'M6 20V14M10 20V10M14 20V7M18 20V4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  speaker: 'M4 9h4l5-4v14l-5-4H4ZM16 9a4 4 0 0 1 0 6',
  torch: 'M8 3h8v4l-2 3v11h-4V10L8 7Z',
  camera: 'M4 7h4l2-2h4l2 2h4v12H4Zm8 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z',
  timer: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  play: 'M8 5v14l11-7Z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4ZM10 20a2 2 0 0 0 4 0',
  close: 'M6 6l12 12M18 6 6 18',
  folder: 'M3 6h6l2 2h10v11H3Z',
  doc: 'M6 3h8l4 4v14H6ZM14 3v4h4',
  photo: 'M4 5h16v14H4Zm0 11 5-5 4 4 3-3 4 4',
  music: 'M9 18V6l11-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  mail: 'M3 6h18v12H3Zm0 0 9 7 9-7',
  calendar: 'M4 6h16v14H4ZM4 10h16M8 3v5M16 3v5',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5Z',
} as const
export type IconName = keyof typeof paths

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={paths[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
