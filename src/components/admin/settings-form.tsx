'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/field';
import { useToast } from '@/components/ui/toast';
import { saveSettings } from '@/actions/admin';
import type { ResolvedSettings } from '@/lib/settings';

/**
 * Brief items 1, 2, 4 and 5. This is the only place these values can be typed.
 * Anything left empty is hidden on the site rather than replaced by a guess.
 */
export function SettingsForm({ initial }: { initial: ResolvedSettings }) {
  const t = useTranslations('admin.settings');
  const { push } = useToast();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [values, setValues] = useState({
    legal_name_en: initial.legalNameEn ?? '',
    legal_name_ar: initial.legalNameAr ?? '',
    license_number: initial.licenseNumber ?? '',
    emergency_phone: initial.emergencyPhone ?? '',
    emergency_24_7: initial.emergency247,
    contact_email: initial.contactEmail ?? '',
    whatsapp: initial.whatsapp ?? '',
    phone: initial.phone ?? '',
    address: initial.address ?? '',
  });

  const set = (key: keyof typeof values, value: string | boolean) =>
    setValues((current) => ({ ...current, [key]: value }));

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    const result = await saveSettings(values);
    setPending(false);
    if (result.ok) {
      push(t('saved'), 'success');
      router.refresh();
    } else {
      push(result.error, 'error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
      <div>
        <Label htmlFor="legal_name_en">{t('legalNameEn')}</Label>
        <Input id="legal_name_en" value={values.legal_name_en} onChange={(event) => set('legal_name_en', event.target.value)} />
      </div>
      <div>
        <Label htmlFor="legal_name_ar">{t('legalNameAr')}</Label>
        <Input id="legal_name_ar" dir="rtl" value={values.legal_name_ar} onChange={(event) => set('legal_name_ar', event.target.value)} />
        <p className="mt-1 text-xs text-slate-500">{t('legalNameArHint')}</p>
      </div>
      <div>
        <Label htmlFor="license_number">{t('licenseNumber')}</Label>
        <Input id="license_number" value={values.license_number} onChange={(event) => set('license_number', event.target.value)} />
        <p className="mt-1 text-xs text-slate-500">{t('licenseHint')}</p>
      </div>
      <div>
        <Label htmlFor="emergency_phone">{t('emergencyPhone')}</Label>
        <Input id="emergency_phone" dir="ltr" value={values.emergency_phone} onChange={(event) => set('emergency_phone', event.target.value)} />
        <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={values.emergency_24_7}
            onChange={(event) => set('emergency_24_7', event.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          {t('emergency247')}
        </label>
        <p className="mt-1 text-xs text-slate-500">{t('emergencyHint')}</p>
      </div>
      <div>
        <Label htmlFor="contact_email">{t('contactEmail')}</Label>
        <Input id="contact_email" type="email" value={values.contact_email} onChange={(event) => set('contact_email', event.target.value)} />
      </div>
      <div>
        <Label htmlFor="phone">{t('phone')}</Label>
        <Input id="phone" dir="ltr" value={values.phone} onChange={(event) => set('phone', event.target.value)} />
        <p className="mt-1 text-xs text-slate-500">{t('phoneHint')}</p>
      </div>
      <div>
        <Label htmlFor="address">{t('address')}</Label>
        <Input id="address" value={values.address} onChange={(event) => set('address', event.target.value)} />
        <p className="mt-1 text-xs text-slate-500">{t('addressHint')}</p>
      </div>
      <div>
        <Label htmlFor="whatsapp">{t('whatsapp')}</Label>
        <Input id="whatsapp" dir="ltr" value={values.whatsapp} onChange={(event) => set('whatsapp', event.target.value)} />
      </div>
      <Button type="submit" disabled={pending}>{pending ? t('saving') : t('save')}</Button>
    </form>
  );
}
