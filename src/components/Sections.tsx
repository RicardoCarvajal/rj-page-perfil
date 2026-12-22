import { memo } from 'react';
import { useLang } from '../i18n';
import { Reveal, T, stagger } from '../motion';
import { AWS_CERTS, COURSES, INVOICEFAST, IUTEPAL, LINKEDIN, MAIL, type Key } from '../content';
import { MailLink } from './MailLink';

const B = import.meta.env.BASE_URL;

function Head({ h, p, id }: { h: Key; p: Key; id: string }) {
  return (
    <Reveal className="section-head">
      <h2 id={id}><T k={h} /></h2>
      <p><T k={p} /></p>
    </Reveal>
  );
}

export function Experience() {
  const { t } = useLang();
  const rows: Array<[Key, Key, string]> = [
    ['co1', 'exp1', '2023–2026'],
    ['co2', 'exp2', '2018–2023'],
    ['co3', 'exp3', '2013–2018'],
  ];
  return (
    <section className="section" id="experiencia" aria-labelledby="exp-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <Head h="expH" p="expP" id="exp-h" />
            <ul className="rows">
              {rows.map(([name, k, years], i) => (
                <Reveal as="li" key={name} delay={stagger(i, 0.1)}>
                  <span className="rows__name"><T k={name} /></span><p><T k={k} /></p><span className="rows__value">{years}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="frame frame--photo photo-frame span-6 start-7" delay={0.1}>
            <img loading="lazy" className="frame__img" src={`${B}img/ricardo-mirador.jpg`} alt={t('altExp')} style={{ objectPosition: '50% 40%' }} width={1000} height={1250} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function InvoiceFast() {
  const { t } = useLang();
  return (
    <section className="section" id="invoicefast" aria-labelledby="if-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-5">
            <Reveal><h2 id="if-h"><T k="ifH" /></h2></Reveal>
            <Reveal delay={0.06}><p className="t-lead"><T k="ifP" /></p></Reveal>
            <ul className="if-facts">
              {(['if1', 'if2', 'if3'] as Key[]).map((k, i) => <Reveal as="li" key={k} delay={stagger(i, 0.12)}><T k={k} /></Reveal>)}
            </ul>
            <Reveal delay={0.3}><p><a className="link" href={INVOICEFAST} target="_blank" rel="noopener"><T k="ifLink" /></a></p></Reveal>
          </div>
          <Reveal className="frame frame--split span-6 start-7" delay={0.1}>
            <div className="stage stage--fade-br">
              <div className="shot"><img loading="lazy" src={`${B}img/invoicefast-caja.webp`} alt={t('altCaja')} width={1280} height={800} /></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* The one still diagram: drawn by the kit's diagram.js into this element, so React renders it once
   and never touches it again (memo, no props) */
const DIAGRAM = JSON.stringify({
  layout: 'hub', ground: 'none', motion: { pulse: 'none' }, iconBase: `${B}kit/icons`,
  alt: 'Las cajas registradoras conectadas con SAP CAR, Hacienda, AWS Lambda, Python, Java, Django, Telegram, n8n y Gemini.',
  center: { label: 'Cajas registradoras', icon: 'ui:store' },
  spokes: [
    { label: 'SAP CAR', icon: 'logos:sap' }, { label: 'Hacienda', icon: 'ui:landmark' },
    { label: 'AWS Lambda', icon: 'logos:aws-lambda' }, { label: 'Python', icon: 'python' },
    { label: 'Java', icon: 'java' }, { label: 'Django', icon: 'django' }, { label: 'Telegram', icon: 'telegram' },
    { label: 'n8n', icon: 'n8n' }, { label: 'Gemini', icon: 'gemini' },
  ],
});
const Diagram = memo(function Diagram() {
  return <div className="dg" data-diagram={DIAGRAM} />;
});

export function Projects() {
  const rows: Array<[Key, Key, string]> = [
    ['p5H', 'p5P', '2026'], ['p6H', 'p6P', '2025'], ['p4H', 'p4P', '2025'], ['p1H', 'p1P', '2024'],
    ['p2H', 'p2P', '2022'], ['p7H', 'p7P', '2021'], ['p3H', 'p3P', '2018'], ['p8H', 'p8P', '2015'],
  ];
  return (
    <section className="section" id="proyectos" aria-labelledby="proj-h">
      <div className="wrap">
        <Head h="projH" p="projP" id="proj-h" />
        <div className="grid grid--top">
          <ul className="rows span-5">
            {rows.map(([h, p, y], i) => (
              <Reveal as="li" key={h} delay={stagger(i)}>
                <span className="rows__name"><T k={h} /></span><p><T k={p} /></p><span className="rows__value">{y}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal className="frame diagram-frame diagram-frame--sticky span-6 start-7" delay={0.1}><Diagram /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function References() {
  const quotes: Array<[Key, string, string, Key]> = [
    ['q1', 'LM', 'Luis Maestre', 'q1R'],
    ['q2', 'JA', 'Jescor Manuel Alvarado Zerpa', 'q2R'],
    ['q3', 'AR', 'Ander Rivero', 'q3R'],
  ];
  return (
    <section className="section" id="referencias" aria-labelledby="ref-h">
      <div className="wrap">
        <Head h="refH" p="refP" id="ref-h" />
        <div className="grid quotes">
          {quotes.map(([q, ini, name, role], i) => (
            <Reveal as="figure" className="quote span-4" key={name} delay={stagger(i, 0.04)}>
              <blockquote><T k={q} /></blockquote>
              <div className="person"><span className="avatar" aria-hidden="true">{ini}</span><span><span className="person__name">{name}</span><span className="person__role"><T k={role} /></span></span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  const { t } = useLang();
  return (
    <section className="section" id="formacion" aria-labelledby="edu-h">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="edu-h"><T k="eduH" /></h2>
          <p><T k="eduP" /> <a className="inline-link" href={IUTEPAL} target="_blank" rel="noopener">IUTEPAL</a> <T k="eduP2" /></p>
        </Reveal>
        <div className="grid grid--top">
          <div className="span-5 stack-4">
            <Reveal><h3 className="t-card"><T k="certH" /></h3></Reveal>
            <Reveal delay={0.05}><p><T k="certP" /></p></Reveal>
            <Reveal delay={0.08}><p className="t-small muted"><T k="certId" /></p></Reveal>
            <ul className="rows cert-rows">
              {AWS_CERTS.map(([name, d], i) => (
                <Reveal as="li" key={name} delay={stagger(i, 0.1)}>
                  <span className="rows__name">{name}</span><span className="rows__value"><T k={d} /></span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="frame cert-frame span-6 start-7" delay={0.1}>
            <img loading="lazy" className="cert-badge" src={`${B}img/aws-certified-ai-practitioner.png`} alt={t('altBadge')} width={480} height={480} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Courses() {
  return (
    <section className="section" id="cursos" aria-labelledby="courses-h">
      <div className="wrap">
        <Head h="coursesH" p="coursesP" id="courses-h" />
        <div className="grid grid--top">
          {COURSES.map((col, c) => (
            <ul className={`rows span-6${c ? ' start-7' : ''}`} key={c}>
              {col.map((x, i) => (
                <Reveal as="li" key={x.key ?? x.name} delay={stagger(i, c * 0.1)}>
                  <span className="rows__name">{x.key ? <T k={x.key} /> : x.name}</span>
                  <span className="rows__by muted">{x.by}</span>
                  <span className="rows__value">{x.date === '2023' ? '2023' : <T k={x.date} />}</span>
                </Reveal>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const { t } = useLang();
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <Reveal className="closing__cta">
          <div className="section-head">
            <h2 id="close-h"><T k="closeH" /></h2>
            <p><T k="closeP" /></p>
          </div>
          <MailLink href={MAIL} className="mail-link mail-link--xl" />
        </Reveal>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">Ricardo Carvajal</a>
              <p className="footer__lede"><T k="lede" /></p>
            </div>
            <div className="span-2 footer__col"><h3><T k="navExp" /></h3><ul><li><a href="#experiencia"><T k="fEmp" /></a></li><li><a href="#perfil"><T k="navProfile" /></a></li></ul></div>
            <div className="span-2 footer__col"><h3><T k="navProjects" /></h3><ul><li><a href="#proyectos">Retail</a></li><li><a href="#invoicefast">InvoiceFast</a></li></ul></div>
            <div className="span-2 footer__col"><h3><T k="navEdu" /></h3><ul><li><a href="#formacion"><T k="fCert" /></a></li><li><a href="#referencias"><T k="navRefs" /></a></li></ul></div>
            <div className="span-2 footer__col"><h3><T k="fContact" /></h3><ul><li><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></li><li><a href="#contact"><T k="fMail" /></a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Ricardo Carvajal</span>
            <div className="socials">
              <a href={LINKEDIN} target="_blank" rel="noopener" aria-label={t('liLabel')}>
                <svg className="ic ic-svg ic-24" aria-hidden="true" fill="currentColor" viewBox="0 0 256 256"><path d="M218.1 218.1h-37.9v-59.4c0-14.2-.3-32.4-19.7-32.4-19.8 0-22.8 15.4-22.8 31.4v60.4H99.8V96h36.4v16.7h.5c7.4-12.7 21.2-20.3 35.9-19.7 38.4 0 45.5 25.3 45.5 58.2zM57 79.3a22 22 0 1 1 0-44 22 22 0 0 1 0 44m19 138.8H37.9V96h38zM237 0H18.9A18.7 18.7 0 0 0 0 18.5v219A18.7 18.7 0 0 0 18.9 256H237a18.8 18.8 0 0 0 19-18.5v-219A18.8 18.8 0 0 0 237 0" /></svg>
              </a>
            </div>
            <span className="credits"><T k="tm" /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
