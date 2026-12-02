'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Grouped to match the Technical Skills section of the resume.
const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'HTML / CSS', 'Vite'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'Fastify', 'FastAPI', 'Spring Boot', 'REST APIs', 'WebSockets', 'JWT / OAuth2', 'Python', 'Java'],
  },
  {
    category: 'Data',
    skills: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Prisma', 'Supabase', 'pandas', 'ETL pipelines', 'Power BI'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['Docker', 'GitHub Actions', 'CI/CD', 'AWS', 'Azure', 'Vercel', 'Render', 'Git'],
  },
  {
    category: 'Testing & Process',
    skills: ['Jest', 'JUnit', 'pytest', 'Postman', 'Agile / Scrum', 'Code review'],
  },
  {
    category: 'AI & Mobile',
    skills: ['PyTorch', 'Transfer learning', 'Grad-CAM', 'Claude API', 'React Native', 'Expo', 'Kotlin', 'Firebase'],
  },
]

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} style={{
      padding:      '96px 60px',
      background:   'var(--section-alt)',
      borderTop:    '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}
        >
          <span style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '11px',
            color:         'var(--accent)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}>
            04 / Skills
          </span>
          <div style={{ width: '80px', height: '1px', background: 'var(--accent)', opacity: 0.3 }} />
          <span className="unlock-indicator">Area Unlocked</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08 }}
          style={{
            fontSize:     'clamp(32px, 3.6vw, 44px)',
            marginBottom: '48px',
          }}
        >
          Tools I <em>build with.</em>
        </motion.h2>

        {/* Compact grid — three columns on desktop, two on tablet, one on phones */}
        <div className="skills-grid" style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '1px',
          background:          'var(--border)',
          border:              '1px solid var(--border)',
        }}>
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.12 + i * 0.06 }}
              style={{
                background: 'var(--bg)',
                padding:    '24px 26px',
              }}
            >
              <h3 style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '11px',
                color:         'var(--accent)',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                lineHeight:    1.4,
                marginBottom:  '12px',
              }}>
                {group.category}
              </h3>
              <p style={{
                fontSize:   '15px',
                lineHeight: 1.75,
                color:      'var(--text)',
              }}>
                {group.skills.join(' · ')}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .skills-grid { grid-template-columns: 1fr !important; }
          .skills-grid > div { padding: 18px 20px !important; }
        }
      `}</style>
    </section>
  )
}
