-- Add a descriptive alt for destination photographs, separate from the region name.
alter table destinations add column if not exists image_alt_i18n jsonb;
