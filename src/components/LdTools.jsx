import LinkCard from './LinkCard';

const ldToolsLinks = [
  {
    id: 'ld-master-data',
    title: 'Master Data T&D',
    description: 'Basis data induk Training & Development.',
    category: 'L&D Tools',
    url: 'https://docs.google.com/spreadsheets/d/1jQs8uccwhOV2ZnDWRHm-_ngbijlspelKw7Cdk-ZOChU/edit?usp=sharing',
    icon: 'database',
  },
  {
    id: 'ld-tna',
    title: 'Training Needs Analysis',
    description: 'Form analisis kebutuhan pelatihan.',
    category: 'L&D Tools',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSfRJg0t3tFEBV5Sfiarq3LG6zMpqNXOcXl8RaUanIyoiwRX-A/viewform',
    icon: 'clipboard-list',
  },
];

export default function LdTools() {
  return (
    <section
      className="trainer-tools container"
      id="ld-tools"
      aria-labelledby="ld-tools-title"
    >
      <div className="trainer-tools__header">
        <h2 className="trainer-tools__title" id="ld-tools-title">
          L&amp;D Tools
        </h2>
        <p className="trainer-tools__description">
          Kumpulan link untuk keperluan Learning &amp; Development.
        </p>
      </div>

      <div className="trainer-tools__content">
        <div className="link-grid">
          {ldToolsLinks.map((link) => (
            <LinkCard key={link.id} link={link} onOpenQr={() => {}} />
          ))}
        </div>
      </div>
    </section>
  );
}
