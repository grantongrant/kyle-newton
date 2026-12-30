import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: {
    absolute: 'My Résumé - Kyle Newton',
  },
}

export default function Resume() {
  return (
    <>
      <section className="bg-[#144158] text-cream">
        <div className="mx-auto max-w-4xl px-6 py-16 text-xl">
          <p>I am a multidisciplinary designer with over a decade of professional experience partnering with organizations and communities to address complex social challenges. Through human-centered research, participatory co-design methods, and creative problem-solving, I uncover deep insights about real needs and create strategic solutions that drive meaningful impact. My work spans user experience design, communication design, service design, and branding. I thrive when collaborating within cross-disciplinary teams working on initiatives that create positive change in people's lives. </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-olive px-8 py-3 font-bold text-cream"
            download="resume_knewton.pdf"
          >
            Download Résumé as PDF
          </a>
        </div>
      </section>

      <div className="bg-cream text-[#144158]">
        <div className="mx-auto max-w-4xl px-6 py-6 text-lg [&_h2]:mb-6 [&_h2]:font-bold [&_h2]:text-[#56683a] [&_h4]:mb-3 [&_h4]:mt-6 [&_h4]:text-xl [&_li]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
        <section className="border-t border-[#56683a] py-10">
          <h2>EXPERIENCE</h2>
          <h4><strong>Greater Good Studio<br />
          </strong>Human-Centered Design Lead, <em>November 2016–November 2025 </em><br />
          Designer, <em>April–November 2016</em></h4>
          <ul>
          <li>Led multidisciplinary teams of designers and researchers to conduct community-engaged creative processes, and to design human-centered solutions for a range of social impact projects across design spaces, including user experience design, service and program design, visual identity and brand design, and communication design.</li>
          <li>Facilitated co-design activities throughout the design process with client teams, project stakeholders, implementation partners, and end users to build shared understanding, collective support, and strategic alignment around design insights and solutions, as well as to build capacity of human-centered and co-design practices.</li>
          <li>Directed and collaborated on design activities, including landscape scans, experience and journey mapping, brainstorming and storyboarding, iterative wireframe and prototype development, and qualitative research and prototype testing with end users and project stakeholders.</li>
          <li>Oversaw and contributed to the production of design deliverables, including high-fidelity UX prototypes and screen designs, service and program blueprints, visual identity systems, and branded communication materials such as websites, presentations, reports, documents, and supporting graphics. </li>
          <li>Managed project timelines and staff resourcing to ensure effective completion of project milestones and goals at budget, and to balance workloads across project team members’ capacities and professional growth areas. </li>
          <li>Proactively cultivated and maintained client and community stakeholder relationships with thoughtful and clear communication throughout the course of the project.</li>
          <li>Coordinated and liaised with external project partners such as web developers, illustrators, copywriters, and public relations and communications managers.</li>
          <li>Contributed to business development by drafting and reviewing scopes of work for potential projects, as well as participating in meetings with potential clients.</li>
          <li>Contributed to organizational initiatives, including hiring and onboarding, process improvement, professional development, and Diversity, Equity &amp; Inclusion initiatives</li>
          </ul>
          <h4><strong>gravitytank</strong><br />
          Communication Design Junior Associate, <em>October 2014—April 2016</em></h4>
          <ul>
          <li>Collaborated with an integrated team of designers, researchers, and strategists to conceive new products and services across a range of industries including healthcare, education, consumer technology, and consumer packaged goods. </li>
          <li>Conducted market landscape scans to identify market trends and opportunities for product innovation, and supported research team members in conducting design research by creating research stimulus and synthesizing research findings.</li>
          <li>Designed and built visual and behavioral prototypes for user testing. </li>
          <li>Contributed to the planning and facilitation of design workshops with client teams.</li>
          </ul>
          <h4><strong>Firebelly Design<br />
          </strong>Design Apprentice, <em>June &amp; August–October 2014</em></h4>
          <ul>
          <li>Collaborated with a team of designers to create communication materials for TransLife Center, as part of Camp Firebelly, an intensive design apprenticeship for social good.</li>
          <li>Contributed to branding and web design projects as the studio’s design apprentice.</li>
          </ul>
          <h4><strong>Guerrero </strong>(formerly Guerrero Howe Custom Media)<br />
          Graphic Designer, <em>June 2013—August 2014</em></h4>
          <ul>
          <li>Designed American Builders Quarterly, the company’s flagship trade publication, collaborating with creative directors, copy editors, photo editors, and advertising managers to develop visual direction for both the print and digital issues, web graphics, and marketing materials.</li>
          </ul>
        </section>
        <section className="border-t border-[#56683a] py-10">
          <h2>EDUCATION</h2>
          <h4><strong>Washington University in St. Louis, Sam Fox School of Design &amp; Visual Arts</strong><br />
          BFA in Communication Design, <em>May 2013</em></h4>
          <p>Danforth Scholar &amp; Eliot Scholar<br />
          Margo Trump Commencement Award<br />
          Dean's List, Spring 2010–Spring 2013</p>
          <h4><strong>Santa Reparata International School of Art in Florence, Italy<br />
          </strong>Study Abroad Program, <em>Summer 2011</em></h4>
        </section>
        <section className="border-t border-[#56683a] py-10">
          <h2>TOOLS &amp; SOFTWARE</h2>
          <h4><strong>Technical Proficiency in:</strong></h4>
          <ul>
          <li>Figma, including completion of DesignLab’s Advanced Figma Course </li>
          <li>Adobe Creative Suite: InDesign, Illustrator, Photoshop, and Acrobat</li>
          <li>Miro</li>
          <li>Airtable</li>
          <li>Website building platforms: Squarespace, WordPress, Webflow, and Wix</li>
          <li>Typeform</li>
          <li>Mailchimp </li>
          </ul>
          <h4><strong>Project Management &amp; Productivity:</strong></h4>
          <ul>
          <li>Google Workspace</li>
          <li>Microsoft Office</li>
          <li>Asana Project Management</li>
          <li>Hubplanner</li>
          </ul>
          <h4><strong>Working Knowledge of:</strong></h4>
          <ul>
          <li>Procreate</li>
          <li>Adobe InCopy</li>
          <li>HTML &amp; CSS </li>
          <li>Studio printing and book binding techniques</li>
          </ul>
        </section>
        </div>
      </div>
    </>
  )
}
