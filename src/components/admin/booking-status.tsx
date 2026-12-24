'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { updateBookingStatus } from '@/actions/admin';
import type { BookingStatus } from '@/lib/types';

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'cancelled'];

export function BookingStatusSelect({ id, status }: { id: string; status: BookingStatus }) {
  const t = useTranslations('admin.bookings.statuses');
  const router = useRouter();
  const [value, setValue] = useState<BookingStatus>(status);
  const [pending, setPending] = useState(false);

  async function change(next: BookingStatus) {
    setValue(next);
    setPending(true);
    await updateBookingStatus(id, next);
    setPending(false);
    router.refresh();
  }

  return (
    <select
      value={value}
      disabled={pending}
      onChange={(event) => change(event.target.value as BookingStatus)}
      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
    >
      {STATUSES.map((item) => (
        <option key={item} value={item}>{t(item)}</option>
      ))}
    </select>
  );
}
