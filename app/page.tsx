import { CustomMDX } from 'app/components/mdx'
import { home } from './content'
import { projects } from './projects'

const container = 'mx-auto max-w-[1400px] px-6 md:px-[4vw]'

export default function Page() {
  return (
    <>
      {/* Intro: blue background */}
      <section className={`${container} py-10`}>
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-[8vw]">
          <img
            src="/portrait.jpg"
            alt="Portrait of Kyle Newton"
            className="size-72 shrink-0 rounded-full object-cover md:size-[22vw] md:max-h-80 md:max-w-80"
          />
          <div>
            <h1 className="mb-10 font-heading text-4xl text-yellow md:text-5xl">
              {home.heading}
            </h1>
            <div className="text-xl text-cream [&_p]:mb-5">
              <CustomMDX source={home.body} />
            </div>
            <hr className="my-6 border-cream/30" />
            <div className="font-heading text-2xl text-yellow [&_a]:underline">
              <CustomMDX source={home.closing} />
            </div>
          </div>
        </div>
      </section>

      {/* Projects: light background */}
      <div className="bg-cream text-[#144158]">
        <div className={`${container} py-16`}>
          <h2 className="mb-12 text-center text-xl font-bold uppercase text-olive">
            Selected Projects
          </h2>

          {projects.map((project) => (
            <article key={project.href} className="border-b border-[#144158]/30 py-12">
              <div className="grid items-start gap-8 md:grid-cols-2 md:px-[4vw]">
                <div>
                  <h3 className="mb-4 font-heading text-3xl text-olive">
                    <a href={project.href}>{project.title}</a>
                  </h3>
                  <p className="mb-4 text-lg font-bold">with {project.partner}</p>
                  <a
                    href={project.href}
                    className="block rounded-full bg-olive px-6 py-4 text-center text-cream"
                  >
                    Read Project Case Study
                  </a>
                </div>
                <img
                  src={project.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                  // style={{ objectPosition: project.imagePosition }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}