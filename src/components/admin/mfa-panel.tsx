'use client';

import { useCallback, useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/field';
import { createBrowserSupabase } from '@/lib/supabase/client';

type Factor = { id: string; friendly_name?: string | null; status: string };

/**
 * Two-factor enrolment for the admin account.
 *
 * This screen only offers enrolment. Nothing here enforces a second factor at
 * sign-in, because locking the owner out of his own admin before he has enrolled
 * and saved his recovery codes would be worse than the risk it removes. The
 * enforcement step is written up in SECURITY.md for when he is ready.
 */
export function MfaPanel() {
  const t = useTranslations('admin.security');
  const [factors, setFactors] = useState<Factor[]>([]);
  const [qr, setQr] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [factorId, setFactorId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    const { data } = await supabase.auth.mfa.listFactors();
    const totp = (data?.totp ?? []).map((factor) => ({
      id: factor.id,
      friendly_name: factor.friendly_name,
      status: factor.status,
    }));
    setFactors(totp);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function enrol() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const supabase = createBrowserSupabase();
      if (!supabase) throw new Error('Supabase is not configured');
      const { data, error: enrolError } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'Admin phone',
      });
      if (enrolError) throw enrolError;
      setQr(data.totp.qr_code);
      setSecret(data.totp.secret);
      setFactorId(data.id);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('error'));
    } finally {
      setBusy(false);
    }
  }

  async function confirm() {
    if (!factorId) return;
    setBusy(true);
    setError(null);
    try {
      const supabase = createBrowserSupabase();
      if (!supabase) throw new Error('Supabase is not configured');
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId });
      if (challengeError) throw challengeError;
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challenge.id,
        code: code.trim(),
      });
      if (verifyError) throw verifyError;
      setMessage(t('enrolled'));
      setQr(null);
      setSecret(null);
      setFactorId(null);
      setCode('');
      await refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('error'));
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const supabase = createBrowserSupabase();
      if (!supabase) throw new Error('Supabase is not configured');
      const { error: removeError } = await supabase.auth.mfa.unenroll({ factorId: id });
      if (removeError) throw removeError;
      setMessage(t('removed'));
      await refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('error'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-900">
          <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden />
          {t('title')}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{t('subtitle')}</p>

        {factors.length > 0 && (
          <ul className="mt-4 space-y-2">
            {factors.map((factor) => (
              <li key={factor.id} className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm">
                <span className="font-medium text-brand-900">
                  {factor.friendly_name || t('factor')} · {factor.status}
                </span>
                <button
                  type="button"
                  onClick={() => remove(factor.id)}
                  disabled={busy}
                  className="text-xs font-semibold text-sunset-700 hover:underline disabled:opacity-50"
                >
                  {t('remove')}
                </button>
              </li>
            ))}
          </ul>
        )}

        {!qr && (
          <Button type="button" className="mt-5" onClick={enrol} disabled={busy}>
            {busy ? t('working') : t('enrol')}
          </Button>
        )}

        {qr && (
          <div className="mt-5 space-y-3">
            <p className="text-sm text-slate-600">{t('scan')}</p>
            {/* The QR comes from Supabase Auth as an SVG string. */}
            <div className="w-48 rounded-xl bg-white p-3" dangerouslySetInnerHTML={{ __html: qr }} />
            {secret && (
              <p className="text-xs text-slate-500">
                {t('secret')}: <code className="rounded bg-slate-100 px-1.5 py-0.5">{secret}</code>
              </p>
            )}
            <div>
              <Label htmlFor="mfa-code">{t('code')}</Label>
              <Input
                id="mfa-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="max-w-[12rem]"
              />
            </div>
            <Button type="button" onClick={confirm} disabled={busy || code.trim().length < 6}>
              {t('verify')}
            </Button>
          </div>
        )}

        {message && <p className="mt-4 text-sm font-medium text-brand-700">{message}</p>}
        {error && (
          <p role="alert" className="mt-4 text-sm font-medium text-sunset-700">
            {error}
          </p>
        )}

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">{t('notEnforced')}</p>
      </section>
    </div>
  );
}
