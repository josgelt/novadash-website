import { useI18n } from '@/i18n';
import { setDesign, useDesign, type Design } from '@/theme';

// Lets visitors pick one of the three designs (remembered per browser).
const OPTIONS: { id: Design; de: string; en: string }[] = [
  { id: 'b', de: 'Kontrollraum', en: 'Control room' },
  { id: 'signal', de: 'Signal', en: 'Signal' },
  { id: 'classic', de: 'Klassisch', en: 'Classic' },
];

export function DesignSwitch({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  const design = useDesign();
  const label = lang === 'de' ? 'Design' : 'Design';
  return (
    <label className={`inline-flex items-center gap-1.5 text-xs ${className}`}>
      <span>{label}</span>
      <select
        value={design}
        onChange={(e) => setDesign(e.target.value as Design)}
        className="bg-transparent border border-current/30 rounded px-1.5 py-1 text-xs cursor-pointer"
        style={{ color: 'inherit' }}
      >
        {OPTIONS.map((o) => (
          <option key={o.id} value={o.id} style={{ color: '#111', background: '#fff' }}>
            {lang === 'de' ? o.de : o.en}
          </option>
        ))}
      </select>
    </label>
  );
}
