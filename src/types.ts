import type {CSSProperties} from 'react'

export interface VideoPlayerProps {
  /** Video source URL */
  src: string
  /** Poster image URL */
  poster?: string
  /** Container width (default: '100%') */
  width?: string | number
  /** Container height (default: 'auto') */
  height?: string | number
  /** Autoplay on load */
  autoPlay?: boolean
  /** Loop playback */
  loop?: boolean
  /** Start muted */
  muted?: boolean
  /** Show custom controls */
  controls?: boolean
  /** Extra class names */
  className?: string
  /** Inline styles */
  style?: CSSProperties
  /** Called when playback starts */
  onPlay?: () => void
  /** Called when playback pauses */
  onPause?: () => void
  /** Called when playback ends */
  onEnded?: () => void
  /** Called on video error */
  onError?: (event: Event) => void
  /** Called on time update, receives current time in seconds */
  onTimeUpdate?: (currentTime: number) => void
}
