import SEO from "@/components/SEO";
import { PrintPage, Crumb, BookButton, TextLink, SecHead, CtaSection, ArrowRight, InfoCards } from "@/components/print";
import { HEADINGS } from '@/components/print/headings';
import "@/components/print/company/about.css";

const PAGE = "/about";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support" },
];

const founders = [
  {
    initials: "TB",
    name: "Tathagat Bagchi",
    role: "Co-Founder",
    background: "Flipkart · InMobi",
    description: "Sales leader with 15+ years at Flipkart and InMobi. Now making AI-driven solutions accessible.",
    linkedin: "https://www.linkedin.com/in/tathagatbagchi/",
  },
  {
    initials: "VK",
    name: "Vamsi Krishna Kaki",
    role: "Co-Founder",
    background: "Zomato · Leena.ai",
    description: "Marketing leader with 15+ years at Zomato and Leena.ai. Now combining product thinking with AI to create transformative solutions.",
    linkedin: "https://www.linkedin.com/in/vamsi-krishna-kaki-3a502229/",
  },
];

const practices = [
  { n: "Generative Engine Optimization", title: "Get named by AI answers", to: "/solutions/geo", cta: "See GEO services",
    text: "We make your brand the source ChatGPT, Perplexity, Gemini and Google AI Overviews quote, through entity work, citations and community presence." },
  { n: "Answer Engine Optimization", title: "Own featured snippets and voice answers", to: "/solutions/aeo", cta: "See AEO services",
    text: "Structured answers, schema and FAQ architecture that win People Also Ask boxes, featured snippets and spoken results." },
  { n: "Search Engine Optimization", title: "Organic authority that compounds", to: "/solutions/seo", cta: "See SEO services",
    text: "Technical fixes, topical authority and programmatic page systems that keep ranking long after the campaign ends." },
  { n: "Content Marketing", title: "Content that ranks and converts", to: "/solutions/content-marketing", cta: "See content services",
    text: "Original research, expert-led articles and distribution loops built for B2B buyers and the AI systems that brief them." },
  { n: "AI Automations", title: "An AI workforce for repeat work", to: "/solutions/ai-automations", cta: "See AI automations",
    text: "Production AI agents and workflows for lead capture, support, outreach and operations, so your team spends time on judgement calls." },
  { n: "Full-Stack Development", title: "Products built for how you work", to: "/solutions/full-stack", cta: "See full-stack services",
    text: "AI-native web apps, RAG systems and integrations with the CRMs and databases you already run, shipped to production." },
];

const principles = [
  { n: "01", title: "Marketing and engineering in one team",
    text: "The people who plan your search and content strategy sit with the engineers who build your site, agents and data pipelines. Nothing gets lost in a handoff between agencies." },
  { n: "02", title: "Modular, built to scale",
    text: "Every engagement is assembled from tested frameworks, so you can start with one practice and add more as you grow, without rebuilding what already works." },
  { n: "03", title: "Measured by outcomes",
    text: "We agree the numbers that matter before work starts, whether that is AI citations, rankings, qualified leads or hours saved, and report against them as the work runs." },
];

const testId = (s) => s.toLowerCase().replace(/\s+/g, "-");

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About MyAibo — Marketing & AI Technology Agency"
        description="Founded by veterans from Flipkart, InMobi, Zomato, and Leena.ai. MyAibo combines deep marketing and AI engineering expertise under one roof."
        path="/about"
      />
      <PrintPage className="pg-about" headings={HEADINGS.about}>
        {/* Hero: the vision inside a paper arch cut from a plum ink field */}
        <section className="hero" data-testid="about-vision-section" aria-labelledby="h-hero">
          <div className="wrap">
            <Crumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />
            <p className="kicker" style={{ marginTop: "var(--pr-s2)" }}>About MyAibo</p>
            <figure className="arch">
              <img src="/print/company/about-arch.webp" width="1600" height="1000" alt="Printed paper arch framing the MyAibo vision" />
              <div className="arch-in">
                <h1 className="display" id="h-hero">Our Vision: To empower every client to grow without limits</h1>
                <div className="actions">
                  <BookButton page={PAGE} placement="hero" />
                  <TextLink to="/case-studies">View Case Studies</TextLink>
                </div>
              </div>
              <div className="arch-stat stat">
                <p className="stat-n">30+</p>
                <p className="stat-c">years of combined experience: Flipkart, InMobi, Zomato &amp; Leena.ai</p>
              </div>
            </figure>
          </div>
        </section>

        {/* By the numbers: a three-step ladder */}
        <section className="sec" id="numbers" data-testid="about-stats-section" aria-labelledby="h-numbers">
          <div className="wrap">
            <SecHead id="h-numbers" name="By the numbers" lead="A boutique team," pay="measured by outcomes." />
            <div className="ladder">
              {stats.map((s, i) => (
                <div className="rung" key={s.label} data-testid={`stat-${testId(s.label)}`}>
                  <p className="n">{String(i + 1).padStart(2, "0")}</p>
                  <p className="stat-n">{s.value}</p>
                  <p className="stat-c">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founders: printed monograms */}
        <section className="sec paper-white" id="founders" data-testid="about-founders-section" aria-labelledby="h-founders">
          <div className="wrap">
            <SecHead id="h-founders" name="Founders" lead="Industry veterans," pay="30+ years combined.">
              <p className="intro">
                Industry veterans with 30+ years of combined experience. They bring a unique perspective on building scalable technology, informed by experience spanning early-stage startups to billion-dollar enterprises.
              </p>
            </SecHead>
            <div className="founders">
              {founders.map((f) => (
                <article className="founder" key={f.name} data-testid={`founder-${testId(f.name)}`}>
                  <div className="monogram" aria-hidden="true">{f.initials}</div>
                  <div>
                    <h4>{f.name}</h4>
                    <p className="role"><b>{f.role}</b>{f.background}</p>
                    <p className="bio">{f.description}</p>
                    <p>
                      <a className="link" href={f.linkedin} target="_blank" rel="noopener noreferrer" data-testid={`linkedin-${testId(f.name)}`}>
                        Connect on LinkedIn <ArrowRight />
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <InfoCards
          id="practices"
          className="paper-white"
          name="What we do"
          lead="Six practices,"
          pay="one partner."
          intro="MyAibo is a boutique agency based in Bengaluru. We build custom AI workforces and run full-funnel marketing for brands in India and beyond, on modular frameworks designed around each client's growth."
          items={practices}
        />

        <InfoCards id="how-we-work" name="How we work" lead="Built to" pay="compound." items={principles} />

        <CtaSection page={PAGE} />
      </PrintPage>
    </>
  );
}
