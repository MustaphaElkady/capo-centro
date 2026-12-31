import { getTranslations } from 'next-intl/server';
import { MapPin, Plane, ShieldCheck } from 'lucide-react';
import { GuideMedia } from '@/components/trips/guide-media';
import { text } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { Guide, Trip } from '@/lib/types';

const clean = (value?: string | null) => value?.trim() ?? '';

/**
 * "Who you will meet" — the objection handler that sits next to the price.
 *
 * Three fears decide whether a European books a small Egyptian operator direct:
 * is this real, where exactly do I meet you, and what happens if something goes
 * wrong. Every field is optional; the block renders only the parts that are
 * filled and returns nothing at all when none of them are, so an untouched trip
 * page is exactly the page it was before.
 */
export async function TripTrust({ trip, guide, locale }: { trip: Trip; guide?: Guide | null; locale: Locale }) {
  const t = await getTranslations('trips');

  // The guides table is the single source for who meets the guest. When a guide is
  // linked, the trip's free-text name, portrait and languages are ignored: they are a
  // legacy fallback for trips that have no linked record. A linked guide whose owner
  // has not confirmed permission publishes no name and no portrait at all, so the
  // fallback can never be used to show someone who did not agree to be shown.
  const guideLinked = Boolean(trip.guide_id);
  const linkedGuide = guideLinked && guide?.permission_granted ? guide : null;
  const guideName = guideLinked ? clean(linkedGuide?.name) : clean(trip.guide_name);
  const guidePhoto = guideLinked ? clean(linkedGuide?.photo_url) : clean(trip.guide_photo_url);
  const guideVideo = clean(trip.guide_video_url);
  const guideLanguages = guideLinked
    ? (linkedGuide?.languages?.length ? linkedGuide.languages.join(', ') : '')
    : text(trip.guide_languages_i18n ?? null, locale) || clean(trip.guide_languages);
  const guideNote = text(trip.guide_note_i18n ?? null, locale) || clean(trip.guide_note);
  // Generated stand-in portraits say so in the alt text, in the reader's language.
  const guideAlt = guideLinked
    ? text(linkedGuide?.photo_alt_i18n ?? null, locale) || guideName || t('trust.guidePhotoAlt')
    : guideName || t('trust.guidePhotoAlt');

  const meetingName = text(trip.meeting_point_name_i18n ?? null, locale) || clean(trip.meeting_point_name);
  const meetingPhoto = clean(trip.meeting_point_photo_url);
  const meetingMap = clean(trip.meeting_map_url);
  const meetingNote = text(trip.meeting_point_note_i18n ?? null, locale) || clean(trip.meeting_point_note);

  const lateNote = text(trip.late_arrival_note_i18n ?? null, locale) || clean(trip.late_arrival_note);
  const guarantee = text(trip.guarantee_text_i18n ?? null, locale) || clean(trip.guarantee_text);

  const hasGuide = Boolean(guideName || guidePhoto || guideVideo || guideLanguages || guideNote);
  const hasMeeting = Boolean(meetingName || meetingPhoto || meetingMap || meetingNote);

  if (!hasGuide && !hasMeeting && !lateNote && !guarantee) return null;

  return (
    <section aria-labelledby="trip-trust-title" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id="trip-trust-title" className="font-serif text-2xl font-semibold text-brand-900">
        {t('trust.title')}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('trust.subtitle')}</p>

      {(hasGuide || hasMeeting) && (
        <div className="mt-5 divide-y divide-slate-100">
          {hasGuide && (
            <div className="flex gap-3 pb-5 sm:gap-6">
              {guidePhoto || guideVideo ? (
                <div className="w-24 shrink-0 sm:w-52">
                  <GuideMedia
                    videoUrl={guideVideo}
                    photoUrl={guidePhoto}
                    alt={guideAlt}
                    playLabel={t('trust.playVideo')}
                  />
                </div>
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-500">{t('trust.guideLabel')}</p>
                {guideName && <p className="mt-1 font-serif text-lg font-semibold text-brand-900">{guideName}</p>}
                {guideLanguages && (
                  <p className="mt-1 text-sm text-slate-600">
                    <span className="text-slate-400">{t('trust.speaks')}: </span>
                    {guideLanguages}
                  </p>
                )}
                {guideNote && (
                  <p className="mt-2 border-s-2 border-brand-200 ps-3 text-sm leading-6 text-slate-600">{guideNote}</p>
                )}
              </div>
            </div>
          )}

          {hasMeeting && (
            <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:gap-6">
              {meetingPhoto ? (
                <div className="w-full sm:w-52 sm:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meetingPhoto}
                    alt={meetingName || t('trust.meetingPointPhotoAlt')}
                    className="aspect-[16/9] w-full rounded-xl bg-sand-100 object-cover sm:aspect-[4/3]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-500">{t('trust.meetingPoint')}</p>
                {meetingName && <p className="mt-1 font-serif text-lg font-semibold text-brand-900">{meetingName}</p>}
                {meetingNote && <p className="mt-1 text-sm leading-6 text-slate-600">{meetingNote}</p>}
                {meetingMap && (
                  <a
                    href={meetingMap}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-600"
                  >
                    <MapPin className="h-4 w-4" aria-hidden />
                    {t('trust.openInMaps')}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {(lateNote || guarantee) && (
        <div className="mt-5 grid gap-3">
          {lateNote && (
            <div className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Plane className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{t('trust.lateArrival')}</p>
                <p className="mt-1 text-sm leading-6 text-slate-700">{lateNote}</p>
              </div>
            </div>
          )}
          {guarantee && (
            <div className="flex gap-3 rounded-xl border border-line bg-sand-50 p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">{t('trust.guarantee')}</p>
                <p className="mt-1 text-sm leading-6 text-brand-900">{guarantee}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
