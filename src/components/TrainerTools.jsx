export default function TrainerTools() {
  return (
    <section
      className="trainer-tools container"
      id="trainer-tools"
      aria-labelledby="trainer-tools-title"
    >
      <div className="trainer-tools__header">
        <h2 className="trainer-tools__title" id="trainer-tools-title">
          Trainer Tools
        </h2>
        <p className="trainer-tools__description">
          Kumpulan link untuk keperluan kerja trainer sehari-hari.
        </p>
      </div>

      <div className="trainer-tools__content" aria-live="polite">
        <div className="trainer-tools__placeholder">
          <p className="trainer-tools__placeholder-title">
            Belum ada link tools
          </p>
          <p className="trainer-tools__placeholder-text">
            Link untuk keperluan kerja harian trainer akan ditambahkan di sini.
          </p>
        </div>
      </div>
    </section>
  );
}
