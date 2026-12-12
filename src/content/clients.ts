/**
 * Pulse41's 9 Business Divisions rendered in the homepage capability wall.
 * Styled in Pulse41's Navy, Royal Blue, Sky, and Slate palette.
 */

export type ClientCard = {
  name: string
  category: string
  logoSrc?: string
  background: string
  tone: 'light' | 'dark'
  borderColor?: string
}

export const clients: ClientCard[] = [
  {
    name: 'Software Development',
    category: 'Websites, Apps & CRMs',
    background: 'linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)',
    tone: 'dark',
    borderColor: 'rgba(147, 197, 253, 0.5)',
  },
  {
    name: 'AI & Automation',
    category: 'Voice Agents & Workflows',
    background: 'linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)',
    tone: 'dark',
    borderColor: 'rgba(203, 213, 225, 0.8)',
  },
  {
    name: 'Digital Marketing',
    category: 'SEO, Local & Google Ads',
    background: 'linear-gradient(145deg, #E0F2FE 0%, #BAE6FD 100%)',
    tone: 'dark',
    borderColor: 'rgba(125, 211, 252, 0.6)',
  },
  {
    name: 'Call Center & Ops',
    category: 'Inbound, Outbound & Teams',
    background: 'linear-gradient(145deg, #F8FAFC 0%, #E2E8F0 100%)',
    tone: 'dark',
    borderColor: 'rgba(203, 213, 225, 0.8)',
  },
  {
    name: 'Business Development',
    category: 'B2B Lead Gen & Sales',
    background: 'linear-gradient(145deg, #EEF2FF 0%, #E0E7FF 100%)',
    tone: 'dark',
    borderColor: 'rgba(165, 180, 252, 0.6)',
  },
  {
    name: 'International Trade',
    category: 'Export & Buyer Outreach',
    background: 'linear-gradient(145deg, #F0F9FF 0%, #DBEAFE 100%)',
    tone: 'dark',
    borderColor: 'rgba(147, 197, 253, 0.6)',
  },
  {
    name: 'Tech Consulting',
    category: 'Digital Transformation',
    background: 'linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)',
    tone: 'dark',
    borderColor: 'rgba(203, 213, 225, 0.8)',
  },
  {
    name: 'Cloud & Security',
    category: 'Infrastructure & Controls',
    background: 'linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)',
    tone: 'dark',
    borderColor: 'rgba(147, 197, 253, 0.5)',
  },
  {
    name: 'Data & Analytics',
    category: 'Pipelines & KPI Dashboards',
    background: 'linear-gradient(145deg, #E0F2FE 0%, #BAE6FD 100%)',
    tone: 'dark',
    borderColor: 'rgba(125, 211, 252, 0.6)',
  },
]
