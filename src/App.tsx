import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Database,
  Dices,
  FileDown,
  Palette,
  Radio,
  Sparkles,
} from 'lucide-react'
import { Button } from './components/ui/button'
import personalPhoto from './assets/personalPhoto.jpg'
import nameColorScreenshot from './assets/name2RGB.jpg'
import name2RgbWebScreenshotA from './assets/name2RGBWebLaunchA.jpg'
import name2RgbWebScreenshotB from './assets/name2RGBWebLaunchB.jpg'

const currentYear = new Date().getFullYear()

const projects = [
  {
    number: '01',
    name: 'Name Color Generator',
    category: 'C / command line',
    description:
      'A playful command-line utility that turns a name into RGB and hex color values, with selectable ASCII themes.',
    tags: ['C', 'CLI', 'Color'],
    screenshots: [
      {
        src: nameColorScreenshot,
        alt: 'Name Color Generator running in a terminal with its theme menu and name prompts',
      },
    ],
    githubUrl: 'https://github.com/SolarianVulpine/nameToRGB/blob/main/README.md',
  },
  {
    number: '02',
    name: 'Name2RGB Web Launch',
    category: 'React / web app',
    description:
      'A browser-based evolution of the original tool, with theme selection, a live palette preview, and copyable color values.',
    tags: ['React', 'Vite', 'TypeScript'],
    screenshots: [
      {
        src: name2RgbWebScreenshotA,
        alt: 'Name2RGB Web Launch home screen with theme selection',
      },
      {
        src: name2RgbWebScreenshotB,
        alt: 'Name2RGB Web Launch showing name inputs, live color preview, and RGB conversion details',
      },
    ],
    githubUrl: 'https://github.com/SolarianVulpine/Name2RGB_WebLaunch/blob/main/README.md',
    liveUrl: 'https://solarianvulpine.github.io/Name2RGB_WebLaunch/',
  },
  {
    number: '03',
    name: 'The Workshop',
    category: 'React / e-commerce',
    description:
      'An e-commerce frontend focused on product discovery, cart management, customer profiles, and order history.',
    tags: ['React', 'TypeScript', 'Product UI'],
    screenshots: [],
    githubUrl: 'https://github.com/SolarianVulpine/TheWorkshopFinalProject/blob/main/README.md',
  },
]

const skillGroups = [
  {
    icon: Braces,
    title: 'Interface',
    skills: 'React · TypeScript · JavaScript · Vite · Tailwind CSS · HTML/CSS',
  },
  {
    icon: Database,
    title: 'Back-end & data',
    skills: 'Node.js · Express · REST APIs · PostgreSQL · MySQL · Prisma',
  },
  {
    icon: Cloud,
    title: 'Cloud & delivery',
    skills: 'AWS · Azure · GCP · Docker · GitHub · Dev Containers',
  },
  {
    icon: Palette,
    title: 'Also in the toolkit',
    skills: 'C · C# · Blazor/Razor · Swagger · shadcn/ui',
  },
]

const interests = [
  { icon: Palette, label: 'Illustration & character design' },
  { icon: Dices, label: 'D&D, campaign notes & worldbuilding' },
  { icon: Radio, label: 'Streaming & community tools' },
  { icon: Sparkles, label: 'Games, systems & small experiments' },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header section-wrap">
        <a aria-label="Torin Teale, home" className="wordmark" href="#home">
          <span aria-hidden="true" className="wordmark-mark">TT</span>
          <span>TORIN TEALE</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#work">Projects</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="header-status">
          <span aria-hidden="true" className="status-light" />
          CREATIVE TECHNOLOGIST
        </span>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark">01</span> FULL-STACK DEVELOPER · VISUAL THINKER</p>
            <h1 id="hero-title">
              Thoughtful
              <br />
              systems.
              <br />
              <span className="hero-accent">A little wonder.</span>
            </h1>
            <p className="hero-intro">
              I’m Torin — a full-stack developer who brings backend structure
              and a visual designer’s eye to useful, human-friendly software.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <a href="#work">Explore projects <ArrowDown aria-hidden="true" size={16} /></a>
              </Button>
              <a className="text-link" href="#about">
                Get to know me <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>

          <div aria-label="Developer console illustration" className="console-art" role="img">
            <div className="console-topline">
              <span>FIELD NOTES / 2026</span>
              <span className="console-live"><i /> ONLINE</span>
            </div>
            <div className="console-orbit orbit-a" />
            <div className="console-orbit orbit-b" />
            <div aria-hidden="true" className="console-core"><span>TT</span></div>
            <div className="console-coordinates">36° 09' 43.8&quot; N<br />95° 59' 07.2&quot; W</div>
            <div className="console-caption">
              <span>Curiosity</span>
              <strong>is a good<br />starting point.</strong>
            </div>
            <div className="console-index">FIG. 001 <span>BUILT WITH INTENTION</span></div>
          </div>

          <div aria-hidden="true" className="hero-bottomline">
            <span>DESIGN · CODE · CURIOSITY</span>
            <span className="bottomline-rule" />
            <span>TULSA, OK / OPEN TO REMOTE</span>
          </div>
        </section>

        <section aria-labelledby="work-title" className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-mark">02</span> SELECTED TRANSMISSIONS</p>
              <h2 id="work-title">Things I’ve made<span className="heading-accent">_</span></h2>
            </div>
            <p className="section-aside">A few experiments in turning<br />ideas into something real.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual${project.screenshots.length === 0 ? ' project-visual-placeholder' : ''}`}>
                  <span className="project-number">/{project.number}</span>
                  {project.screenshots.length > 0 ? (
                    <div className={`project-screenshots${project.screenshots.length > 1 ? ' has-secondary' : ''}`}>
                      {project.screenshots.map((screenshot, index) => (
                        <img
                          alt={screenshot.alt}
                          className={index === 0 ? 'project-screenshot-main' : 'project-screenshot-secondary'}
                          key={screenshot.src}
                          src={screenshot.src}
                        />
                      ))}
                    </div>
                  ) : (
                    <div aria-label="Preview not available yet" className="workshop-preview" role="img">
                      <span className="workshop-grid" />
                      <span className="workshop-label">THE<br /><strong>WORKSHOP</strong></span>
                      <span className="workshop-caption">PRODUCT INTERFACE / PREVIEW PENDING</span>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-title-line">
                    <h3>{project.name}</h3>
                    <span>{project.category}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="tag-list" aria-label={`${project.name} technologies`}>
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div aria-label={`${project.name} links`} className="project-links">
                    <a href={project.githubUrl} rel="noreferrer" target="_blank">
                      View project notes <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                    {project.liveUrl && (
                      <a href={project.liveUrl} rel="noreferrer" target="_blank">
                        Try the live app <ArrowUpRight aria-hidden="true" size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="toolkit-title" className="toolkit-section" id="toolkit">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark">03</span> CURRENT TOOLKIT</p>
                <h2 id="toolkit-title">A useful mix<span className="heading-accent">_</span></h2>
              </div>
              <p className="section-aside">Comfortable across the stack,<br />curious about what’s next.</p>
            </div>
            <div className="skill-grid">
              {skillGroups.map(({ icon: Icon, title, skills }, index) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-top">
                    <span className="skill-index">0{index + 1} / 04</span>
                    <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
                  </div>
                  <h3>{title}</h3>
                  <p>{skills}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="about-title" className="about-section section-wrap" id="about">
          <div className="about-photo-wrap">
            <img alt="Torin Teale" className="about-photo" src={personalPhoto} />
            <span className="photo-caption">THE HUMAN BEHIND THE TERMINAL</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-mark">04</span> A BIT ABOUT ME</p>
            <h2 id="about-title">Builder by trade.<br /><span>Artist at heart.</span></h2>
            <p className="about-lede">
              I’m studying full-stack development at Atlas School in Tulsa,
              learning to take ideas from data models and APIs all the way to
              polished, accessible interfaces.
            </p>
            <p>
              Before code, I spent time troubleshooting technology, improving
              day-to-day processes, and making art for people. That mix keeps me
              focused on how software feels to use—not just how it works.
            </p>
            <div className="about-principles">
              <span>Clear communication</span>
              <span>Thoughtful details</span>
              <span>Room to focus</span>
            </div>
            <div className="interests-block">
              <p className="eyebrow">WHEN I LOG OFF</p>
              <ul className="interest-list">
                {interests.map(({ icon: Icon, label }) => (
                  <li key={label}><Icon aria-hidden="true" size={16} />{label}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="resume-title" className="resume-section section-wrap" id="resume">
          <div className="resume-panel">
            <div>
              <p className="eyebrow">MORE CONTEXT / PDF</p>
              <h2 id="resume-title">Want the full picture?</h2>
              <p className="resume-description">
                My current draft resume brings together the projects, skills, and
                experience behind this portfolio.
              </p>
            </div>
            <Button asChild size="lg" variant="outline">
              <a download href="/resume.pdf">Download resume <FileDown aria-hidden="true" size={17} /></a>
            </Button>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section section-wrap" id="contact">
          <p className="eyebrow"><span className="eyebrow-mark">05</span> OPEN CHANNEL</p>
          <div className="contact-line">
            <div>
              <h2 id="contact-title">Let’s build<br /><span>something useful.</span></h2>
              <p>Have an interesting problem or a good idea? I’d love to hear about it.</p>
            </div>
            <Button asChild size="lg">
              <a href="https://github.com/SolarianVulpine" rel="noreferrer" target="_blank">
                Find me on GitHub <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a aria-label="Torin Teale, back to top" className="wordmark" href="#home">
          <span aria-hidden="true" className="wordmark-mark">TT</span>
          <span>TORIN TEALE</span>
        </a>
        <span className="footer-note">Made with curiosity, in Tulsa.</span>
        <span className="copyright">© {currentYear} / END OF TRANSMISSION</span>
      </footer>
    </div>
  )
}

export default App
