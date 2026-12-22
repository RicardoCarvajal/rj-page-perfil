import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { useLang } from '../i18n';
import { Reveal } from '../motion';

/* The profile statement rests at half ink and turns to ink word by word as it crosses the screen,
   the method's name to the accent. It runs back on the way up; reduced motion prints it in ink. */
function Word({ w, i, n, p, strong }: { w: string; i: number; n: number; p: MotionValue<number>; strong?: boolean }) {
  const a = i / n, b = Math.min(1, (i + 1) / n);
  const on = useTransform(p, [a, b], [0, 1]);
  const color = useTransform(on, [0, 1], ['var(--wh-off)', strong ? 'var(--accent)' : 'var(--ink)']);
  return <motion.span style={{ color }}>{w}</motion.span>;
}

export function Statement() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });

  const parts: Array<{ w: string; strong?: boolean }> = [
    ...t('statementBefore').split(' ').map((w) => ({ w })),
    { w: t('statementStrong'), strong: true },
    ...t('statementAfter').split(' ').map((w) => ({ w })),
  ];

  return (
    <section className="section statement" id="perfil" aria-label={t('navProfile')}>
      <div className="wrap">
        <Reveal>
          <p className="statement__text" ref={ref}>
            {parts.map((x, i) => (
              <span key={`${lang}-${i}`}>
                {reduce
                  ? <span style={{ color: x.strong ? 'var(--accent)' : 'var(--ink)' }}>{x.w}</span>
                  : <Word w={x.w} i={i} n={parts.length} p={scrollYProgress} strong={x.strong} />}
                {i < parts.length - 1 ? ' ' : null}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
