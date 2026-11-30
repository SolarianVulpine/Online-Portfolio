import { ArrowDown, ArrowRight, ArrowUpRight, FileDown } from 'lucide-react'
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
    category: 'C · Command line',
    description:
      'A command-line tool that converts first, middle, and last names into RGB values and a matching hexadecimal color code, with selectable ASCII themes.',
    tags: ['C', 'CLI', 'RGB'],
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
    category: 'React · Web app',
    description:
      'A browser-based version of the name-to-color tool, preserving its original conversion logic and adding theme selection, a live palette preview, and copyable color values.',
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
    name: 'The Workshop E-Commerce Project',
    category: 'React · E-commerce',
    description:
      'An e-commerce frontend project centered on product discovery, cart management, customer profiles, and order history.',
    tags: ['React', 'TypeScript', 'E-commerce'],
    screenshots: [],
    githubUrl: 'https://github.com/SolarianVulpine/TheWorkshopFinalProject/blob/main/README.md',
  },
]

const capabilities = [
  'Product design',
  'Frontend engineering',
  'Design systems',
  'Creative direction',
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a aria-label="Torin Teale, home" className="wordmark" href="#home">
          <span className="wordmark-mark">t.</span>
          <span>Torin Teale</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability" href="#contact">
          <span aria-hidden="true" className="availability-dot" />
          <span>Designer &amp; developer</span>
        </a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span>Independent designer &amp; developer</span></p>
            <h1 id="hero-title">
              Making digital
              <br />
              feel a little more
              <br />
              <span className="serif-accent">human.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-intro">
                I’m Torin — a designer and developer partnering with thoughtful people
                to turn ambitious ideas into useful, beautiful things.
              </p>
              <Button asChild size="lg">
                <a href="#work">
                  Explore selected work <ArrowDown aria-hidden="true" size={16} />
                </a>
              </Button>
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-caption">
              <span>Curiosity,</span>
              <span>made tangible.</span>
            </div>
            <span className="art-index">FIG. 01 — 2025</span>
          </div>
          <div aria-label="Scroll to selected work" className="hero-scroll">
            <span>Scroll to explore</span><span className="scroll-line" />
          </div>
        </section>

        <section aria-labelledby="work-title" className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A few things I’ve built</p>
              <h2 id="work-title">Selected work<span className="heading-period">.</span></h2>
            </div>
            <span className="section-count">( C · REACT · E-COMMERCE )</span>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <span className="project-number">{project.number}</span>
                  {project.screenshots.length > 0 ? (
                    <div className={`project-screenshots ${project.screenshots.length > 1 ? 'has-secondary' : ''}`}>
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
                    <div aria-label="Project screenshot not provided yet" className="project-screenshot-missing" role="img">
                      <span>Project screenshot needed</span>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-title-line">
                    <h3>{project.name}</h3>
                    <span>{project.category}</span>
                  </div>
                  <p>{project.description}</p>
                  <div aria-label={`${project.name} links`} className="project-links">
                    <a href={project.githubUrl} rel="noreferrer" target="_blank">
                      GitHub README <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} rel="noreferrer" target="_blank">
                        Live project <ArrowUpRight aria-hidden="true" size={14} />
                      </a>
                    ) : (
                      <span className="project-no-live">No live demo</span>
                    )}
                  </div>
                  <ul aria-label={`${project.name} disciplines`} className="tag-list">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-title" className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div>
              <p className="eyebrow">A little about me</p>
              <h2 id="about-title">
                Good work lives
                <br />
                <span className="serif-accent">between</span> disciplines.
              </h2>
              <img
                alt="Torin Teale"
                className="about-photo"
                src={personalPhoto}
              />
            </div>
            <div className="about-copy">
              <p className="about-lede">
                I’m Torin Teale, a designer and developer focused on making digital
                experiences feel clear, thoughtful, and human.
              </p>
              <p>
                I bring design and technology into the same conversation — early,
                often, and with an open mind. I care about the details, the people
                behind the pixels, and the difference good design can make.
              </p>
              <ul aria-label="Capabilities" className="capability-list">
                {capabilities.map((capability) => (
                  <li key={capability}><span aria-hidden="true">↗</span>{capability}</li>
                ))}
              </ul>
              <a className="text-link" href="#contact">
                A bit more about how I work <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="resume-title" className="resume-section section-wrap" id="resume">
          <div className="resume-panel">
            <div>
              <p className="eyebrow">Draft resume · PDF</p>
              <h2 id="resume-title">A little more about my path.</h2>
              <p className="resume-description">
                Download my current draft resume for an overview of my experience
                and skills.
              </p>
            </div>
            <Button asChild size="lg" variant="outline">
              <a download href="/resume.pdf">
                Download resume <FileDown aria-hidden="true" size={17} />
              </a>
            </Button>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section section-wrap" id="contact">
          <p className="eyebrow">Have a good one in mind?</p>
          <div className="contact-line">
            <h2 id="contact-title">Let’s make it <span className="serif-accent">matter.</span></h2>
            <Button asChild size="lg">
              <a href="https://github.com/SolarianVulpine" rel="noreferrer" target="_blank">
                Connect on GitHub <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a aria-label="Torin Teale, back to top" className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">t.</span><span>Torin Teale</span>
        </a>
        <span className="footer-note">Thoughtfully made, wherever you are.</span>
        <div className="social-links">
          <a aria-label="GitHub profile" href="https://github.com/SolarianVulpine" rel="noreferrer" target="_blank"><span aria-hidden="true" className="social-mark">gh</span></a>
        </div>
        <span className="copyright">© {currentYear} Torin Teale</span>
      </footer>
    </div>
  )
}

export default App
