/**
 * Verified capability & delivery ecosystem cards for the homepage marquee section.
 * Styled in Pulse41's Navy, Royal Blue, Sky, and Slate palette.
 * Note: Third-party client brand logos are intentionally excluded unless explicitly
 * authorized in writing by the respective client.
 */

export type ClientCard = {
  name: string
  category: string
  logoSrc?: string
  /** CSS background for the card (solid color or gradient). */
  background: string
  /** Use 'light' when the card is dark so the label renders in white. */
  tone: 'light' | 'dark'
  borderColor?: string
}

export const clients: ClientCard[] = [
  {
    name: 'Next.js & React',
    category: 'Web & Product Engineering',
    background: 'linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)',
    tone: 'dark',
    borderColor: 'rgba(147, 197, 253, 0.5)',
  },
  {
    name: 'Applied AI & RAG',
    category: 'Intelligent Automation',
    background: 'linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)',
    tone: 'dark',
    borderColor: 'rgba(203, 213, 225, 0.8)',
  },
  {
    name: 'AWS & Azure Cloud',
    category: 'Cloud & DevOps',
    background: 'linear-gradient(145deg, #E0F2FE 0%, #BAE6FD 100%)',
    tone: 'dark',
    borderColor: 'rgba(125, 211, 252, 0.6)',
  },
  {
    name: 'Zero-Trust Controls',
    category: 'Security & Governance',
    background: 'linear-gradient(145deg, #F8FAFC 0%, #E2E8F0 100%)',
    tone: 'dark',
    borderColor: 'rgba(203, 213, 225, 0.8)',
  },
  {
    name: 'PostgreSQL & BI',
    category: 'Data Engineering',
    background: 'linear-gradient(145deg, #EEF2FF 0%, #E0E7FF 100%)',
    tone: 'dark',
    borderColor: 'rgba(165, 180, 252, 0.6)',
  },
  {
    name: 'ERP & API Mesh',
    category: 'Enterprise Integrations',
    background: 'linear-gradient(145deg, #F0F9FF 0%, #DBEAFE 100%)',
    tone: 'dark',
    borderColor: 'rgba(147, 197, 253, 0.6)',
  },
]
