'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea } from '@/components/ui/field';
import { useToast } from '@/components/ui/toast';
import { deleteEntity, saveEntity } from '@/actions/admin';
import type { EntityTable } from '@/lib/entities';
import { createBrowserSupabase } from '@/lib/supabase/client';
import { locales } from '@/i18n/routing';
import { cn } from '@/lib/utils';

/**
 * `required` marks a field the owner still has to supply. It is a prompt for
 * the admin, not a validation rule: a record with placeholder content must
 * still save, otherwise nothing could be reviewed before the real data exists.
 */
type FieldBase = { name: string; label: string; required?: boolean; hint?: string };

export type FieldDef =
  | (FieldBase & { type: 'text' | 'number' | 'textarea' | 'url' })
  | (FieldBase & { type: 'select' | 'multiselect'; options: { value: string; label: string }[] })
  | (FieldBase & { type: 'checkbox' })
  | (FieldBase & { type: 'list' | 'images' })
  | (FieldBase & { type: 'heading'; hint?: string })
  | (FieldBase & { type: 'i18n-text' | 'i18n-textarea' | 'i18n-list' | 'itinerary' });

type Draft = Record<string, unknown>;

const emptyI18n = () => Object.fromEntries(locales.map((locale) => [locale, '']));
const emptyI18nList = () => Object.fromEntries(locales.map((locale) => [locale, '']));

export function Collection({
  table,
  title,
  fields,
  rows,
  rowTitle,
  emptyDraft,
  disabled,
}: {
  table: EntityTable;
  title: string;
  fields: FieldDef[];
  rows: { id: string; label: string; sub?: string }[];
  rowTitle: string;
  emptyDraft: Draft;
  disabled?: boolean;
}) {
  const t = useTranslations('admin.entity');
  const { push } = useToast();
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);

  function openNew() {
    setDraft({ ...emptyDraft });
  }

  async function openEdit(id: string) {
    const response = await fetch(`/api/admin/record?table=${table}&id=${id}`);
    if (!response.ok) {
      push(t('save') + ' ✕', 'error');
      return;
    }
    const record = (await response.json()) as Draft;
    setDraft(record);
  }

  function set(name: string, value: unknown) {
    setDraft((current) => (current ? { ...current, [name]: value } : current));
  }

  async function save() {
    if (!draft) return;
    setPending(true);
    const result = await saveEntity(table, draft);
    setPending(false);
    if (result.ok) {
      push(t('saved'), 'success');
      setDraft(null);
      router.refresh();
    } else {
      push(result.error, 'error');
    }
  }

  async function remove(id: string) {
    if (!window.confirm(t('confirmDelete'))) return;
    const result = await deleteEntity(table, id);
    if (result.ok) {
      push(t('deleted'), 'success');
      router.refresh();
    } else {
      push(result.error, 'error');
    }
  }

  async function upload(file: File) {
    const supabase = createBrowserSupabase();
    if (!supabase) {
      push(t('uploadError'), 'error');
      return;
    }
    setUploading(true);
    const path = `${table}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`;
    const { error } = await supabase.storage.from('media').upload(path, file, { upsert: true });
    setUploading(false);
    if (error) {
      push(t('uploadError'), 'error');
      return;
    }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    const current = (draft?.images as string[] | undefined) ?? [];
    set('images', [...current, data.publicUrl]);
    push(t('uploaded'), 'success');
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-brand-900">{title}</h1>
        <Button type="button" size="sm" onClick={openNew} disabled={disabled}>
          <Plus className="h-4 w-4" aria-hidden />
          {t('new')}
        </Button>
      </div>

      {disabled && (
        <p className="mb-4 rounded-control border border-line bg-sand-100 p-3 text-small text-stone">{t('storageHint')}</p>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-start text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-start font-medium">{rowTitle}</th>
              <th className="w-40 px-4 py-3 text-end font-medium">{t('save')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 && (
              <tr>
                <td colSpan={2} className="px-4 py-8 text-center text-slate-500">{t('empty')}</td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{row.label}</p>
                  {row.sub && <p className="text-xs text-slate-400">{row.sub}</p>}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button type="button" onClick={() => openEdit(row.id)} className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" aria-label={t('edit')}>
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => remove(row.id)} className="rounded-full border border-slate-200 p-2 text-red-600 hover:bg-red-50" aria-label={t('delete')}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-8 w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-brand-900">{draft.id ? t('edit') : t('new')}</h2>
              <button type="button" onClick={() => setDraft(null)} aria-label={t('cancel')} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              {fields.map((field) => (
                <div key={field.name}>
                  {field.type === 'heading' ? (
                    <div className="border-t border-slate-200 pt-4">
                      <h3 className="font-serif text-lg font-semibold text-brand-900">{field.label}</h3>
                      {field.hint ? <p className="mt-1 text-xs leading-5 text-slate-500">{field.hint}</p> : null}
                    </div>
                  ) : (
                    <>
                  <Label>
                    {field.label}
                    {field.required ? (
                      <span className="ml-2 rounded-pill bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                        {t('required')}
                      </span>
                    ) : null}
                  </Label>
                  {field.hint ? (
                    <p className="mb-1 text-xs leading-5 text-slate-500">{field.hint}</p>
                  ) : null}
                  {field.type === 'text' && (
                    <Input value={(draft[field.name] as string) ?? ''} onChange={(event) => set(field.name, event.target.value)} />
                  )}
                  {field.type === 'url' && (
                    <Input value={(draft[field.name] as string) ?? ''} onChange={(event) => set(field.name, event.target.value)} dir="ltr" />
                  )}
                  {field.type === 'number' && (
                    <Input
                      type="number"
                      step="any"
                      value={String(draft[field.name] ?? '')}
                      onChange={(event) => set(field.name, Number(event.target.value))}
                    />
                  )}
                  {field.type === 'textarea' && (
                    <Textarea rows={4} value={(draft[field.name] as string) ?? ''} onChange={(event) => set(field.name, event.target.value)} />
                  )}
                  {field.type === 'select' && (
                    <select
                      value={(draft[field.name] as string) ?? ''}
                      onChange={(event) => set(field.name, event.target.value)}
                      className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                    >
                      <option value="">—</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  )}
                  {field.type === 'multiselect' && (
                    <div className="flex flex-wrap gap-2">
                      {field.options.map((option) => {
                        const current = (draft[field.name] as string[]) ?? [];
                        const active = current.includes(option.value);
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              set(field.name, active ? current.filter((item) => item !== option.value) : [...current, option.value])
                            }
                            className={cn(
                              'rounded-full border px-3 py-1.5 text-xs font-medium',
                              active ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-600'
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {field.type === 'checkbox' && (
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={Boolean(draft[field.name])}
                        onChange={(event) => set(field.name, event.target.checked)}
                        className="h-4 w-4 rounded border-slate-300"
                      />
                      {field.label}
                    </label>
                  )}
                  {field.type === 'list' && (
                    <Textarea
                      rows={4}
                      value={((draft[field.name] as string[]) ?? []).join('\n')}
                      onChange={(event) => set(field.name, event.target.value.split('\n').filter(Boolean))}
                      placeholder={t('onePerLine')}
                    />
                  )}
                  {field.type === 'images' && (
                    <div className="space-y-2">
                      <Textarea
                        rows={3}
                        value={((draft[field.name] as string[]) ?? []).join('\n')}
                        onChange={(event) => set(field.name, event.target.value.split('\n').filter(Boolean))}
                        placeholder={t('onePerLine')}
                        dir="ltr"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600">
                        <Upload className="h-3.5 w-3.5" aria-hidden />
                        {uploading ? t('uploading') : t('upload')}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) void upload(file);
                          }}
                        />
                      </label>
                      <p className="text-[11px] text-slate-400">{t('storageHint')}</p>
                    </div>
                  )}
                  {(field.type === 'i18n-text' || field.type === 'i18n-textarea' || field.type === 'i18n-list' || field.type === 'itinerary') && (
                    <div className="grid gap-2">
                      {locales.map((locale) => {
                        const values = (draft[field.name] as Record<string, unknown>) ?? emptyI18n();
                        const value = values[locale];
                        const onChange = (next: unknown) =>
                          set(field.name, { ...emptyI18n(), ...values, [locale]: next });
                        return (
                          <div key={locale} className="flex gap-2">
                            <span className="mt-3 w-7 shrink-0 text-[10px] font-bold uppercase text-slate-400">{locale}</span>
                            {field.type === 'i18n-text' ? (
                              <Input
                                value={(value as string) ?? ''}
                                onChange={(event) => onChange(event.target.value)}
                                
                              />
                            ) : field.type === 'i18n-list' ? (
                              <Textarea
                                rows={3}
                                value={((value as string[]) ?? []).join('\n')}
                                onChange={(event) => onChange(event.target.value.split('\n').filter(Boolean))}
                                
                              />
                            ) : field.type === 'itinerary' ? (
                              <Textarea
                                rows={3}
                                value={((value as { day: number; title: string; description: string }[]) ?? [])
                                  .map((day) => `${day.title} | ${day.description}`)
                                  .join('\n')}
                                onChange={(event) =>
                                  onChange(
                                    event.target.value
                                      .split('\n')
                                      .filter(Boolean)
                                      .map((line, index) => {
                                        const [title, ...rest] = line.split('|');
                                        return { day: index + 1, title: title.trim(), description: rest.join('|').trim() };
                                      })
                                  )
                                }
                                
                                placeholder="Arrival | Airport pick-up and check-in"
                              />
                            ) : (
                              <Textarea
                                rows={2}
                                value={(value as string) ?? ''}
                                onChange={(event) => onChange(event.target.value)}
                                
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setDraft(null)}>
                {t('cancel')}
              </Button>
              <Button type="button" size="sm" onClick={save} disabled={pending}>
                {pending ? t('saving') : t('save')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
