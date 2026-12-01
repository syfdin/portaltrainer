import {
  Activity,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  Database,
  Images,
  Link as LinkIcon,
  QrCode,
  ShieldAlert,
  Upload,
  Users,
} from 'lucide-react';

const iconMap = {
  'qr-code': QrCode,
  'clipboard-list': ClipboardList,
  'clipboard-check': ClipboardCheck,
  activity: Activity,
  'shield-alert': ShieldAlert,
  users: Users,
  database: Database,
  images: Images,
  'book-open': BookOpen,
  upload: Upload,
};

/**
 * Menerjemahkan nama icon dari konfigurasi links.js menjadi komponen Lucide.
 * Icon selalu dekoratif karena setiap tombol/link sudah memiliki label teks.
 */
export default function Icon({ name, size = 22, strokeWidth = 2, ...props }) {
  const Component = iconMap[name] ?? LinkIcon;

  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}
