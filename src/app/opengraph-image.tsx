import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'BugMemory — a personal memory for bugs you\'ve already fixed'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F6F7FB',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: '#A8422E',
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          For developers who debug the same thing twice
        </div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#22252B',
            textAlign: 'center',
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          You've already fixed this bug.
        </div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#5B5F68',
            marginTop: 8,
          }}
        >
          You just don't remember.
        </div>

        <div
          style={{
            fontSize: 24,
            color: '#2B4A6F',
            marginTop: 48,
          }}
        >
          BugMemory
        </div>
      </div>
    ),
    { ...size }
  )
}