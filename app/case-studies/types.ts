export type CaseStudy = {
  title: string
  partner: string
  hero: string
  background: string[]
  role: string[]
  deliverables: { type: 'text' | 'label' | 'image'; value: string }[]
  steps: { image: string; text: string }[]
  quotes: { image: string; quote: string; by: string }[]
}
