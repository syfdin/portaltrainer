/**
 * Logo RG Raja Gadai.
 * Warna otomatis beradaptasi: ungu di header terang, putih di header gelap.
 */
export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-mark__bar" />
      <span className="brand-mark__letters">RG</span>
    </span>
  );
}
