import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { contact, whatsappNumber } from '@/lib/site';
import { whatsappLink } from '@/lib/utils';

export function WhatsAppButton({ locale }: { locale: string }) {
  const t = useTranslations('common');
  return (
    <a
      href={whatsappLink(whatsappNumber, 'Hello Egypt Travel, I would like to ask about a trip.')}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t('whatsappUs')}
      className="fixed bottom-20 end-3 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift transition hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/30 md:bottom-6 md:end-6 md:h-14 md:w-14"
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
      <span className="sr-only">{t('whatsappUs')} {contact.phone}</span>
    </a>
  );
}
