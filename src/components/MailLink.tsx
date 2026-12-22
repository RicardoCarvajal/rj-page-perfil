import { useLang } from '../i18n';

export const EMAIL = 'ricardocarvajalfuentes@gmail.com';

/* The address itself, as a link that opens the visitor's mail app with a subject in the page's language */
export function MailLink({ href, className = 'mail-link' }: { href: string; className?: string }) {
  const { t } = useLang();
  return (
    <a className={className} href={`${href}?subject=${encodeURIComponent(t('mailSubject'))}`}>
      <svg className="mail-link__icon" viewBox="0 0 20 20" aria-hidden="true">
        <rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="m3 5.5 7 5.5 7-5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className="mail-link__text">{EMAIL}</span>
    </a>
  );
}
