import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import { Fragment, type ElementType, type ReactNode } from 'react';
import { useLang } from './i18n';
import type { Key } from './content';

/* One curve for the whole page: a strong ease-out, so things answer at once and settle softly */
export const EASE = [0.23, 1, 0.32, 1] as const;

/* Text that swaps language word by word: the new words come out of a short blur, a few ms apart.
   The first paint and reduced motion print the words as plain text. */
export function T({ k, text }: { k?: Key; text?: string }) {
  const { t, lang, switched } = useLang();
  const reduce = useReducedMotion();
  const s = text ?? (k ? t(k) : '');
  if (!switched || reduce) return <>{s}</>;
  const words = s.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${lang}-${i}`}>
          <motion.span
            className="w"
            initial={{ opacity: 0, filter: 'blur(6px)', y: '0.2em' }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.38, ease: EASE, delay: Math.min(i * 0.018, 0.36) }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

/* A block that enters once, the first time it is on screen: a short rise out of transparency.
   It never runs again on the way back up. */
type RevealProps = HTMLMotionProps<'div'> & { as?: 'div' | 'li' | 'figure' | 'article' | 'ul'; delay?: number; children?: ReactNode };
export function Reveal({ as = 'div', delay = 0, children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const C = motion[as] as ElementType;
  if (reduce) return <C {...rest}>{children}</C>;
  return (
    <C
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </C>
  );
}

/* Siblings that enter one after the other (rows of a list, cards of a row): 60ms apart */
export const stagger = (i: number, base = 0) => base + i * 0.06;
