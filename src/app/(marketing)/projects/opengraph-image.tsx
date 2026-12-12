import { ImageResponse } from 'next/og'

export const alt = 'Projects & Demonstrations | Pulse41'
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
          background: '#0F172A',
          color: '#FFFFFF',
          padding: 64,
        }}
      >
        <div style={{ fontSize: 22, color: '#60A5FA', fontWeight: 700, letterSpacing: '0.18em' }}>
          PULSE41 · OUR EXPERTISE / SELECTED WORK
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 18, textAlign: 'center' }}>
          Projects &amp; Demonstrations
        </div>
        <div style={{ fontSize: 24, color: '#94A3B8', marginTop: 18 }}>
          Technology. AI. Business Growth.
        </div>
      </div>
    ),
    { ...size }
  )
}
