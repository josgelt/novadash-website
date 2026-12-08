import { useI18n } from "@/i18n";
import { useSEO } from "@/hooks/use-seo";
import { legalContent } from "@/i18n/legal-content";
import { LegalDocument } from "@/components/legal/LegalDocument";

// Data processing agreement (Art. 28 GDPR), part of the terms. Like the other
// legal pages it stays out of search results.
export default function Avv() {
  const { t, lang } = useI18n();
  useSEO('seo.avv.title', 'seo.avv.description', { noindex: true });

  return <LegalDocument title={t('legal.avvTitle')} doc={legalContent[lang].avv} />;
}
