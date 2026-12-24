'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/field';
import { useToast } from '@/components/ui/toast';
import { subscribeToNewsletter } from '@/actions/public';

export function NewsletterForm() {
  const t = useTranslations('newsletter');
  const { push } = useToast();
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    const result = await subscribeToNewsletter({ email });
    setPending(false);

    if (result.ok) {
      push(t('success'), 'success');
      setEmail('');
      return;
    }
    if (result.error === 'duplicate') push(t('duplicate'), 'info');
    else if (result.error === 'validation') push(t('invalid'), 'error');
    else push(t('invalid'), 'error');
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="newsletter-email">{t('placeholder')}</label>
      <Input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={t('placeholder')}
        className="bg-white/95"
      />
      <Button type="submit" variant="default" disabled={pending} className="shrink-0">
        {pending ? '…' : t('button')}
      </Button>
    </form>
  );
}
