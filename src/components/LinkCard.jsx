import { QrCode } from 'lucide-react';
import Icon from './Icon';
import { categoryAccents } from '../data/links';

export default function LinkCard({ link, onOpenQr }) {
  const accent = categoryAccents[link.category] ?? 'violet';
  const hasQr = Boolean(link.qrImage);

  return (
    <article className={`link-card link-card--${accent}`}>
      <div className="link-card__top">
        <span className="link-card__icon">
          <Icon name={link.icon} size={22} strokeWidth={1.9} />
        </span>

        <span className="link-card__chip">
          <span className="link-card__dot" aria-hidden="true" />
          {link.category}
        </span>
      </div>

      <h3 className="link-card__title">{link.title}</h3>
      <p className="link-card__description">{link.description}</p>

      {hasQr ? (
        <button
          className="link-card__action link-card__action--button"
          type="button"
          onClick={() => onOpenQr(link)}
          aria-haspopup="dialog"
          aria-label={`Tampilkan QR ${link.title}`}
        >
          <span>Tampilkan QR</span>
          <QrCode
            className="link-card__action-icon"
            size={16}
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </button>
      ) : (
        <a
          className="link-card__action"
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka ${link.title} di tab baru`}
        >
          <span>Buka Link</span>
        </a>
      )}
    </article>
  );
}
