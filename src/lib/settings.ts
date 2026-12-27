import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { company, contact } from '@/lib/site';
import type { SiteSettings } from '@/lib/types';

/**
 * Brief items 1, 2, 4 and 5: the values only the owner can supply.
 *
 * The database row wins when it exists; otherwise the defaults in site.ts apply,
 * which are deliberately empty for anything that must not be invented (license
 * number, emergency line). Cached per request so the footer, the contact page
 * and the admin form read the same row once.
 */
export interface ResolvedSettings {
  legalNameEn: string;
  legalNameAr: string;
  licenseNumber: string | null;
  emergencyPhone: string | null;
  emergency247: boolean;
  contactEmail: string;
  whatsapp: string;
  phone: string;
  /** Owner-supplied address. Null until the owner confirms one. */
  address: string | null;
}

export const getSiteSettings = cache(async (): Promise<ResolvedSettings> => {
  const fallback: ResolvedSettings = {
    legalNameEn: company.legalNameEn,
    legalNameAr: company.legalNameAr,
    licenseNumber: contact.licenseNumber,
    emergencyPhone: contact.emergencyPhone,
    emergency247: contact.emergencyIs24_7,
    contactEmail: contact.email,
    whatsapp: contact.whatsapp,
    phone: contact.phone,
    address: null,
  };

  if (!isSupabaseConfigured) return fallback;
  const supabase = await createClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
  if (error || !data) return fallback;

  const row = data as SiteSettings;
  return {
    legalNameEn: row.legal_name_en?.trim() || fallback.legalNameEn,
    legalNameAr: row.legal_name_ar?.trim() || fallback.legalNameAr,
    licenseNumber: row.license_number?.trim() || fallback.licenseNumber,
    emergencyPhone: row.emergency_phone?.trim() || fallback.emergencyPhone,
    emergency247: row.emergency_24_7 ?? fallback.emergency247,
    contactEmail: row.contact_email?.trim() || fallback.contactEmail,
    whatsapp: row.whatsapp?.trim() || fallback.whatsapp,
    phone: row.phone?.trim() || fallback.phone,
    address: row.address?.trim() || fallback.address,
  };
});
