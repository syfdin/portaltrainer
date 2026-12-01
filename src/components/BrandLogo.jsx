import { useState } from 'react';
import BrandMark from './BrandMark';
import { siteConfig } from '../data/links';

/**
 * Menampilkan logo perusahaan dari folder public. Bila file belum tersedia
 * atau gagal dimuat, logo RG bawaan tetap dipakai agar header tidak kosong.
 */
export default function BrandLogo() {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(siteConfig.logo) && !failed;

  if (!showImage) return <BrandMark />;

  return (
    <span className="brand-logo">
      <img
        className="brand-logo__image"
        src={siteConfig.logo}
        alt={siteConfig.logoAlt ?? ''}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
