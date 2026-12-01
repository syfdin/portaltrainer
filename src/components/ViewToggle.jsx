import { LayoutGrid, List } from 'lucide-react';

const modes = [
  { id: 'grid', label: 'Tampilan kartu', icon: LayoutGrid },
  { id: 'list', label: 'Tampilan daftar', icon: List },
];

export default function ViewToggle({ value, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Mode tampilan">
      {modes.map((mode) => {
        const ModeIcon = mode.icon;

        return (
          <button
            key={mode.id}
            type="button"
            className={`view-toggle__button${
              value === mode.id ? ' view-toggle__button--active' : ''
            }`}
            aria-pressed={value === mode.id}
            aria-label={mode.label}
            title={mode.label}
            onClick={() => onChange(mode.id)}
          >
            <ModeIcon size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
