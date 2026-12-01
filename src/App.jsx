import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import LinkCard from './components/LinkCard';
import EmptyState from './components/EmptyState';
import Footer from './components/Footer';
import LdTools from './components/LdTools';
import QrModal from './components/QrModal';
import TrainerTools from './components/TrainerTools';
import ViewToggle from './components/ViewToggle';
import { categories, links } from './data/links';
import './App.css';

const normalizeText = (value) =>
  value
    .toLocaleLowerCase('id-ID')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

// Link bertanda quickOnly hanya tampil di Akses Cepat, bukan di daftar utama.
const browsableLinks = links.filter((link) => !link.quickOnly);

const getPageFromHash = () => {
  if (window.location.hash === '#/trainer-tools') return 'trainer-tools';
  if (window.location.hash === '#/ld-tools') return 'ld-tools';
  return 'home';
};

export default function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [viewMode, setViewMode] = useState('grid');
  const [qrLink, setQrLink] = useState(null);

  const openQr = useCallback((link) => setQrLink(link), []);
  const closeQr = useCallback(() => setQrLink(null), []);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [page]);

  const categoryCounts = useMemo(() => {
    const counts = { Semua: browsableLinks.length };

    browsableLinks.forEach((link) => {
      counts[link.category] = (counts[link.category] ?? 0) + 1;
    });

    return counts;
  }, []);

  const filteredLinks = useMemo(() => {
    const searchTerm = normalizeText(query.trim());

    return browsableLinks.filter((link) => {
      const matchesCategory =
        activeCategory === 'Semua' || link.category === activeCategory;

      if (!matchesCategory) return false;
      if (!searchTerm) return true;

      const searchableText = normalizeText(
        [
          link.title,
          link.description,
          link.category,
          ...(link.keywords ?? []),
        ].join(' ')
      );

      return searchableText.includes(searchTerm);
    });
  }, [activeCategory, query]);

  const trimmedQuery = query.trim();
  const resultSummary = trimmedQuery
    ? `${filteredLinks.length} hasil untuk “${trimmedQuery}”`
    : activeCategory === 'Semua'
      ? `${browsableLinks.length} link tersedia`
      : `${filteredLinks.length} link · ${activeCategory}`;

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('Semua');
  };

  const isTrainerToolsPage = page === 'trainer-tools';
  const isLdToolsPage = page === 'ld-tools';
  const isToolsPage = isTrainerToolsPage || isLdToolsPage;

  const skipLinkTarget = isTrainerToolsPage
    ? '#trainer-tools'
    : isLdToolsPage
      ? '#ld-tools'
      : '#daftar-link';

  const skipLinkLabel = isTrainerToolsPage
    ? 'Lewati ke konten Trainer Tools'
    : isLdToolsPage
      ? 'Lewati ke konten L&D Tools'
      : 'Lewati ke daftar link';

  return (
    <div className="app">
      <a className="skip-link" href={skipLinkTarget}>
        {skipLinkLabel}
      </a>

      <Header currentPage={page} />

      {isTrainerToolsPage ? (
        <main>
          <TrainerTools />
        </main>
      ) : isLdToolsPage ? (
        <main>
          <LdTools />
        </main>
      ) : (
        <main>
          <Hero
            query={query}
            onQueryChange={setQuery}
            onQueryClear={() => setQuery('')}
            onOpenQr={openQr}
          />

          <section
            className="browser container"
            id="daftar-link"
            aria-labelledby="browser-title"
          >
            <h2 className="visually-hidden" id="browser-title">
              Daftar link Learning &amp; Development
            </h2>

            <div className="browser__toolbar">
              <CategoryFilter
                categories={categories}
                counts={categoryCounts}
                activeCategory={activeCategory}
                onChange={setActiveCategory}
              />

              <div className="browser__view">
                <p className="browser__meta" aria-live="polite">
                  {resultSummary}
                </p>

                <ViewToggle value={viewMode} onChange={setViewMode} />
              </div>
            </div>

            {filteredLinks.length > 0 ? (
              <div
                className={`link-grid${
                  viewMode === 'list' ? ' link-grid--list' : ''
                }`}
              >
                {filteredLinks.map((link) => (
                  <LinkCard
                    key={link.id}
                    link={link}
                    onOpenQr={openQr}
                  />
                ))}
              </div>
            ) : (
              <EmptyState onReset={resetFilters} />
            )}
          </section>
        </main>
      )}

      <Footer />

      <QrModal link={qrLink} onClose={closeQr} />
    </div>
  );
}
