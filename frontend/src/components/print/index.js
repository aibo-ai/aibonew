// Shared building blocks for "Print room" pages (styles in src/styles/print.css,
// everything scoped under .pr). Page-specific layout lives with each page.
import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CASE_LINKS, PAGE_PROOF } from "@/data/internalLinks";
import { BOOKING_URL } from "@/lib/constants";
import { trackBookingClick } from "@/lib/analytics";
import { ArrowRight, Statement } from "@/components/sections/home/parts";
import "@/styles/print.css";

export { ArrowRight, ArrowUpRight, ArrowUp, Statement, Stat } from "@/components/sections/home/parts";

const HeadingContext = createContext({});

/** How a section heading on this page is laid out ("c", "l", "s" or "s-top"); see headings.js. */
export function useHeading(id) {
  return useContext(HeadingContext)[id] || "l";
}

/** Page wrapper: <main class="pr">. Pass extra classes for page-specific CSS hooks,
 *  and the page's heading layouts (an entry of HEADINGS in headings.js). */
export function PrintPage({ className = "", headings = {}, children }) {
  return (
    <HeadingContext.Provider value={headings}>
      <main className={`pr ${className}`.trim()}>{children}</main>
    </HeadingContext.Provider>
  );
}

/** Breadcrumb trail. items: [{ label, to? }]; the last item is the current page. */
export function Crumb({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <p className="crumb">
        {items.map((it, i) => (
          <span key={i}>{it.to && i < items.length - 1 ? <Link to={it.to}>{it.label}</Link> : it.label}</span>
        ))}
      </p>
    </nav>
  );
}

/** Calendly booking button with the site's conversion tracking. */
export function BookButton({ page, placement, size = "lg", label = "Book Free Strategy Session" }) {
  return (
    <a
      className={`btn btn-primary${size === "lg" ? " btn-lg" : ""}`}
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackBookingClick({ page, placement })}
    >
      {label}
    </a>
  );
}

/** Arrow text link; internal paths use the router, others open as plain anchors. */
export function TextLink({ to, children, className = "link" }) {
  const external = /^(https?:|mailto:)/.test(to);
  if (external) {
    return <a className={className} href={to} target={to.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{children} <ArrowRight /></a>;
  }
  if (to.startsWith("#")) return <a className={className} href={to}>{children} <ArrowRight /></a>;
  return <Link className={className} to={to}>{children} <ArrowRight /></Link>;
}

/** Standard section head: a visually hidden section name and a two-beat statement,
 *  centred, left or split with its supporting text, as the page's headings say. */
export function SecHead({ id, name, lead, pay, children }) {
  const layout = useHeading(id);
  const split = layout.startsWith("s");
  const cls = `hd hd-${split ? "s" : layout}${layout === "s-top" ? " hd-top" : ""}`;
  return (
    <div className={cls}>
      <h2 className="sec-name" id={id}>{name}</h2>
      <Statement lead={lead} pay={pay} />
      {split ? children && <div className="hd-x">{children}</div> : children}
    </div>
  );
}

/** FAQ block: intro on the left, accordion on the right. First item starts open. */
export function Faq({ items, intro = "Here's what founders and marketing leads ask us most.", page, id = "faq" }) {
  const [open, setOpen] = useState(0);
  const centred = useHeading("faq") === "c";
  if (!items || items.length === 0) return null;
  return (
    <section className="sec paper-white" id={id} aria-labelledby={`h-${id}`}>
      <div className="wrap">
        <div className={centred ? "faq faq-c" : "faq"}>
          <div className="faq-side">
            <h2 className="sec-name" id={`h-${id}`}>FAQ</h2>
            <Statement lead="Everything you need" pay="to know." />
            <p className="intro">{intro}</p>
            <p className="actions" style={{ marginTop: "var(--pr-s3)" }}>
              <a className="link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackBookingClick({ page, placement: "faq" })}>
                Book a call <ArrowRight />
              </a>
            </p>
          </div>
          <div className="faq-list">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className="q" key={f.q}>
                  <h4>
                    <button type="button" aria-expanded={isOpen} aria-controls={`${id}-a${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                      {f.q}<span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </h4>
                  <p id={`${id}-a${i}`} hidden={!isOpen}>{f.a}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Testimonial printed over a tint disc. */
export function Quote({ text, name, role, initials }) {
  const centred = useHeading("quote") === "c";
  return (
    <figure className={centred ? "quote qc" : "quote"}>
      <img className="quote-disc print" src="/home/quote-disc.webp" width="1000" height="1000" loading="lazy" alt="Printed ink disc behind the client quote" />
      <blockquote><p>{text}</p></blockquote>
      <figcaption>
        {initials && <span className="mono" aria-hidden="true">{initials}</span>}
        <span>{name && <b style={{ color: "var(--pr-ink)", fontWeight: 500 }}>{name}</b>}{name && role ? ", " : ""}{role}</span>
      </figcaption>
    </figure>
  );
}

/** Closing call to action with the seedling print. Same on every page. */
export function CtaSection({ page }) {
  return (
    <section className="sec" id="start" aria-labelledby="h-start">
      <div className="wrap row cta-row">
        <div className="cta-copy">
          <h2 className="sec-name" id="h-start">Get started</h2>
          <Statement as="h3" className="cta-title" lead="Ready to" pay="start growing?" />
          <div className="actions"><BookButton page={page} placement="final_cta" /></div>
          <p className="terms"><span>Free</span><span>No commitment</span><span>30 minutes</span></p>
        </div>
        <img
          className="seedling print"
          src="/home/seedling.webp"
          width="900"
          height="1100"
          loading="lazy"
          alt="A seedling with two leaves and an amber bud, printed over a pale purple sun."
        />
      </div>
    </section>
  );
}

/** A titled grid of short cards. Each item: { n, title, text, to?, cta? }. */
export function InfoCards({ id, name, lead, pay, intro, items, className = "" }) {
  if (!items || items.length === 0) return null;
  return (
    <section className={`sec ${className}`.trim()} id={id} aria-labelledby={`h-${id}`}>
      <div className="wrap">
        <SecHead id={`h-${id}`} name={name} lead={lead} pay={pay}>
          {intro && <p className="intro">{intro}</p>}
        </SecHead>
        <div className="proof info">
          {items.map((it) => (
            <article className="card proof-card info-card" key={it.title}>
              {it.n && <p className="n">{it.n}</p>}
              <h4>{it.to ? <Link to={it.to}>{it.title}</Link> : it.title}</h4>
              <p className="t">{it.text}</p>
              {it.to && <TextLink to={it.to}>{it.cta || "Learn more"}</TextLink>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Results" block on service pages: links to the matching case studies and
 *  any further reading, so proof pages get links from where buyers arrive. */
export function ProofLinks({ page }) {
  const proof = PAGE_PROOF[page];
  if (!proof) return null;
  const cases = (proof.cases || []).filter((id) => CASE_LINKS[id]);
  const reading = proof.reading || [];
  if (!cases.length && !reading.length) return null;
  return (
    <section className="sec proof-sec" aria-labelledby="h-proof">
      <div className="wrap">
        <SecHead id="h-proof" name="Results" lead={cases.length ? "See it" : "Keep"} pay={cases.length ? "in practice." : "reading."} />
        <div className="proof">
          {cases.map((id) => (
            <article className="card proof-card" key={id}>
              <p className="n">Case study · {CASE_LINKS[id].kicker}</p>
              <h4><Link to={`/case-study/${id}`}>{CASE_LINKS[id].text}</Link></h4>
              <TextLink to={`/case-study/${id}`}>Read the case study</TextLink>
            </article>
          ))}
          {reading.map((r) => (
            <article className="card proof-card" key={r.to}>
              <p className="n">{r.to.startsWith("/blog/") ? "From the blog" : "Related service"}</p>
              <h4><Link to={r.to}>{r.text}</Link></h4>
              <TextLink to={r.to}>{r.to.startsWith("/blog/") ? "Read the article" : "See the service"}</TextLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
