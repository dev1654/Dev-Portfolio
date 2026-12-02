import { ImageResponse } from 'next/og'

// The preview card shown when the site is shared on LinkedIn, Slack, X, etc.
export const alt = 'Dev Patel — Full Stack Developer in Toronto'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0A0908',
          color: '#F4EFE3',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#D4AF37', fontFamily: 'monospace' }}>
          {'PATELDEV.CA  ·  TORONTO, CANADA'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 150, fontWeight: 700, lineHeight: 1, color: '#D4AF37' }}>
            Dev Patel
          </div>
          <div style={{ display: 'flex', fontSize: 44, marginTop: 28 }}>
            Full Stack Developer — MERN · Spring Boot · AI
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#8A8068', fontFamily: 'monospace' }}>
          {'Open to full-stack & backend roles'}
        </div>
      </div>
    ),
    size,
  )
}
