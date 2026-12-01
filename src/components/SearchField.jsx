import { Search, X } from 'lucide-react';

export default function SearchField({ value, onChange, onClear }) {
  return (
    <div className="search-field" role="search" aria-label="Pencarian link">
      <Search className="search-field__icon" size={20} aria-hidden="true" />
      <label className="visually-hidden" htmlFor="link-search">
        Cari link trainer
      </label>
      <input
        id="link-search"
        className="search-field__input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari nama link, deskripsi, atau kategori..."
        autoComplete="off"
        spellCheck="false"
        enterKeyHint="search"
      />
      {value.length > 0 && (
        <button
          type="button"
          className="search-field__clear"
          onClick={onClear}
          aria-label="Hapus kata pencarian"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
