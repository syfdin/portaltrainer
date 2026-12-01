import Icon from './Icon';
import { links } from '../data/links';

export default function QuickAccess({ onOpenQr }) {
  const featuredLinks = links
    .filter((link) => link.featured)
    .sort(
      (a, b) =>
        (a.quickOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.quickOrder ?? Number.MAX_SAFE_INTEGER)
    );

  return (
    <section className="quick-access" aria-labelledby="quick-access-title">
      <h2 className="quick-access__title" id="quick-access-title">
        Akses Cepat
      </h2>

      <div className="quick-access__grid">
        {featuredLinks.map((link, index) => {
          const className = `quick-card${
            index === 0 ? ' quick-card--primary' : ''
          }`;

          const content = (
            <>
              <span className="quick-card__icon">
                <Icon name={link.icon} size={20} strokeWidth={2} />
              </span>
              <span className="quick-card__label quick-card__label--full">
                {link.quickLabel ?? link.title}
              </span>
              <span className="quick-card__label quick-card__label--short">
                {link.shortLabel ?? link.title}
              </span>
            </>
          );

          if (link.qrImage) {
            return (
              <button
                key={link.id}
                type="button"
                className={className}
                onClick={() => onOpenQr(link)}
                aria-haspopup="dialog"
                aria-label={`Tampilkan ${link.title}`}
              >
                {content}
              </button>
            );
          }

          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
              aria-label={`Buka ${link.title} di tab baru`}
            >
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}
