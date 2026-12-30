const container = 'mx-auto max-w-[1400px] px-6 md:px-[4vw]'

export function Footer() {
  return (
    <footer className={`${container} flex flex-col justify-between gap-8 py-12 text-cream md:flex-row`}>
        <div>
          <a href="/" className="site-name">Kyle Newton</a>
          <p className="text-lg font-bold">
            Multidisciplinary Designer
            <br />
            and Co-Design Facilitator
          </p>
        </div>
        <div className="flex flex-col gap-3 text-lg font-bold text-yellow">
          <a href="/resume">My Résumé</a>
          <a href="mailto:kyle.newton.design@gmail.com">Email Me</a>
          <a href="https://www.linkedin.com/in/kyle-newton-8740233a/">LinkedIn</a>
        </div>
      </footer>
  )
}