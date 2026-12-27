-- ============================================================================
-- Demo FAQ entries (brief item 17).
--
-- One approved answer and one draft, so the review queue and the publish rule
-- can both be seen. The questions are written by us, not transcribed from a
-- customer; no chat, screenshot or personal detail is stored anywhere.
-- ============================================================================

insert into public.faq_entries (id, category, question_i18n, answer_i18n, status, source)
values
 (
  'bbbbbbbb-0000-4000-8000-000000000001',
  'Booking',
  jsonb_build_object(
    'en','Can I pay a deposit instead of the full price?',
    'it','Posso pagare un acconto invece del prezzo intero?',
    'pl','Czy mogę zapłacić zaliczkę zamiast pełnej ceny?',
    'de','Kann ich eine Anzahlung statt des vollen Preises leisten?'
  ),
  jsonb_build_object(
    'en','Yes. A 30% deposit confirms the booking and the balance is due 14 days before departure. You can pay by card, bank transfer or in cash on arrival.',
    'it','Sì. Un acconto del 30% conferma la prenotazione e il saldo è dovuto 14 giorni prima della partenza. Puoi pagare con carta, bonifico o in contanti all''arrivo.',
    'pl','Tak. Zaliczka 30% potwierdza rezerwację, a saldo jest płatne 14 dni przed wyjazdem. Możesz zapłacić kartą, przelewem lub gotówką na miejscu.',
    'de','Ja. Eine Anzahlung von 30% bestätigt die Buchung, der Rest ist 14 Tage vor Abreise fällig. Sie können per Karte, Überweisung oder bar bei Ankunft zahlen.'
  ),
  'approved',
  'manual'
 ),
 (
  'bbbbbbbb-0000-4000-8000-000000000002',
  'Transfers',
  jsonb_build_object(
    'en','Do you pick up from Marsa Alam airport?',
    'it','Fate il prelievo dall''aeroporto di Marsa Alam?',
    'pl','Czy odbieracie z lotniska w Marsa Alam?',
    'de','Holen Sie am Flughafen Marsa Alam ab?'
  ),
  jsonb_build_object(
    'en','Draft answer waiting for the owner to confirm the transfer price before it is published.',
    'it','Risposta in bozza in attesa che il titolare confermi il prezzo del transfer.',
    'pl','Szkic odpowiedzi czeka na potwierdzenie ceny transferu przez właściciela.',
    'de','Entwurf, bis der Inhaber den Transferpreis bestätigt.'
  ),
  'draft',
  'manual'
 )
on conflict (id) do nothing;
