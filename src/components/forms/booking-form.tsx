'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { bookingSchema, validateBookingDates } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input, Label, Select, Textarea, FieldError } from '@/components/ui/field';
import { useToast } from '@/components/ui/toast';
import { createBooking } from '@/actions/public';
import { isDateAllowed } from '@/lib/pricing';
import type { BookingType } from '@/lib/types';

const schema = bookingSchema
  .pick({
    firstName: true,
    lastName: true,
    email: true,
    phone: true,
    guests: true,
    checkIn: true,
    checkOut: true,
    airport: true,
    specialRequests: true,
  })
  .extend({
    vehicleType: z.string().optional(),
  })
  .superRefine(validateBookingDates);

type FormValues = z.infer<typeof schema>;

export function BookingForm({
  bookingType,
  itemId,
  itemTitle,
  airports = [],
  vehicles = [],
  defaultVehicle,
  mode = 'trip',
  operatingWeekdays,
  blockedDates = [],
}: {
  bookingType: BookingType;
  itemId?: string | null;
  itemTitle: string;
  airports?: { value: string; label: string }[];
  vehicles?: { value: string; label: string; price: number }[];
  defaultVehicle?: string;
  mode?: 'trip' | 'hotel' | 'transfer';
  /** Brief item 16: the trip's weekly pattern, so an unavailable date is caught here too. */
  operatingWeekdays?: number[] | null;
  blockedDates?: string[];
}) {
  const t = useTranslations('forms');
  const { push } = useToast();
  const [done, setDone] = useState(false);
  const today = new Date();
  const todayIso = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      guests: 2,
      airport: airports[0]?.value ?? '',
      vehicleType: defaultVehicle ?? vehicles[0]?.value ?? '',
    },
  });

  async function onSubmit(values: FormValues) {
    // The server rechecks this; catching it here saves the visitor a round trip.
    if (mode === 'trip' && !isDateAllowed(values.checkIn, operatingWeekdays, blockedDates)) {
      setError('checkIn', { type: 'manual', message: t('dateUnavailable') });
      return;
    }

    const vehicle = vehicles.find((item) => item.value === values.vehicleType);
    const result = await createBooking({
      bookingType,
      itemId: itemId ?? null,
      itemTitle: vehicle ? `${itemTitle} · ${vehicle.label}` : itemTitle,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      guests: values.guests,
      checkIn: values.checkIn,
      checkOut: values.checkOut ?? '',
      airport: mode === 'transfer' ? values.airport ?? '' : '',
      specialRequests: values.specialRequests ?? '',
    });

    if (result.ok) {
      setDone(true);
      reset();
      push(t('successTitle'), 'success');
    } else if (result.error === 'unconfigured') {
      push(t('errorTitle') + ' — Supabase is not configured (demo mode).', 'error');
    } else if (result.error === 'capacity') {
      push(t('capacityError'), 'error');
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
        <p className="mt-2 text-sm text-brand-700">{t('bookingSuccess')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-16 pe-16 sm:pb-0 sm:pe-0" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName">{t('firstName')}</Label>
          <Input id="firstName" autoComplete="given-name" aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? 'firstName-error' : undefined} {...register('firstName')} />
          {errors.firstName && <p id="firstName-error"><FieldError>{t('required')}</FieldError></p>}
        </div>
        <div>
          <Label htmlFor="lastName">{t('lastName')}</Label>
          <Input id="lastName" autoComplete="family-name" aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? 'lastName-error' : undefined} {...register('lastName')} />
          {errors.lastName && <p id="lastName-error"><FieldError>{t('required')}</FieldError></p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">{t('email')}</Label>
          <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />
          {errors.email && <p id="email-error"><FieldError>{t('invalidEmail')}</FieldError></p>}
        </div>
        <div>
          <Label htmlFor="phone">{t('phone')}</Label>
          <Input id="phone" type="tel" autoComplete="tel" dir="ltr" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} {...register('phone')} />
          {errors.phone && <p id="phone-error"><FieldError>{t('invalidPhone')}</FieldError></p>}
        </div>
      </div>

      {mode === 'transfer' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="airport">{t('airport')}</Label>
            <Select id="airport" {...register('airport')}>
              {airports.map((airport) => (
                <option key={airport.value} value={airport.value}>{airport.label}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleType">{t('vehicleType')}</Label>
            <Select id="vehicleType" {...register('vehicleType')}>
              {vehicles.map((vehicle) => (
                <option key={vehicle.value} value={vehicle.value}>{vehicle.label}</option>
              ))}
            </Select>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="guests">{mode === 'transfer' ? t('passengers') : t('guests')}</Label>
          <Select id="guests" {...register('guests')}>
            {Array.from({ length: 10 }).map((_, index) => (
              <option key={index + 1} value={index + 1}>{index + 1}</option>
            ))}
          </Select>
          {errors.guests && <p id="guests-error"><FieldError>{t('guestsRange')}</FieldError></p>}
        </div>
        <div>
          <Label htmlFor="checkIn">{mode === 'hotel' ? t('checkIn') : t('preferredDate')}</Label>
          <Input
            id="checkIn"
            type="date"
            min={todayIso}
            aria-invalid={!!errors.checkIn}
            aria-describedby={errors.checkIn ? 'checkIn-error checkIn-hint' : 'checkIn-hint'}
            {...register('checkIn')}
          />
          <p id="checkIn-hint" className="mt-1 text-[11px] text-slate-500">{t('dateHint')}</p>
          {errors.checkIn && (
            <p id="checkIn-error">
              <FieldError>
                {errors.checkIn.message ?? `${mode === 'hotel' ? t('checkIn') : t('preferredDate')}: ${t('required')}`}
              </FieldError>
            </p>
          )}
        </div>
      </div>

      {mode === 'hotel' && (
        <div>
          <Label htmlFor="checkOut">{t('checkOut')}</Label>
          <Input
            id="checkOut"
            type="date"
            min={todayIso}
            aria-invalid={!!errors.checkOut}
            aria-describedby={errors.checkOut ? 'checkOut-error checkOut-hint' : 'checkOut-hint'}
            {...register('checkOut')}
          />
          <p id="checkOut-hint" className="mt-1 text-[11px] text-slate-500">{t('dateHint')}</p>
          {errors.checkOut && <p id="checkOut-error"><FieldError>{`${t('checkOut')}: ${t('required')}`}</FieldError></p>}
        </div>
      )}

      <div>
        <Label htmlFor="specialRequests">
          {t('specialRequests')} <span className="font-normal text-slate-400">({t('optional')})</span>
        </Label>
        <Textarea id="specialRequests" rows={3} {...register('specialRequests')} />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? t('booking') : t('bookNow')}
      </Button>
    </form>
  );
}
