-- ============================================================================
-- Desert Soul | demo booking rules and policies for the six trips
--
-- CONTENT, not schema. It exists so the "Good to know before you book" panel
-- is populated for the client walkthrough. Every value here is demo data and
-- is flagged in the admin trip form; the owner replaces it with his real
-- terms. Deposit, balance window, cancellation and weather wording are
-- plausible business terms, not confirmed ones.
--
-- Only NULL columns are written, so a second run changes nothing and any
-- value the owner has already typed is kept.
-- ============================================================================

update public.trips set
  min_guests = coalesce(min_guests, 1),
  max_guests = coalesce(max_guests, 8),
  child_age_min = coalesce(child_age_min, 2),
  child_age_max = coalesce(child_age_max, 11),
  child_price_percent = coalesce(child_price_percent, 50),
  currency = coalesce(currency, 'EUR'),
  payment_methods = coalesce(payment_methods, array['Card', 'Bank transfer', 'Cash on arrival']),
  deposit_percent = coalesce(deposit_percent, 30),
  balance_due_days = coalesce(balance_due_days, 14),
  operating_weekdays = coalesce(operating_weekdays, array[0,1,2,3,4,5,6]),
  pickup_time = coalesce(pickup_time, '08:00'),
  return_time = coalesce(return_time, '16:30'),
  cancellation_policy_i18n = coalesce(cancellation_policy_i18n, jsonb_build_object(
    'en', 'Free cancellation up to 7 days before departure. 50% refund between 7 days and 48 hours. No refund within 48 hours.',
    'it', 'Cancellazione gratuita fino a 7 giorni prima della partenza. Rimborso del 50% tra 7 giorni e 48 ore. Nessun rimborso nelle ultime 48 ore.',
    'pl', 'Bezpłatna anulacja do 7 dni przed wyjazdem. Zwrot 50% między 7 dniami a 48 godzinami. Brak zwrotu w ciągu ostatnich 48 godzin.',
    'de', 'Kostenlose Stornierung bis 7 Tage vor Abreise. 50% Erstattung zwischen 7 Tagen und 48 Stunden. Keine Erstattung innerhalb der letzten 48 Stunden.'
  )),
  weather_policy_i18n = coalesce(weather_policy_i18n, jsonb_build_object(
    'en', 'If we cancel for weather or sea conditions, you choose another date or a full refund.',
    'it', 'Se annulliamo per maltempo o condizioni del mare, scegli un''altra data o il rimborso completo.',
    'pl', 'Jeśli odwołamy wyjazd z powodu pogody lub stanu morza, wybierasz inny termin albo pełny zwrot.',
    'de', 'Wenn wir wegen Wetter oder Seegang absagen, wählen Sie einen anderen Termin oder erhalten eine vollständige Rückerstattung.'
  ))
where slug in ('hurghada-diving-1','hurghada-island-1','luxor-cultural-1','luxor-valley-1','marsa-diving-1','marsa-snorkel-1');

-- per-trip capacity and hours
update public.trips set max_guests = 20, pickup_time = '07:30', return_time = '17:00' where slug = 'hurghada-island-1' and max_guests = 8;
update public.trips set max_guests = 12, pickup_time = '07:00', return_time = '18:00' where slug in ('luxor-cultural-1','luxor-valley-1') and max_guests = 8;
update public.trips set max_guests = 10, pickup_time = '08:30', return_time = '17:30' where slug in ('marsa-diving-1','marsa-snorkel-1') and max_guests = 8;
