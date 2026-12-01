import SearchField from './SearchField';
import QuickAccess from './QuickAccess';

export default function Hero({
  query,
  onQueryChange,
  onQueryClear,
  onOpenQr,
}) {
  return (
    <section className="hero" id="atas" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <h1 className="hero__title" id="hero-title">
          Semua link trainer, satu tempat.
        </h1>

        <p className="hero__description">
          Cari atau pilih kategori untuk langsung membuka form absensi,
          laporan, dan dokumentasi training.
        </p>

        <SearchField
          value={query}
          onChange={onQueryChange}
          onClear={onQueryClear}
        />

        <QuickAccess onOpenQr={onOpenQr} />
      </div>
    </section>
  );
}
