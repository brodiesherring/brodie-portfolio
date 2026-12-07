import "@fontsource/hedvig-letters-serif/400.css";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "./hallmark.css";

import { Fragment } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { projects, type Project } from "@/pages/home";
import ExternalEmbed from "@/components/external-embed";
import PdfFlipBook from "@/components/pdf-flipbook";
import PhoneThread from "@/components/phone-thread";
import headshot from "@assets/headshot_brodie_1777736431387.png";
import engineFilm from "@assets/engine_film.mp4";
import enginePoster from "@assets/engine_film_poster.jpg";
import engineWire from "@assets/engine_wireframe.jpg";
import engineBrief from "@assets/engine_brief.jpg";
import engineBriefFull from "@assets/engine_brief_full.jpg";
import engineSubjects from "@assets/engine_subjects.jpg";
import engineVoice from "@assets/engine_voice.jpg";
import deckCalendar from "@assets/engine_slide_calendar.jpg";
import deckLearned from "@assets/engine_slide_learned.jpg";
import deckChanging from "@assets/engine_slide_changing.jpg";

const EMAIL = "brodiesherring@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/brodiesherring";

/* The Miro journey map case is held back from this version. */
/* Draft case, December 2026: copy for review, images still to come. */
const pipeline: Project = {
  id: "campaign-pipeline",
  number: "05",
  year: "2026",
  title: "The Campaign Engine",
  subtitle: "Claude skills that run fortnightly email production",
  role: "Solo build · Strategy + delivery",
  challenge:
    "Wizard puts a new campaign into market every fortnight, alternating catalogue weeks and promo weeks. Every cycle needs a digital plan, email briefs, wireframes and subject lines, and with a two-person digital team each of those competes for the same hours.",
  solution:
    "I turned each step into a Claude skill with its own rules, templates and checks, then chained them so one step’s output becomes the next step’s input. A customer voice profile, built from 1,247 Google reviews, feeds the briefs and subject lines so the copy sounds like real customers.",
  improvements: [
    "A pre-campaign digital plan built from last year’s email, Meta, organic and website results, ending in a campaign calendar",
    "Email briefs built from the creative workbook with my MASTER Method, delivered as Word documents ready for creative",
    "Separate brief skills for health emails and store-funded local area emails",
    "Wireframes laid out in Figma from the brand’s own email components",
    "Five subject lines per send across five strategies, with spam, truncation and TGA checks and an A/B test plan",
  ],
  metrics: [
    { value: "6", label: "Skills in the pipeline" },
    { value: "1,247", label: "Reviews behind the voice profile" },
    { value: "7 hrs → 2 hrs", label: "Time per campaign cycle" },
  ],
  imageUrl: "",
  imageAlt: "",
};

const cases = [...projects.filter((p) => p.id !== "pharmacy-customer-journey"), pipeline];
const byId = (id: string) => cases.find((p) => p.id === id)!;

/* Hedvig Letters Serif metrics, read from the font file (units per em 1000). */
const GUIDES = [
  { name: "Ascender", units: 800 },
  { name: "Cap height", units: 700 },
  { name: "x-height", units: 520 },
  { name: "Baseline", units: 0 },
  { name: "Descender", units: -247 },
];

function Nav() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <a className="nav__mark" href="#top">
          Brodie Sherring
        </a>
        <ul className="nav__links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#work">Work</a>
          </li>
        </ul>
        <button
          type="button"
          className="nav__icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          aria-pressed={dark}
        >
          {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        <a className="btn btn--quiet btn--sm" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero proof" id="top" aria-labelledby="hero-head">
      <div className="container hero__inner">
        <h1 id="hero-head" className="hero__head">
          <span className="measured">
            One marketer.
            <span className="guides" aria-hidden="true">
              {GUIDES.map((g) => (
                <span
                  key={g.name}
                  className="guide"
                  style={{ ["--u" as string]: g.units }}
                >
                  <span className="guide__readout">
                    {g.name} {g.units}
                  </span>
                </span>
              ))}
            </span>
          </span>
          <span className="hero__second">The output of a whole team.</span>
        </h1>
        <div className="hero__foot">
          <p className="lead">
            Strategy and creative, plus the systems that run them.
          </p>
          <div className="actions">
            <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
              Email me
            </a>
            <a className="btn btn--quiet" href="#work">
              See the work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-head">
      <div className="container about__grid">
        <figure className="about__photo crop crop--sheet">
          <img
            src={headshot}
            alt="Brodie Sherring portrait"
            width={1024}
            height={1280}
            fetchPriority="high"
          />
        </figure>
        <div className="about__text">
          <h2 id="about-head">Hi, I’m Brodie Sherring.</h2>
          <p className="lead">
            I lead loyalty and digital for a 34-store pharmacy group, reporting
            to the CEO and sitting in the leadership team. In the same week I’m
            setting direction with the executive team, I’m usually building the
            journey, the report or the AI skill that carries it out.
          </p>
          <p>
            My background takes in hospitality, loyalty, customer experience and
            creative work as well as marketing and AI. That mix means I look at a
            problem from the customer’s side, the store’s side and the systems
            side before I decide what to build.
          </p>
          <ul className="set about__list">
            <li>
              <h3>Leading</h3>
              <p>
                I run the digital and loyalty team and present to rooms of 60 or
                more, from our franchisee conference to Salesforce customer events.
              </p>
            </li>
            <li>
              <h3>Big problems</h3>
              <p>
                Give me something large, messy and high stakes. I’ll work out
                what has to happen, get the right people behind it and see it
                through.
              </p>
            </li>
            <li>
              <h3>In the weeds</h3>
              <p>
                I still build the work myself: SFMC journeys, Figma wireframes,
                Claude skills and dashboards. Doing the work keeps my plans honest.
              </p>
            </li>
            <li>
              <h3>Lifting others</h3>
              <p>
                I run a monthly AI roundtable and coach colleagues one to one, so
                what I build stays in the business after I hand it over.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function WorkIndex() {
  const order = ["ai-workflows-creatives", "ai-voice-agent", "conversational-ai", "ai-b2b-outreach", "campaign-pipeline"];
  return (
    <section className="work" id="work" aria-labelledby="work-head">
      <div className="container">
        <h2 id="work-head" className="work__head">
          Case studies that ship and scale.
        </h2>
        <p className="work__lede">Five separate projects, each written up in full below. Pick one to jump to it.</p>
        <ol className="index">
          {order.map((id, i) => {
            const p = byId(id);
            return (
              <li key={id}>
                <a href={`#${id}`} className="index__row">
                  <span className="index__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="index__title">{p.title}</span>
                  <span className="index__what">{p.subtitle}</span>
                  <time className="index__year">{p.year}</time>
                  <span className="index__arrow" aria-hidden="true">↓</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function CaseHead({ p, num }: { p: Project; num: number }) {
  return (
    <div className="case__head">
      <h2 id={`${p.id}-head`}>{p.title}</h2>
      <dl className="case__facts">
        <div>
          <dt>Case</dt>
          <dd>{num} of {cases.length}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>
            <time>{p.year}</time>
          </dd>
        </div>
        <div>
          <dt>What it is</dt>
          <dd>{p.subtitle}</dd>
        </div>
        <div>
          <dt>My part</dt>
          <dd>{p.role.replace(" · ", ", ")}</dd>
        </div>
      </dl>
    </div>
  );
}

function Story({ p }: { p: Project }) {
  return (
    <>
      <div className="story">
        <h3>The challenge</h3>
        <p>{p.challenge}</p>
      </div>
      <div className="story">
        <h3>The solution</h3>
        <p>{p.solution}</p>
      </div>
      {p.improvements && (
        <div className="story">
          <h3>What we shipped</h3>
          <ul className="shipped">
            {p.improvements.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Figures({ p }: { p: Project }) {
  if (!p.metrics.length) return null;
  return (
    <dl className="figures">
      {p.metrics.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd className="num">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function NextCase({ p }: { p: Project }) {
  const i = cases.findIndex((x) => x.id === p.id);
  const next = cases[i + 1];
  if (!next) return null;
  return (
    <a
      className="next"
      href={`#${next.id}`}
      onClick={(e) => {
        e.preventDefault();
        document
          .querySelector(`#${next.id}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <span className="next__label">Next case</span>
      <span className="next__title">{next.title}</span>
    </a>
  );
}

/* 01: Showcase. The deck on a sheet across the width, the story under it. */
function CaseDeck({ p }: { p: Project }) {
  return (
    <section className="case case--deck" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={1} />
        <div className="sheet crop crop--sheet">
          <PdfFlipBook url={p.pdfEmbedUrl!} title={p.pdfTitle ?? p.title} />
        </div>
        <div className="story-row">
          <Story p={p} />
        </div>
        <Figures p={p} />
        <NextCase p={p} />
      </div>
    </section>
  );
}

/* 02: Pinned. The demo and its screens hold still while the story scrolls. */
function CaseVoice({ p }: { p: Project }) {
  return (
    <section className="case case--pinned" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={2} />
        <div className="pinned">
          <div className="pinned__media">
            <div className="frame crop">
              <ExternalEmbed
                src={p.videoEmbedUrl!}
                className="embed"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                title={`${p.title}, video`}
                posterUrl={p.imageUrl}
              />
            </div>
            <div className="pinned__shots">
              {p.additionalImages?.map((img) => (
                <figure key={img.url} className="shot crop">
                  <img src={img.url} alt={img.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
          <div className="pinned__panels">
            <Story p={p} />
            <Figures p={p} />
          </div>
        </div>
        <NextCase p={p} />
      </div>
    </section>
  );
}

/* 03: Rows beside the thread itself, on the second paper. */
function CaseThread({ p }: { p: Project }) {
  return (
    <section className="case case--rows band" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={3} />
        <div className="rows-split">
          <figure className="rows-split__phone">
            <PhoneThread images={p.phoneThread!} />
            <figcaption>Form submission, AI qualification, booking confirmed.</figcaption>
          </figure>
          <div className="set rows">
            <Story p={p} />
            <div className="story">
              <h3>The results</h3>
              <Figures p={p} />
            </div>
          </div>
        </div>
        <NextCase p={p} />
      </div>
    </section>
  );
}

/* 04: Showcase. The walkthrough, then what it does as rows. */
function CaseOutreach({ p }: { p: Project }) {
  return (
    <section className="case case--walk" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={4} />
        <div className="walk">
          <div className="frame crop walk__video">
            <ExternalEmbed
              src={p.loomEmbedUrl!}
              className="embed"
              allow="fullscreen; autoplay; clipboard-write"
              title={`${p.title}, Loom walkthrough`}
            />
          </div>
          <div className="walk__side">
            <Figures p={p} />
          </div>
        </div>
        <div className="story-row">
          <Story p={p} />
        </div>
        <NextCase p={p} />
      </div>
    </section>
  );
}

/* One output from the pipeline, with a caption. */
function Output({ src, alt, caption, href, scroll }: { src: string; alt: string; caption: string; href?: string; scroll?: boolean }) {
  const img = <img src={src} alt={alt} loading="lazy" />;
  return (
    <figure className="output">
      <div className={scroll ? "output__frame output__frame--scroll" : "output__frame"} tabIndex={scroll ? 0 : undefined} aria-label={scroll ? `${alt}, scrollable` : undefined}>
        {href ? <a href={href} target="_blank" rel="noopener noreferrer">{img}</a> : img}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const STATIONS = [
  { name: "Pre-campaign plan", input: "Campaign path, last year’s results, outside signals", output: "Digital and CRM plan for the pre-campaign meeting" },
  { name: "Email brief", input: "Creative workbook and a theme for each slot", output: "Word brief ready for creative", branch: "Also: health emails, local area emails" },
  { name: "Wireframe", input: "The approved brief", output: "Figma layout built from the brand’s email components" },
  { name: "Subject lines", input: "The design and its offer", output: "Five options, compliance checks and an A/B plan" },
];

/* 05: the pipeline drawn as a process sheet, then the outputs. */
function CasePipeline({ p }: { p: Project }) {
  return (
    <section className="case case--pipeline band" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={5} />
        <div className="sheet crop crop--sheet process">
          <ol className="process__line">
            {STATIONS.map((s, i) => (
              <li key={s.name} className="station">
                <span className="station__step">Step {i + 1}</span>
                <h3>{s.name}</h3>
                <dl>
                  <dt>In</dt>
                  <dd>{s.input}</dd>
                  <dt>Out</dt>
                  <dd>{s.output}</dd>
                </dl>
                {s.branch && <p className="station__branch">{s.branch}</p>}
              </li>
            ))}
          </ol>
          <div className="process__voice">
            <h3>Customer voice profile</h3>
            <p>1,247 Google reviews, distilled into how customers talk. Loaded into the brief and subject line steps.</p>
          </div>
        </div>
        <figure className="film">
          <video src={engineFilm} poster={enginePoster} controls muted playsInline preload="none" />
          <figcaption>One campaign through all four steps: 7 hours by hand, 2 hours with the skills.</figcaption>
        </figure>
        <div className="deck">
          <h3 className="deck__head">Step 1 output: the plan deck</h3>
          <Output src={deckCalendar} href={deckCalendar} alt="Campaign calendar slide showing emails, banners, Meta ads, health posts and screen heroes by day" caption="The calendar: every email, banner, ad, post and screen change by day, with public holidays marked" />
          <Output src={deckLearned} href={deckLearned} alt="Slide listing what worked and what didn’t in last year’s campaign" caption="Last year’s results, read channel by channel" />
          <Output src={deckChanging} href={deckChanging} alt="Slide listing last year against this year for each channel" caption="What changes this year, each tied to a result" />
        </div>
        <div className="outputs">
          <Output src={engineSubjects} alt="Subject line sheet with five options, checks and an A/B test plan" caption="Subject lines: five strategies, every line checked, plus the test plan" />
          <Output src={engineWire} alt="Full email wireframe for a summer skincare catalogue send" caption="Wireframe: built in Figma from an email component library. Scroll it." scroll />
          <Output src={engineBrief} href={engineBriefFull} alt="First page of an email brief" caption="Brief: campaign header and copy blocks, products pulled from the workbook" />
          <Output src={engineVoice} alt="Customer voice profile sheet" caption="Voice profile: sample wording, the real file stays private" />
        </div>
        <p className="outputs__note">Demo campaign. Brands, products, prices and dates are made up.</p>
        <div className="story-row">
          <Story p={p} />
        </div>
        <Figures p={p} />
      </div>
    </section>
  );
}

/* 05: the board on the ink band. */
function CaseBoard({ p }: { p: Project }) {
  return (
    <section className="case case--board ink" id={p.id} aria-labelledby={`${p.id}-head`}>
      <div className="container">
        <CaseHead p={p} num={5} />
        <div className="frame crop board">
          <ExternalEmbed
            src={p.miroEmbedUrl!}
            className="embed"
            title={`${p.title}, Miro board`}
            posterUrl={p.imageUrl}
          />
        </div>
        <div className="story-row story-row--board">
          <Story p={p} />
          <Figures p={p} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-head">
      <div className="container contact__grid">
        <h2 id="contact-head" className="display-s">
          Let’s build something remarkable.
        </h2>
        <div className="contact__side">
          <p className="lead">
            Open to new projects. I’m always excited to work on new challenges
            and help bring innovative ideas to life. Let’s discuss how we can
            collaborate.
          </p>
          <div className="actions">
            <a className="btn btn--quiet" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a className="btn btn--quiet" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="contact__phone">Phone: 0400 152 193</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer proof">
      <div className="container">
        <p className="footer__mark" aria-hidden="true">
          Brodie Sherring
        </p>
        <div className="footer__row">
          <p className="footer__line">
            AI-native marketer. I build the systems that let a small team do
            the work of a big one.
          </p>
          <ul className="footer__links">
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </li>
          </ul>
        </div>
        <div className="footer__legal">
          <p>© {new Date().getFullYear()} Brodie Sherring. Built with care.</p>
          <p>Open to new projects, December 2026</p>
        </div>
      </div>
    </footer>
  );
}

export default function HallmarkHome() {
  return (
    <div className="hm">
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <WorkIndex />
        {(
          [
            [CaseDeck, "ai-workflows-creatives"],
            [CaseVoice, "ai-voice-agent"],
            [CaseThread, "conversational-ai"],
            [CaseOutreach, "ai-b2b-outreach"],
            [CasePipeline, "campaign-pipeline"],
          ] as const
        ).map(([C, id]) => (
          <Fragment key={id}>
            <C p={byId(id)} />
          </Fragment>
        ))}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
