import { useLang } from '../i18n';
import { T } from '../motion';
import { MAIL } from '../content';
import { MailLink } from './MailLink';

const B = import.meta.env.BASE_URL;

/* The kit's fixed bar: system.js opens the Experience panel on hover and turns the bar into a sheet on a phone */
export function Nav() {
  const { t, toggle } = useLang();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top"><T k="skip" /></a>
        <a className="nav__logo" href="#top"><span className="mark mark--initial" aria-hidden="true">R</span>Ricardo Carvajal</a>
        <nav className="nav__links" aria-label={t('navLabel')}>
          <div className="nav__item">
            <a className="nav__link" href="#experiencia"><span><T k="navExp" /></span> <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label"><T k="menuCompanies" /></p>
                  <a href="#experiencia"><T k="co1" /><span><T k="menuBeconsult" /></span></a>
                  <a href="#experiencia"><T k="co2" /><span><T k="menuIntelix" /></span></a>
                  <a href="#experiencia"><T k="co3" /><span><T k="menuEpa" /></span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label"><T k="navProjects" /></p>
                  <a href="#proyectos"><T k="menuAte" /><span><T k="menuAteSub" /></span></a>
                  <a href="#proyectos"><T k="menuFe" /><span><T k="menuFeSub" /></span></a>
                  <a href="#proyectos"><T k="menuBot" /><span><T k="menuBotSub" /></span></a>
                </div>
                <a className="menu-card span-3 start-10" href="#invoicefast">
                  <div className="panel"><img loading="lazy" className="frame__img" src={`${B}img/invoicefast-caja.webp`} alt={t('altCaja')} width={1280} height={800} style={{ objectPosition: '0 0' }} /></div>
                  <span className="t-card">InvoiceFast</span>
                  <span className="t-small muted"><T k="menuIf" /></span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="#proyectos"><T k="navProjects" /></a></div>
          <div className="nav__item"><a className="nav__link" href="#referencias"><T k="navRefs" /></a></div>
          <div className="nav__item"><a className="nav__link" href="#formacion"><T k="navEdu" /></a></div>
        </nav>
        <div className="nav__actions">
          <MailLink href={MAIL} className="mail-link mail-link--nav" />
          <button className="nav__link lang-toggle" type="button" lang={t('toggleLang')} aria-label={t('toggleLabel')} onClick={toggle}>{t('toggle')}</button>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t('menu')}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
