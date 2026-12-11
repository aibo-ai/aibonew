import SEO from '@/components/SEO';
import { PrintPage, Crumb, SecHead, CtaSection, InfoCards, Faq } from '@/components/print';
import { HEADINGS } from '@/components/print/headings';
import ContactInfoPanel from '@/components/contact/ContactInfoPanel';
import ContactForm from '@/components/contact/ContactForm';
import '@/components/print/company/contact.css';

const NEXT_STEPS = [
  { n: '01', title: 'Pick a time or send a note',
    text: 'Book a free 30-minute slot on our calendar, or use the form to tell us what you are working on. Either way, a person reads it, not a bot.' },
  { n: '02', title: 'We do our homework',
    text: 'Before the call we look at your site, your search and AI visibility, and the goals you shared, so the conversation starts with specifics.' },
  { n: '03', title: 'You leave with a clear next move',
    text: 'You get an honest view of the highest-impact step for your marketing or technology. If we are a good fit, a scoped proposal follows.' },
];

const FAQ = [
  { q: 'Is the strategy session really free?',
    a: 'Yes. The 30-minute session costs nothing and carries no obligation. You can also use it simply to get a second opinion on your plans.' },
  { q: 'What should I prepare for the call?',
    a: 'Your website address, the goal you care about most this quarter, and any numbers you already track. That is enough for a useful conversation.' },
  { q: 'Do you work with companies outside India?',
    a: 'Yes. We are based in Bengaluru and work with brands in India and abroad. Calls happen over video, so location is rarely an issue.' },
  { q: 'Can we start with one service and add more later?',
    a: 'Yes. Our work is modular. You can begin with SEO, GEO or a single automation and expand once the first piece shows results.' },
];

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact MyAibo — Book a Free Strategy Session"
        description="Book a free 30-minute strategy call with MyAibo. No commitment, just a clear view of your highest-impact marketing or technology move. Pick a time."
        path="/contact"
      />
      <PrintPage className="pg-contact" headings={HEADINGS.contact}>
        <div data-testid="contact-page">
          {/* Hero */}
          <section className="hero-c" aria-labelledby="h-hero">
            <div className="wrap">
              <Crumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
              <div className="row">
                <div className="hero-copy">
                  <p className="kicker">Let&rsquo;s Talk</p>
                  <h1 className="display" style={{ marginTop: 'var(--pr-s2)' }} id="h-hero">Get in touch. Let&rsquo;s talk growth.</h1>
                  <p className="lead">Let&rsquo;s discuss how we can help grow your brand.</p>
                </div>
                <div className="hero-big stat">
                  <p className="stat-n">30 min</p>
                  <p className="stat-c">free strategy session: no commitment, just clarity on your next move</p>
                </div>
              </div>
            </div>
          </section>

          {/* Reach us: details on the left, the letter on the right */}
          <section className="sec paper-white" id="reach" aria-labelledby="h-reach">
            <div className="wrap">
              <SecHead id="h-reach" name="Reach us" lead="Two ways" pay="to start." />
              <div className="ways">
                <ContactInfoPanel />
                <ContactForm />
              </div>
            </div>
          </section>

          <InfoCards id="next-steps" name="What happens next" lead="Three steps," pay="no pressure." items={NEXT_STEPS} />

          <Faq items={FAQ} page="/contact" intro="Quick answers before you book." />

          <CtaSection page="/contact" />
        </div>
      </PrintPage>
    </>
  );
}
