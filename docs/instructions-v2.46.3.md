# SpotSet v2.46.3 — WhatsApp goes to the right country again (2026-12-10)

**Ask (Pierre, 2026-12-10, from Elie's iPhone screenshot):** bookings open WhatsApp's
"Let's chat on WhatsApp" invite SMS to "+1 03193619" instead of the client's chat.
"Do that… would it sort out the records… so he wouldn't have to do anything."

## Cause
The `+961` box beside the phone field in the client form set a GLOBAL default country
code on every keystroke. Typing `+1` for one Canadian client (Anna) re-addressed every
Lebanese client stored as `03…`/`70…` to `+1`. WhatsApp found no such account and fell
back to its invite-by-SMS sheet.

## Fix
- The box now applies only to the client being saved: a non-default code is written into
  that client's number (`+1 514 813 2211`). The global default is fixed at 961 and the old
  stored value is ignored — Elie's phone heals on reload, no setting to undo.
- Lebanese numbers typed with the leading 0 now dial as `961 3 193 619` (the 0 dropped).
- Anna's record corrected in the live data (snapshot taken first).

## Verified
- `node scripts/sanity/sanity-phone.mjs <live data.json>` — all 28 live clients resolve.
- `sanity-demo-whatsapp`, `sanity-backend-split`, `sanity-reducer` pass.

## For Elie
Close SpotSet fully and reopen it (twice if the version under Settings still reads 2.46.2).
