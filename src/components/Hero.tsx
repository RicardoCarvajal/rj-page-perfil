import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useRef } from 'react';
import { useLang } from '../i18n';
import { EASE, T } from '../motion';
import { MAIL } from '../content';
import { MailLink } from './MailLink';

const B = import.meta.env.BASE_URL;

/* The hero enters once on load: the h1 rises word by word out of its own line, then the lead and the
   actions, while the photograph settles out of a soft blur. A language switch later only swaps words. */
export function Hero() {
  const { t, switched } = useLang();
  const reduce = useReducedMotion();
  const first = useRef(!switched && !reduce);
  const play = first.current;

  const fade = (delay: number) => (play
    ? { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } }
    : {});

  const h1Words = t('h1').split(' ');

  return (
    <section className="hero hero--split" aria-labelledby="hero-h">
      <div className="wrap"><div className="hero-text grid hero__grid">
        <div className="hero__text span-5">
          <motion.p className="hero__kicker" {...fade(0)}><span><T k="kicker" /></span></motion.p>
          <h1 id="hero-h">
            {play && !switched ? h1Words.map((w, i) => (
              <Fragment key={i}>
                <span className="mask">
                  <motion.span
                    className="mask__in"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.08 + i * 0.05 }}
                  >{w}</motion.span>
                </span>{i < h1Words.length - 1 ? ' ' : null}
              </Fragment>
            )) : <T k="h1" />}
          </h1>
          <motion.p className="hero__lead" {...fade(0.45)}><T k="lead" /></motion.p>
          <motion.div className="btn-row hero__actions" {...fade(0.55)}>
            <a className="btn btn--primary" href="#experiencia">
              <T k="ctaExp" />
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
            </a>
            <MailLink href={`${MAIL}`} />
          </motion.div>
        </div>
        <motion.div
          className="hero__media span-6 start-7"
          initial={play ? { opacity: 0, scale: 1.04, filter: 'blur(12px)' } : false}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        >
          <img src={`${B}img/ricardo-retrato.jpg`} alt={t('altHero')} style={{ ['--ly-pos' as string]: '30% 40%', ['--ly-pos-phone' as string]: '30% 30%' }} width={1256} height={1428} fetchPriority="high" />
          <motion.div
            className="ly-float"
            initial={play ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.85 }}
          >
            <div className="ly-float__row"><span className="ly-live"><T k="floatRow" /></span><span>2026</span></div>
            <div className="ly-float__title"><T k="floatTitle" /></div>
          </motion.div>
        </motion.div>
      </div></div>
    </section>
  );
}
