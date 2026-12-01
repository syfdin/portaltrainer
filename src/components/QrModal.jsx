import { useEffect, useRef, useState } from 'react';
import { Download, QrCode, Smartphone, X } from 'lucide-react';

/**
 * Modal QR memakai elemen <dialog> native agar fokus, Escape, dan lapisan
 * backdrop ditangani browser. Isi dialog hanya dirender saat ada link QR
 * yang dipilih, sehingga gambar tidak dimuat sebelum diperlukan.
 */
export default function QrModal({ link, onClose }) {
  const dialogRef = useRef(null);
  const [failedImage, setFailedImage] = useState(null);
  const isOpen = Boolean(link);
  const imageFailed = Boolean(link?.qrImage) && failedImage === link.qrImage;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    return () => dialog.removeEventListener('close', handleClose);
  }, [isOpen, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="qr-modal"
      aria-labelledby="qr-modal-title"
      aria-describedby="qr-modal-description"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
    >
      {link ? (
        <div className="qr-modal__panel">
          <header className="qr-modal__header">
            <div className="qr-modal__heading">
              <p className="qr-modal__eyebrow">{link.category}</p>
              <h2 className="qr-modal__title" id="qr-modal-title">
                {link.title}
              </h2>
              <p className="qr-modal__description" id="qr-modal-description">
                Tunjukkan QR code ini ke peserta untuk mencatat kehadiran di
                sesi pelatihan.
              </p>
            </div>

            <button
              className="qr-modal__close"
              type="button"
              onClick={onClose}
              aria-label="Tutup QR code"
            >
              <X size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </header>

          <div className="qr-modal__stage">
            {imageFailed ? (
              <div className="qr-modal__fallback" role="status">
                <span className="qr-modal__fallback-icon" aria-hidden="true">
                  <QrCode size={28} strokeWidth={1.8} />
                </span>
                <p className="qr-modal__fallback-title">
                  Gambar QR belum tersedia
                </p>
                <p className="qr-modal__fallback-text">
                  Hubungi Tim Training &amp; Development untuk memperoleh QR
                  absensi terbaru.
                </p>
                <a
                  className="qr-modal__fallback-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka tautan absensi
                </a>
              </div>
            ) : (
              <img
                className="qr-modal__image"
                src={link.qrImage}
                alt={link.qrImageAlt ?? `QR code ${link.title}`}
                onError={() => setFailedImage(link.qrImage)}
              />
            )}
          </div>

          {imageFailed ? null : (
            <p className="qr-modal__hint">
              <Smartphone size={15} strokeWidth={2} aria-hidden="true" />
              Peserta cukup mengarahkan kamera ponsel ke QR code.
            </p>
          )}

          <div className="qr-modal__actions">
            {imageFailed ? null : (
              <a
                className="qr-modal__download"
                href={link.qrImage}
                download
              >
                <Download size={16} strokeWidth={2.1} aria-hidden="true" />
                Unduh QR
              </a>
            )}

            <button
              className="qr-modal__done"
              type="button"
              onClick={onClose}
            >
              Selesai
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
