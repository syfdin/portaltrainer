import { RotateCcw, SearchX } from 'lucide-react';

export default function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <SearchX size={26} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3>Tidak ada link yang ditemukan.</h3>
      <p>Silakan gunakan kata kunci lainnya.</p>
      <button type="button" className="empty-state__reset" onClick={onReset}>
        <RotateCcw size={16} aria-hidden="true" />
        Tampilkan semua link
      </button>
    </div>
  );
}
