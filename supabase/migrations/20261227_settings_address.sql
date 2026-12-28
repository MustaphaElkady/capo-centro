-- Owner-supplied business address. Empty until the owner confirms one; the footer
-- and the contact page render the address only when this column holds a value.
alter table site_settings add column if not exists address text;
