'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea, FieldError } from '@/components/ui/field';
import { useToast } from '@/components/ui/toast';
import { sendContactMessage } from '@/actions/public';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(2),
  message: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const t = useTranslations('forms');
  const contact = useTranslations('contact');
  const { push } = useToast();
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    const result = await sendContactMessage(values);
    if (result.ok) {
      setDone(true);
      reset();
      push(t('successTitle'), 'success');
    } else if (result.error === 'unconfigured') {
      push(t('errorTitle') + ' — Supabase is not configured (demo mode).', 'error');
    } else if (result.error === 'rate_limited') {
      push(t('rateLimitError'), 'error');
    } else {
      push(t('errorText'), 'error');
    }
  }

  if (done) {
    return (
      <div className="rounded-xl bg-brand-50 p-6 text-center">
        <p className="font-serif text-lg font-semibold text-brand-800">{t('successTitle')}</p>
        <p className="mt-2 text-sm text-brand-700">{t('contactSuccess')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">{t('fullName')}</Label>
          <Input id="name" {...register('name')} />
          <FieldError>{errors.name && t('required')}</FieldError>
        </div>
        <div>
          <Label htmlFor="contact-email">{t('email')}</Label>
          <Input id="contact-email" type="email" {...register('email')} />
          <FieldError>{errors.email && t('invalidEmail')}</FieldError>
        </div>
      </div>
      <div>
        <Label htmlFor="subject">{t('subject')}</Label>
        <Input id="subject" {...register('subject')} />
        <FieldError>{errors.subject && t('required')}</FieldError>
      </div>
      <div>
        <Label htmlFor="message">{t('message')}</Label>
        <Textarea id="message" rows={6} placeholder={contact('messagePlaceholder')} {...register('message')} />
        <FieldError>{errors.message && t('required')}</FieldError>
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t('submitting') : t('submit')}
      </Button>
    </form>
  );
}
