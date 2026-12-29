import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { caseStudies } from 'app/case-studies'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: caseStudies[slug]?.title }
}

const container = 'mx-auto max-w-5xl px-6 py-16'
const label = 'mb-4 text-lg font-bold uppercase tracking-wide'
const prose = 'text-xl [&_a]:underline [&_p]:mb-5'

export default async function Page({ params }: Props) {
  const { slug } = await params
  const study = caseStudies[slug]
  if (!study) notFound()

  return (
    <>
      <section
        className="flex min-h-[70vh] items-end bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgb(0 0 0 / 0.4), rgb(0 0 0 / 0.6)), url(${study.hero})` }}
      >
        <div className={`${container} w-full text-cream`}>
          <h1 className="mb-4 font-heading text-4xl md:text-6xl">{study.title}</h1>
          <p className="text-xl">{study.partner}</p>
        </div>
      </section>

      <section className="bg-yellow text-[#144158]">
        <div className={`${container} ${prose}`}>
          <h2 className={label}>Project Background</h2>
          {study.background.map((text) => (
            <CustomMDX key={text} source={text} />
          ))}
          <h2 className={`${label} mt-10`}>My Role</h2>
          {study.role.map((text) => (
            <CustomMDX key={text} source={text} />
          ))}
        </div>
      </section>

      <section className="bg-cream text-[#144158]">
        <div className={container}>
          <h2 className="mb-8 font-heading text-4xl">Design Deliverables</h2>
          {study.deliverables.map((block) => {
            if (block.type === 'image') {
              return <img key={block.value} src={block.value} alt="" className="mb-10 w-full" />
            }
            if (block.type === 'label') {
              return <h3 key={block.value} className={`${label} mt-10`}>{block.value}</h3>
            }
            return (
              <div key={block.value} className={prose}>
                <CustomMDX source={block.value} />
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-[#144158] text-cream">
        <div className={container}>
          <h2 className="mb-10 font-heading text-4xl text-yellow">Process Overview</h2>
          {study.steps.map((step) => (
            <div key={step.image} className="mb-12 grid items-center gap-8 md:grid-cols-2">
              <img src={step.image} alt="" className="w-full" />
              <p className="text-xl">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {study.quotes.length > 0 && (
        <section className="bg-cream text-[#144158]">
          <div className={container}>
          <h2 className="mb-10 text-center font-heading text-4xl">
            {study.quotes.length === 1 ? "Client Testimonial" : "Client Testimonials"}
          </h2>
            {study.quotes.map((item) => (
              <figure key={item.by} className="mb-16 text-center">
                <img src={item.image} alt="" className="mx-auto mb-6 size-32 rounded-full object-cover" />
                <blockquote className="mb-4 font-heading text-2xl">{item.quote}</blockquote>
                <figcaption className="text-lg">{item.by}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
