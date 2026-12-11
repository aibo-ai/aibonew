import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import { PrintPage, Crumb, SecHead, CtaSection, ArrowRight, InfoCards } from '@/components/print';
import { HEADINGS } from '@/components/print/headings';
import { metricLabel, splitMetrics, headlineOf } from '@/components/print/company/caseStudy';
import { BACKEND_URL } from '@/lib/constants';
import { STATIC_CASE_STUDIES } from '@/data/caseStudiesData';
import '@/components/print/company/cases.css';

const INDEX_DESCRIPTION =
  'Real client results from MyAibo: domain authority doubled for a TMS platform, +391% organic search and 500K+ daily mentions tracked. Read each case study.';

// Built from whatever is actually published, so this can't drift out of
// sync with the page's real content the way a hand-written description can
// once case studies are added or removed.
function CaseStudyCard({ study }) {
  const { stats, timeframe } = splitMetrics(study.metrics);
  const to = `/case-study/${study.id}`;
  const headline = headlineOf(study);
  return (
    <article className="case">
      <div className="rule" aria-hidden="true"><i /><span /></div>
      <div className="tags">
        {study.industry && <b>{study.industry}</b>}
        {study.service && <span>{study.service}</span>}
      </div>
      <div className="body">
        <h3><Link to={to}>{headline}</Link></h3>
        {study.client && <p className="client">{study.client}</p>}
        {study.excerpt && <p className="d">{study.excerpt}</p>}
        <p className="more"><Link className="link" to={to} aria-label={`Read the case study: ${headline}`}>Read the case study <ArrowRight /></Link></p>
      </div>
      {(stats.length > 0 || study.result) && (
        <div className="keys">
          <h4>Key results</h4>
          {stats.length > 0 ? (
            <dl>
              {stats.map(([k, v]) => (
                <div key={k}><dt>{v}</dt><dd>{metricLabel(k)}</dd></div>
              ))}
            </dl>
          ) : (
            <p className="res">{study.result}</p>
          )}
          {timeframe && <p className="when">Measured over {timeframe}</p>}
        </div>
      )}
    </article>
  );
}

const HOW_WE_MEASURE = [
  { n: 'Marketing results', title: 'Search, AI visibility and demand', to: '/solutions/seo', cta: 'See SEO services',
    text: 'For SEO, GEO and content work we track rankings, domain authority, organic sessions, AI citations and the leads that follow, against a baseline taken before we start.' },
  { n: 'Technical results', title: 'Products and automations in production', to: '/solutions/full-stack', cta: 'See full-stack services',
    text: 'For engineering and AI automation projects we report what shipped, who uses it and what it changed: hours saved, data processed or engagement gained.' },
  { n: 'Your project', title: 'Results you can verify', to: '/contact', cta: 'Book a strategy session',
    text: 'Want numbers like these for your business? Book a free 30-minute session and we will show you where the biggest gain is likely to come from.' },
];

export default function CaseStudiesPage() {
  const [cmsCaseStudies, setCmsCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCaseStudies = useCallback(async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/admin/public/case-studies`);
      const data = await response.json();
      setCmsCaseStudies(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('[CaseStudiesPage] Failed to fetch case studies:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCaseStudies();
  }, [fetchCaseStudies]);

  // Bundled case studies render immediately (and in the prerendered HTML);
  // CMS entries join them once the fetch lands.
  const staticIds = new Set(STATIC_CASE_STUDIES.map((cs) => cs.id));
  const caseStudies = [...STATIC_CASE_STUDIES, ...cmsCaseStudies.filter((cs) => !staticIds.has(String(cs.id)))];

  return (
    <>
      <SEO
        title="Client Case Studies & Results | MyAibo"
        description={INDEX_DESCRIPTION}
        path="/case-studies"
      />
      <PrintPage className="pg-cases" headings={HEADINGS["case-studies"]}>
        {/* Hero */}
        <section className="hero-cs" aria-labelledby="h-hero">
          <div className="wrap">
            <Crumb items={[{ label: 'Home', to: '/' }, { label: 'Resources' }, { label: 'Case Studies' }]} />
            <p className="kicker">Proof, Not Promises</p>
            <h1 className="display" id="h-hero">Case studies. Measurable outcomes.</h1>
            <p className="lead">Real challenges. Real results.</p>
          </div>
        </section>

        {/* Client work: an index of prints */}
        <section className="sec paper-white" id="work" aria-labelledby="h-work">
          <div className="wrap">
            <SecHead id="h-work" name="Client work" lead="Results we can" pay="show you." />
            {loading && caseStudies.length === 0 ? (
              <p className="empty" role="status">Loading case studies&hellip;</p>
            ) : caseStudies.length === 0 ? (
              <p className="empty">No case studies available yet</p>
            ) : (
              <div className="cases">
                {caseStudies.map((study) => <CaseStudyCard key={study.id} study={study} />)}
              </div>
            )}
          </div>
        </section>

        <InfoCards
          id="measure"
          name="How we measure"
          lead="Numbers agreed"
          pay="up front."
          intro="Each case study below follows the same pattern: the problem the client brought us, what we built or changed, and the measured result over a stated timeframe."
          items={HOW_WE_MEASURE}
        />

        <CtaSection page="/case-studies" />
      </PrintPage>
    </>
  );
}
