# PTApp — What Changed and Why

A plain English summary of each version for anyone who wants the big picture without the code details.

---

## v2.46.3 - WhatsApp goes to the right country again (December 10, 2026)

Elie's bookings started opening WhatsApp's "Let's chat on WhatsApp" invite
SMS instead of the client's chat. The country-code box next to the phone in
the client form looked like it belonged to that one client, but it quietly
changed the code for EVERY client: typing +1 for Anna (a Canadian number)
sent every Lebanese client's message to +1. The box now applies only to the
client being edited, Lebanese numbers typed with the leading 0 ("03 193 619")
are dialled correctly, and Anna's saved number was corrected to +1 514 813 2211.
Nothing for Elie to redo.

## v2.46.2 - a muscle has a face, and the tilted camera keeps the figure in view (September 8, 2026)

Round two on the turning figures. A back muscle used to keep painting the
trunk after you turned the body to face you, so a deadlift looked like it
worked the stomach — the highlight now fades as its side of the body turns
away, and the injury disc dims the same way while its ring stays put. And
tilting a lying figure (plank, bridge, bench) used to push it out of the
picture; the view now re-aims so it stays in frame.

## v2.46.1 - the injury ring turns with the body, muscles light whole sections (September 1, 2026)

Two fixes from Elie's screenshots. Spinning a figure used to leave the orange
injury ring behind — by half a turn it sat on the belly instead of the lower
back, teaching the wrong tissue. The ring (and the pinch-zoom centre) now
rotates with the body, for every movement. And the muscle highlight now fills
the whole section of the body the muscle lives in — the visible thigh, the
upper arm — the way his reference app does, instead of a thin stripe floating
inside the limb.

## v2.46 - the review fixes: sync keeps every phone's records, programs without duplicates (August 25, 2026)

An ultracode review of the whole app found 12 confirmed bugs; Pierre said fix
everything (settings excluded). The big ones: when two phones wrote at the same
moment, the conflict merge was computed, pushed - and then silently undone by
the very next push, so the other phone's session could vanish from the cloud;
a brand-new or reset phone could wipe the customized WhatsApp templates for
everyone; and a signed-in test account on a phone holding the sync token could
reach the live client data it must never see. All closed, in both sync drivers.
For Elie: program generation (rules v4) no longer prints impossible
prescriptions like "7 sets of a 4-step pyramid", anchor days keep their
compounds, the swap picker stops offering exercises already in the day (and
Deadlift), and Arnold Press finally draws as an overhead press. A figure
gesture no longer drags the movement sheet closed, and the Arabic sheet says
"الأرجل" where it used to say "Legs".

## v2.45 - the second anatomy pass: signs, frames and floors (August 24, 2026)

Pierre asked for a pass over the figures: anatomically impossible details and
body parts drawn outside the picture. Fourteen patterns fixed: the lying leg
curl's feet no longer hook toward the head (a face-down body mirrors every
joint sign — the 08-23 fix flipped the shin but not the ankle); the bird-dog
was rebuilt (trunk now slopes so the support hand reaches the floor instead of
passing through it, kneeling shin lies flat, feet point the right way); the
dip was redrawn (its arms pointed straight up with the hands clipped above the
frame — now they grip bars at hip height); the overhead triceps stretch folds
its forearm behind the head instead of hyperextending the elbow; and push-up,
plank, body-saw, rotation, Pallof press, lateral raise, rollout, side plank
and both hip machines were recentred or re-grounded so nothing leaves the cell
or sinks under the floor. Two new build gates keep it that way: FRAME warns on
any joint outside the cell, and the range-of-motion check now skips lying
bodies it cannot honestly judge — its warning list went from 24 noise lines to
just the leg press's two deliberate ones.

---

## v2.44 - the anatomy pass: the knee, the pelvis, and the neck (August 23, 2026)

Pierre circled figures on the showcase wall: a lunge knee bending backwards,
hips wider than the ribcage. Both were real. The lunge became a proper split
squat; the pelvis proportions were re-cut (the old ones printed 156-wide hips
over a 78 waist - a cartoon pear); the head, which had always floated 15 units
off the torso, is now joined by a neck; and figures that kicked or curled
their support limbs under the floor stand on the ground. Three build gates
(knee hyperextension, floor contact, an honest range-of-motion check) keep
those classes of mistake from shipping silently again.

---

## v2.43.2 - the Spot joins the logo (August 23, 2026)

From Pierre's own icon mock: a dot now sits above the pair, between the
heads - the Spot watching the Set. It takes each theme's accent colour,
and on launch it wanders in and settles at its vantage before the posture
lines draw. The S-arrangement experiments are archived, not deleted.
Full detail: instructions-v2.43.2.md.

---

## v2.43.1 - the logo cleans up (August 23, 2026)

The dark spots Pierre spotted on the logo's hips, feet and fingers were a
renderer bug (fixed by the figures session); this release re-freezes the
logo and regenerates the launcher icons from the fixed renderer.
Full detail: instructions-v2.43.1.md.

---

## v2.43 - the login goes live (August 23, 2026)

The entry screen now offers a real sign-in: email and password for accounts
Pierre creates, a "Continue as guest" button (the demo, without typing DEMO),
and the token field stays for now. Everything behind it already existed and
shipped dark - this release just gave the build its keys. Verified live
against the real project before shipping. Full detail: instructions-v2.43.md.

---

## v2.42 - 21 themes, Flint, tighter buttons, bigger logo (August 23, 2026)

Every theme now comes in three strengths - Light, Optimal (the designed one),
and Dark - picked with a new row under the theme cards. Pebble is renamed
Flint and becomes the seventh family, so 21 looks in total, every one
machine-checked for readable text. Buttons hug their text instead of
floating in tall boxes, stray font sizes were pulled back onto the scale,
and the logo grew. The logo was also regenerated from the corrected figure
library - it came out identical, which means it was already right.
Full detail: instructions-v2.42.md.

---

## v2.41 - round corners for everyone, and lines become trenches (August 23, 2026)

Pierre's verdict on Pebble: not pills - rectangles with clearly rounded
corners, in every theme. Done. The flat lines between rows are now engraved
grooves (a "trench"), the little count dashes and meter bars got rounded
ends, and a new automatic check measures text contrast in ALL seven themes -
it caught and fixed four more hard-to-read colours (midnight's buttons,
green and amber badges in the two daylight themes).
Full detail: instructions-v2.41.md.

---

## v2.40 - Pebble, the rounded theme, and a Steel fix (August 23, 2026)

A seventh theme: Pebble. Every button and chip becomes a smooth pill, panels
get soft corners - Pierre's "smooth out the boxiness" idea, made a theme so
it can be compared against the six squared ones before deciding.

Also fixed everywhere: in the Steel theme the dark buttons (Prev/Next,
Restore) had dark text on a dark background and could barely be read. They
now carry light text. Full detail: instructions-v2.40.md.

---

## v2.39 - swipe the week (August 23, 2026)

The week strip in Schedule now answers a swipe: flick it left to go a week
forward, right to go back (mirrored in Arabic). The new week slides in from the
side it came from. The ‹ › buttons still work exactly as before. Tapping a day
is untouched - a swipe only fires on a clear horizontal flick, never on a tap
or while scrolling the page. Full detail: instructions-v2.39.md.

---

## v2.37 - bigger names, six themes, and dials you control (August 23, 2026)

Names are now much bigger and heavier than the labels around them, which is what
makes a screen scannable - the previous version was readable but everything
looked the same, so nothing stood out.

New button at the top of every screen: theme, text size, and CAPITALS on/off.
Six themes now, in three pairs - Lume/Enamel, Midnight/Steel, and the new
vibrant pair Rally/Chalkline, taken from the kettlebell rack in the second room
of the gym. Text size has five steps; your choice is remembered.

Buttons and tags are tighter around their text so they look like something you
press rather than a box with a word parked in it. Full detail:
instructions-v2.37.md.

---

## v2.38 - the Judging Bench lands (August 23, 2026)

Pierre judged 51 items on an interactive page and this release ships the
results. Every one of the 44 patterns now marks what its FAULT stresses
(the wash on the wrong figure shows the muscles the error loads). Five
more patterns turn in 360° - rows, overhead presses, hip thrusts, lunges
and the plank knee-tuck family - so 75 movements spin, up from 29. Three
figures he photographed as broken were re-drawn: the reverse plank (was
entirely below the frame), the overhead press (bar and arms were above
the frame), and the lunge (the trunk now leans so the side view reads as
a side view, and the barbell racks on the shoulders instead of floating
at the thigh). Ten more patterns have parts touching the frame edge -
measured and queued as one framing round.

---

## v2.36 - dumbbells join the 3D vocabulary (August 23, 2026)

The 360° spin could only draw a barbell or nothing, so every dumbbell
movement in the judged patterns kept a fixed camera. A dumbbell is now a
3D object - one bell-bar per hand, riding that hand's true depth - and
eight more movements turn: both dumbbell curls, three dumbbell deadlifts,
and the three dumbbell presses (which upgrade from the old two-picture
drag to the true spin). The library's 360° count goes 24 to 29 - and note
v2.35.1's "24 to 30" line was wrong: the bench fix changed how those
movements turn, not how many turn. Cable, machine and landmine movements
still keep their fixed camera on purpose - that gear hangs off the world,
not the hands, and gets its own round.

---

## v2.35.2 - the prone stability ball stays under the client (August 23, 2026)

The v2.35.1 split-grip rule was too broad: on the two prone stability-ball
movements (Prone Y Raise, Prone Scapular Retraction) the client lies ON the
ball with both arms out level - the rule moved that support ball into a
raised hand. Caught by the mobile-UX review before Pierre saw it. The
one-hand anchor now also requires the grips to differ in height, so level
symmetric holds keep their centre. The 13 rotation throws are unchanged.

---

## v2.35.1 - the medicine ball leaves the head (August 23, 2026)

Pierre's phone report: "2 heads per posture" on Side Rotary Medicine Ball
Throw. The ball was drawn at the midpoint of the two hands, and the rotation
family's throw poses hold the arms apart - so the midpoint landed beside the
head and all 13 rotation ball movements grew a second one. The ball now rides
the outstretched throwing hand whenever the grips are apart; hands-together
holds (rollout, plank, twist) are unchanged. Also in this patch train
(shipped inside v2.35): the bench-press family finally spins - a gate bug had
silently excluded it from round 4's 360° drag, which is why the bar never
moved; six barbell bench movements now truly spin (the count stayed 24 —
they were already stamped as turning via the old two-picture drag; v2.36
raised it).

---

## v2.35.1 - the one chip that was missed (August 23, 2026)

The session type on each row ("Strength") was the last string still in tracked
capitals after the legibility pass. Now it matches everything else. Spotted by
Pierre in a before/after screenshot; no automated check would have caught it,
because the app was consistent apart from that one chip.

---

## v2.35 - the text is readable now (August 22, 2026)

Every button, badge, tag, status, name and label was set in UPPERCASE, with
extra letter-spacing, in a condensed typeface, at 10-12px. That is three
different things all making text harder to read, stacked on top of each other.
They are now off everywhere except the logo, the opening, and the section
headings - and the type is a few points bigger.

Pierre spotted it and diagnosed it himself: it was never the colours. The fix
was already in the app, as the Arabic layout, which has always turned all three
off because Arabic cannot take them. That treatment is now the default for
everyone; Arabic is unchanged.

Also: Restore is no longer green next to the green WhatsApp button, and the week
strip no longer shrinks when you page to a week with no sessions. Full detail:
instructions-v2.35.md.

---

## v2.34 - two new looks: Lume and Enamel (August 22, 2026)

General - skin picker - Lume. Or Enamel for daylight. Midnight and Steel are
still there and your phone keeps whatever it had; nothing repainted itself.

Two design directions were developed separately. The other one took its colour
from the gym itself - the yellow of a competition plate and hazard tape. It lost
on Pierre's own point: hundreds of users in hundreds of different gyms, so there
is no one room to take colour from. Lume takes it from a stopwatch instead: warm
soot face, aged-cream numerals, one orange needle. The photos also showed why it
was worth changing at all - the current blue-black and cyan is the same palette
as the Precor machines standing next to it, so the app vanishes into the room.

One thing needs Elie: the figures move from red muscle to teal, because an
orange accent and an orange injury marker cannot both mean something. Full
detail: instructions-v2.34.md.

---

## v2.33.1 - one view on Home (August 22, 2026)

The switch between the short and the full list of upcoming sessions is gone.
The full one stays. Elie was asked directly and said he only ever uses one, and
that it is the detailed one.

Worth knowing: the switch never remembered which view you picked. It reset to
the full list every single time you left the screen, so if you preferred the
short one you were re-tapping it all day. Full detail: instructions-v2.33.1.md.

---

## v2.33 - the library takes the fourth tab (August 22, 2026)

The bottom bar's fourth tab was "Sessions", a flat list of all 514 sessions
ever recorded. It is now the movement library: 340 movements with their
figures, searchable in Arabic and English. The old list is not gone - it moved
to "All" on the Schedule day bar, next to Book.

Why: a reviewer who had never seen the app, given the structure with every
colour and name stripped out, found that browsing every session is not a moment
in anyone's day - restoring a cancelled one or auditing a count is always about
a client or about a day, and both already exist. Meanwhile the library, the
most-built thing in the product, could only be reached by tapping a word in the
logo. Its two spare doors closed with this: the General sheet's button is gone,
and the logo word now selects the tab instead of opening a second copy.

It also fixes a bug that was never about the library and had been there for
months: every sheet in the app now renders at the top level of the page. Before,
after the first overscroll bounce, an open sheet could get clipped or jump under
your finger, and the bottom bar stayed tappable over it. Full detail:
instructions-v2.33.md.

---

## v2.29.1 - the opening hits harder, and takes its time (August 22, 2026)

Phone review of the first sound: "like a wish". Rebuilt on impact: two bass
hits (each figure lands on its own), a wide low chord under the line draw, and
the opening stretched to ~3 seconds so it can be noticed. Tap still skips.
Full detail: instructions-v2.29.1.md.

---





## v2.32 - the final suite, and the wall goes random (August 22, 2026)

Pierre's picks: anthem, engine (fixed), pulse (fixed), orbit, cascade - arena,
droplet and maqam retired. The showcase wall now deals a fresh random 24 from
all 340 movements every loop, never showing the same movement twice at once.
Logo re-frozen against the figures fixes: byte-identical (they touch the spun
path, not the mark). Full detail: instructions-v2.32.md.

---

## v2.31 - the showcase suite: five pieces and the wall (August 22, 2026)

Five composed 25-second continuations of the opening (anthem, engine, arena,
pulse, orbit) shuffle behind the mark-tap show, and after the opening the mark
hands off to a 6x4 wall of the library - rotating movements turning, the rest
crossfading through all 340. Launch stays the 3-second opening untouched.
Full detail: instructions-v2.31.md.

---
## v2.31.1 - shoulders attached, body all white (August 22, 2026)

Pierre caught arms floating free of the body at mid-turn: real depth puts
a shoulder up to 76 units off the spine and nothing connected them - the
authored views never needed a shoulder girdle, so the rig never had one.
Spun figures now draw the clavicle from neck to each shoulder. And per his
call, the body paints full white instead of translucent gray, every figure.

---

## v2.30.3 - the black marks on the joints are gone (August 22, 2026)

One arc-direction flag: the round caps on a turned figure's limbs wound
against the rest of the body geometry and cancelled to half-dark bites at
knees, hips and feet. Found by colouring every body part separately. The
turned figures are solid everywhere now.

---
## v2.30.2 - the turn gets its second axis (August 22, 2026)

Pierre: "turning a 3D object in any direction you move." On the 360
movements, dragging up or down now tilts the scene toward the view from
above or below (capped so a figure never hangs upside down); any diagonal
drag turns and tilts together. Bar, bells and bench ride the tilt.

---
## v2.30.1 - tap the mark, replay the show (August 22, 2026)

The header split: the word opens the library, the mark replays the opening -
looping, with Replay and Close - and because that tap is a user gesture, the
sound now plays on the web version too. Full detail: instructions-v2.30.1.md.

---
## v2.30 - the library says which movements turn (August 22, 2026)

A 360° stamp on every movement whose pair rotates under a drag (24 today),
a 360° filter chip beside Push/Pull/Legs to browse just those, and a 2+
stamp ready for movements that grow more pictures than the pair. Both
scripts, one look.

---

## v2.29 - three movements turn in your hand (August 22, 2026)

Round 4 reaches the app: on curls, deadlifts and the barbell bench press,
the drag now turns the pair continuously through 180 degrees - the barbell
and the bench rotate with the body as one object. Only the three
patterns Pierre judged frame-by-frame; everything else keeps its authored
view until its own judging round.

---

## v2.28 - the opening sound, and the Play release (August 22, 2026)

The opening has its audio: a sub swell, a wide shimmer, one impact landing
exactly when the posture lines draw. Native app only - browsers refuse sound
before a touch, and that restriction is what the Android build lifts. Also the
first Play build since v2.15.1: versionCode 4 carries the design pass, the
figures, the logo, the backdrop and the opening to the closed testers.
Full detail: instructions-v2.28.md.

---

## v2.27 - the opening, and the app's icons (August 22, 2026)

Launch the app and the mark performs once — figures step in, the posture lines
draw, the fault ring lands, the name rises — under 1.5s, tap to skip,
reduced-motion never sees it. The opening SOUND waits for the native app
(browsers block autoplay). And the facing pair is now the icon everywhere: a
real iPhone home-screen icon at last, the Android/PWA icon, and the full store
set staged in the archive. Full detail: instructions-v2.27.md.

---

## v2.26 - the logo is the pair, and the app got its backdrop (August 22, 2026)

Pierre's pick from the mark sheet: the facing pair — correct deadlift mirrored
against the faulty one, green line vs orange ring, his "greater-than,
less-than" composition — is now the logo, in the header and on sign-in. Its
mono counterpart sits huge and faint (5%) behind every screen as the app's
backdrop. Next, agreed: the animated mark + the THX/Atmos-style opening sound,
at the native stage. Full detail: instructions-v2.26.md.

---

## v2.25.3 - the equipment blue settled (August 22, 2026)

Pierre picked it from a three-way preview: a deeper vivid blue, deliberately
not the highlight — the posture lines and muscles stay the loudest things in
the frame. Colour values only.

---

## v2.25.2 - the equipment blue, brighter still (August 22, 2026)

Second phone pass: the red landed, the blue could go further. Equipment now
fully opaque in a lighter azure, both skins. Colour values only.

---

## v2.25.1 - brighter muscle red and equipment blue (August 22, 2026)

Phone review straight after v2.25: the muscle wash and the equipment read too
quiet. Hotter muscle red in both skins, stronger primary wash, near-opaque
equipment. Colour values only.

---

## v2.25 - the design round, and the app's own mark (August 22, 2026)

The logo is now a real figure from the movement library — the deadlift hinge —
instead of the placeholder dumbbell. Home puts the next session above renewals,
and tapping a day in the week figure opens Schedule on that day. Every screen
now opens with the same bar head, the Schedule week strip lost its grey boxes,
the session rows on Home and Schedule are one shared component, the Repeat
toggle moved down beside the options it unlocks, and the last emojis in the
interface were replaced with drawn marks. Full detail: instructions-v2.25.md.

Deployed together with a figures fix from the other thread: movements whose
name does not say their equipment (Deadlift, Front Squat, Push Press…) now
draw their bar — 38 more movements show their gear — and the equipment blue
was matched to the reference photo.

---

## v2.24.1 - the equipment blue, brightened (August 22, 2026)

Phone review: the equipment blue read as grayed-out next to the vivid green and
orange. It now sits in the same saturated family (and is more opaque) in both
skins.

---

## v2.24 - the figure obeys the finger, and every colour means one thing (August 22, 2026)

Pinch zooms continuously, one finger always turns, and the zoom lands on the
joint being taught instead of the hips. Green = form held, orange = form lost
and where it stresses, blue = the equipment, crimson/violet = the muscles. On
eight patterns the wrong figure now highlights the muscles that position
actually loads — a rounded deadlift lights the erectors and forearms, not the
glutes. Full detail: instructions-v2.24.md.

---

## v2.23.2 - zoom on every figure, and the logo opens the library (August 22, 2026)

Tap SpotSet in the header and the movement library opens. It was the one thing
up there that did nothing, and the library is what you reach for most.

Double-tap any pair of figures and both zoom in; drag to move around, Reset to
come back. It works on all 340, not just the bench press that turns.

Pinch would have been the obvious gesture, but it needs the browser to give up
vertical scrolling, and the sheet has to scroll. Pinch comes with the 3D
version, when a figure gets a screen of its own.

---

## v2.23.1 - the bench press turns under your finger (August 22, 2026)

Open Flat Barbell Press and the pair has a DRAG TO TURN bar under it. Slide a
finger sideways and BOTH figures turn together, from the side view to the view
from above, and the elbows become visible.

That is what you asked for, and it is the fix for a real problem: elbow flare
happens in the plane a side-on drawing looks straight down, so no amount of
redrawing shows it from the side. Until now the answer was a third picture
bolted underneath. Now it is a finger.

Both halves turn together on purpose - turning one and not the other would
compare two different cameras and teach the wrong difference.

Only the bench press rotates so far. A second camera is two more drawings that
have to be checked by eye, and it only earns its place where the fault is
invisible from the first angle. Next in line: the squat, the rows, the rotation
movements.

---

## v2.23.0 - every movement has a figure (August 22, 2026)

All 340 of them. Open any movement in the library or tap any name in a program
and you get the pair, the posture line, the colour-coded muscles and the three
sentences - in English or Arabic.

They were not drawn one at a time. A Front Squat, a Box Squat, a Smith Machine
Squat and a Sumo Squat are one drawing with a different bar in it, so the app now
knows 44 movement PATTERNS, and each movement takes its pose from its pattern,
its muscles from the exercise bank, and its equipment from its own name. Every
one of the 340 is checked at build time; if a new movement ever arrives that
fits no pattern, the build stops rather than quietly showing an empty sheet.

The whole library cost 37 KB. Photographs of 340 movements would have been tens
of megabytes.

The coaching text is keyed by pattern too, which is the part that makes it
reviewable: Elie reads 44 patterns, not 340 entries. Everything still says "Not
reviewed" on screen until he has been through it.

---

## v2.22.2 - the coaching text stops naming injuries (August 22, 2026)

An adversarial review of the figure text found several claims that were too
strong, and one - the Leg Press - that was simply backwards. The text no longer
names an injury or a body part that can tear. It says what the position DOES:
where the load goes, which tissue is at the end of its range, what stops doing
the work. That is observable and nobody argues about it; the rest needed a
source the app cannot carry, and naming a structure invites a member to decide
he has damaged it.

The build now refuses any figure text that names a pathology or claims an
evidence grade, so this cannot creep back over the next 333 movements.

Every entry also now says on screen that Elie has not reviewed it yet. That flag
existed since the first release and nothing showed it - which made it a safety
process that lived only in a code comment.

The Arabic got a native review too: a wrong verb, two spellings of "back", the
Egyptian word for foot, an MSA imperative no Beirut coach would say, and a 45
degree cue that said "back by 45" instead of "to 45".

---

## v2.22.1 - the lines, the colours, and a third camera (August 22, 2026)

Every figure now carries the posture line you asked for: the one chain of joints
that decides whether the rep is safe, drawn in blue when the shape is held and
amber when it is lost. It is not always the spine - on a squat it is the leg,
because the leg is what caves.

The muscles are colour-coded too: crimson for the prime movers, violet for what
else is working, drawn as bands along the bone rather than blobs. And because
four colours now mean four different things, there is a small key under each
pair.

The bench press has three pictures instead of two. Its two real faults live in
different planes: the profile pair shows the hips coming off the bench, and a
third figure seen from above shows the elbows flaring square - which a side-on
drawing physically cannot show. That third figure carries its own marker and its
own sentence.

---

## v2.22.0 — the exercise figures arrive (August 22, 2026)

Six movements now show you the form, not just the facts. Open Back Squat,
Deadlift, Chest Press Machine, Pull-Up, Barbell Curl or Leg Press and the sheet
opens with two drawings side by side: the lift done right, and the same body
doing the same lift with one specific thing wrong, with an orange ring on the
joint that pays for it. Under them, three sentences — what the fault is, what it
is known to risk, and the one cue that fixes it. In Arabic too.

The drawings are not pictures. Every figure is a list of joint angles against one
shared skeleton, so all 340 movements will end up with the same proportions and
the same weight of line — and the whole thing costs about 32 KB. They also take
their colour from whichever theme you are on, so they will work on themes that
do not exist yet.

The flat barbell bench press is deliberately missing: its main fault is the
elbows flaring, which a side-on drawing physically cannot show. The machine
chest press carries that slot until that is solved.

Nothing else changed, and the other 334 movements look exactly as they did —
these six are a pilot to be judged before the rest are drawn.

---

## v2.21.1 — the purple line, and General reordered (August 22, 2026)

The line you saw down the left of the schedule was the session-type colour still
painted on the edge of each row — the last place that hadn't been cleaned up.
Gone; those rows now look like the ones on the home screen.

And General is in the order you asked for: the language and theme switches,
then **Reference** (movement library first, then the charts and the docs), then
backup, then the to-do list and the message templates.

---

## v2.21.0 — the movement library (August 22, 2026)

**The first genuinely new feature in a while** — everything since July was the
visual rework.

The app has known 340 exercises, with Arabic names for all of them, since the
program feature shipped. But an exercise name was just text: you could read
"Reverse-Grip Barbell Curl" in a program and there was nowhere to go.

**Now every exercise name in a program is tappable** and opens a sheet: what
muscles it works (with the main one marked), whether it is a compound or an
isolation movement, which training day it belongs to, and whether it is an
advanced movement. And under General there is a **Movement library** — search or
browse all 340.

**The search understands both languages from one box.** Type Arabic or English,
or type a muscle like "biceps", and it finds what you mean — including the small
spelling differences that come from typing Arabic on a phone.

Drawings of the movements come later; the sheet deliberately does not show an
empty box where they will go.

---

## v2.20.1 — that odd line on the right (August 22, 2026)

You spotted a line boxing the screen with no left side. Two of its three edges
are meant to be there (under the header, above the tabs); the third was the
scrollbar, which I had coloured in the last release. On a phone a coloured
scrollbar never fades out, so it sat there permanently looking like a border.
The phone's own scrollbar is back.

The week column is also shorter now — nine sessions in one day was building a
tower that took over the top of the screen.

---

## v2.20.0 — the last screens catch up (August 22, 2026)

**What you see:** the evaluation and program screens under a client — and the
program sheet itself — now match everything else. Nothing in the app is still in
the old look.

**The program sheet is the real change.** Each exercise used to be one long
wrapping line with a two-word SWAP EXERCISE button squeezing it, so the movement
name was hard to find. Now the name sits on its own line with the sets, weights
and rest underneath in the typewriter face, lined up down the page, and the swap
control is a small one-word button. It reads like a training sheet.

Also: the last little warning picture is gone from the delete confirmation, the
red buttons are flat instead of gradient, and the doubled line under an opened
client card is fixed.

---

## v2.19.1 — the buttons look pressable again (August 22, 2026)

Pierre's read on the last release: the outlines everywhere made it harder, not
easier, and nothing looked like a button. He was right. Anything you can tap now
has a filled surface again — Complete, the focus tags, the time slots, the day
chips — while the flat, un-gradiented look stays. A selected tag now flips to a
bright fill with dark text instead of just changing its border, which you can
actually see in a row of nine of them.

Also fixed: on the home screen the session-type control was overlapping the date
next to it.

---

## v2.19.0 — the rest of the app catches up (August 22, 2026)

**What you see:** every screen now looks like the home screen did after the last
release. Pierre put it plainly — the home screen was designed and the rest were
not — so the shared pieces moved across in one go: the header, the tab bar, the
lists, the buttons, the forms, the pop-up sheets.

**The boxes are gone everywhere.** Clients, sessions and schedule entries sit on
the floor of the screen with a short bar between them. Buttons are flat and
lettered in the new condensed type instead of the blue gradient pills. A status
reads as a small typewriter label rather than a coloured sticker.

**The little pictures left the interface** — the icons that used to sit in front
of headings and on buttons. The messages you send clients on WhatsApp keep
theirs; those are for the client, not for you.

**One thing that was simply broken is fixed:** in Settings, the two theme names
were printed on top of each other. They now sit side by side.

**Nothing about your data changed** — same records, same counts, same buttons in
the same places.

---

## v2.18.0 — the home screen, rebuilt (August 21, 2026)

**What you see:** the home screen stopped looking like every other app. The boxes
around each session are gone — sessions now sit on the floor of the screen with a
short bar between them, the way plates sit on a rack. The three coloured tiles at
the top are gone too: the week is drawn as seven small stacks, one per day, with
today lit up, and the total beside it.

**A client's package is now a picture.** Instead of reading "5/12", you see the
plates: the solid ones are the sessions used, the hollow ones are what is left,
and when a package is finished the whole row turns the bright accent colour so
you cannot walk past it.

**And the app has its own lettering** — names in a condensed uppercase, every
number in a typewriter face so times and counts line up in a column instead of
shifting about as the screen updates.

**Nothing about your data changed.** Same sessions, same order, same buttons,
same counts — this release only changes how the screen looks. The other screens
keep the old look until each gets its own turn.

---

## v2.17.0 — themes you pick by name (August 21, 2026)

**What you see:** the Drk/Lit switch in General is now a list of named looks —
**Midnight** and **Steel** to start, more to come. Whichever you were using, you
stay on it; the app moves your old setting across by itself the first time it
opens.

**What you do not see: anything else.** The app looks exactly as it did. That is
on purpose. The next release repaints the home screen in a new visual language,
and if the switch and the repaint arrived together and something looked wrong,
there would be no way to tell which of the two caused it.

---

## v2.16.1 — the demo can't message a stranger (August 21, 2026)

**The problem, found by a tester:** the sample clients the `DEMO` login shows are
invented, but their phone numbers used real Lebanese mobile prefixes — so a couple
of them belonged to actual people. Tapping WhatsApp on a fake client opened a chat
with a real stranger. Every tester and every store reviewer shares that same sample
data, so it was aimed at everybody.

**The fix:** in demo mode WhatsApp now opens with the message written out but **no
recipient** — the person picks who to send it to, or sends it to nobody. That
actually shows the feature off better, because you get to read the message the app
composes. It also avoided the alternative of putting one real phone number into the
app for everyone to reach, which would have published that number permanently.

**Nothing changes for Elie.** With his sync token in place, WhatsApp still opens
straight to the client he tapped.

---

## v2.16.0 — honest session numbers, and the groundwork for multiple coaches (August 21, 2026)

**What Elie sees:** cancelled sessions he forgave no longer show a session number.
They never counted toward the client's paid sessions, but the badge still printed
one — and it was whatever the *next* session's number would be. On the real data
there were 44 of these, some reading "#11" on a session worth nothing. They now
show nothing at all. A cancel he did charge for keeps its number.

There was also a real bug in the maths: a session booked into a **past date**
inside the current period was numbered as if it came last. Book on the 2nd with
sessions already on the 1st and 3rd and it said "#4" instead of "#2" — and the
genuine #2 kept its number too, so two rows showed the same one.

**What nobody sees:** a login screen exists but is switched off; the sync code was
split so a database backend can be added later, with the GitHub half **moved, not
rewritten** and verified byte for byte; Arabic layout fixed on the connect screen;
and the crash screen's backup and reset buttons were reading the wrong storage
location.

Checked against Elie's real exported data before shipping: 44 numbers change, and
**not one of them belongs to a session that counts.**

---

## v2.15.1 — a way in for the store reviewers (August 20, 2026)

Google would not accept the app for testing. Its automated check opened SpotSet,
found a screen asking for a sync token, and refused to go further: reviewers have
to be able to see every screen, and they had no way past the first one.

The obvious answer — give them a token — was not acceptable. The only token that
works is the one with full write access to Elie's real client records, and the app
is wired to that one repository, so any working token is a key to the live data.

So the app now accepts the word **DEMO** in place of a token. Typing it opens the
full app on four invented clients and a fortnight of made-up sessions, entirely on
the phone, with the cloud switched off. Nothing typed in demo mode ever leaves the
device, and typing DEMO on a phone that already holds real clients leaves those
clients untouched.

The same check also caught the last screen still calling itself "PTApp" — the token
screen. It was the one screen the rename missed, for the simple reason that nobody
with the app already set up ever sees it again.

---

## v2.15.0 — the app is now called SpotSet (August 20, 2026)

The app has a name for the store: **SpotSet**. Until this release every screen
still said "PTApp", while the Google Play listing being prepared said SpotSet —
so a tester would have installed one name and opened another. The header, the
home-screen name, the browser title and the app icon all say SpotSet now.
"PTApp" survives only as the name of the code repository.

The new icon is a white barbell on the app's own blue gradient.

**Nothing about your data changed.** No new fields, no migration, no change to
sessions, packages, evaluations or programs — a phone that updates sees a new
name and icon and nothing else.

## v2.14.3 — Arabic phrasing tune-up (July 17, 2026)

Elie's rule (sent by voice note): when a literal Arabic translation wouldn't
be understood in the gym, use the English term written in Arabic letters —
his example: "Block" is now **بلوك**, not مرحلة. Nine labels updated to match
how a coach actually says them (أوفست، ديفيسيت، كروس أوفر…). This rule now
guides all future translations.

## v2.14.2 — Exercise names in Arabic (July 17, 2026)

**Arabic mode now shows every program movement in Arabic** — سكوات خلفي,
رفرفة جانبية بالدمبل, بنش برس مائل — with the English original in small faded
text beside it, since many machines are known by their English names in
Lebanese gyms. The small English text also lets Elie spot any translation he
wants phrased differently; each correction is a one-line edit.

All 340 movements in the bank are translated, old programs included — the
Arabic appears automatically because translation happens when displaying, not
when the program was generated. English mode is unchanged, and the Push /
Pull / Legs day headers stay English by Elie's choice.

**Provenance note:** same in-session governance as v2.14.1 below.

## v2.14.1 — Booking form suggests the next free time (July 17, 2026)

**The booking form now opens on 8:15 instead of 9:00** — Elie's actual first
slot of the day — and on a day that already has sessions it jumps straight to
the **first free slot**, walking past everything booked. Booking a second or
third session in a row no longer means scrolling and re-tapping the grid;
the form lands on the right time by itself.

Elie chose the details himself in the design session: the first free *gap*
wins (not "after the last session"), a short gap still counts even if the
session wouldn't fully fit (his call to make), and once he taps a time
manually, changing the date never overwrites his pick. Editing an existing
session is untouched — it always keeps its own time.

**Provenance note:** requested, designed, and approved by Elie directly
in-session on July 17 (identity taken on trust; a request for blanket project
authority was declined). Pierre: review spec + `docs/instructions-v2.14.1.md`.

## v2.14.0 — Trainer picks the training days (July 14, 2026)

**Program generation is no longer stuck at 3 days a week.** The setup sheet
now has a **Days** row — 3, 4, 5, or 6 — pre-picked from the client's level
(more experienced clients get suggested more days) but always overridable
with one tap.

**Picking more than 3 days duplicates a Push, Pull, or Legs day** rather than
inventing a new kind of split. A second chip row lets the trainer choose
which day repeats — pre-ticked from the client's weakest lift so the muscle
that needs the most attention gets the extra session automatically. A
counter keeps Generate disabled until the picks add up correctly.

**A repeated day is a genuinely different workout**, not a copy: same
muscle groups, different exercises, so the client never does the identical
session twice in one week. The main barbell lift (bench/squat/deadlift) only
shows up on the first of the two days — the second day is %1RM/reps like
every accessory exercise. Weekly set totals for the big muscle groups stay
the same — they're just spread across the two days. Small muscle groups
(shoulders, biceps, calves…) train their full sets on both days, so their
weekly volume grows with the extra day — the trainer's deliberate choice.
In the viewer, a repeated day's header shows a small "2" (e.g. "Push 2") so
it's obvious which one it is.

**Nothing changes for programs already generated.** They keep rendering
exactly as before — this is a purely additive change, no migration, no data
at risk.

---

## v2.13.1–v2.13.3 — The trainer's review, applied (July 14, 2026)

Elie reviewed the new program generator and the strength standards, and his
answers shipped the same day in three small releases:

**Deadlift now appears only on Pull day** (v2.13.1). It was also showing up
as an extra leg-day exercise — twice a week total. Elie: deadlift belongs to
back training only. Programs already generated are unchanged; new ones follow
the rule.

**Day names stay in English everywhere** (v2.13.1). Even in the Arabic app,
the training days read Push / Pull / Legs — that's how Lebanese gyms talk.

**Strength scores now respect age** (v2.13.2). The bench/squat/deadlift
rating tables were placeholder numbers with no age adjustment. Elie confirmed
the base numbers and supplied age decline tables, so a 55-year-old is now
rated against 55-year-old standards, not a 25-year-old's. Old saved
evaluations keep their original scores.

**The trainer picks the client's level** (v2.13.3). The program's weekly
volume used to follow the strength scores automatically — but being strong
doesn't mean being experienced. Now the setup sheet suggests a level from the
scores and the trainer can change it with one tap before generating. The
program remembers whether the level was the suggestion or a coaching call.

---

## v2.13.0 — Auto-generated 6-month training programs (July 13, 2026)

**The trainer can now generate a full training program from a client's 1RM
evaluation.** Once a client has a completed strength test on file, a
**Generate program** button on their card builds a 6-month plan: six 4-week
blocks of 3-day Push/Pull/Legs training, with exercises, sets, reps, and
%1RM already filled in.

**The plan adapts to the client.** Total volume comes from their fitness
class (Beginner A through Pro), and whichever lift scored weakest — bench,
squat, or deadlift — gets extra attention on its muscle group, with the
emphasis alternating style block to block so training doesn't get lopsided
over the six months.

**A quick setup sheet before generating.** The trainer sees the class, the
three lift scores with the weak one flagged, picks a method for each of the
six blocks (sensible defaults pre-filled), enters body-fat % (auto-suggests
including a fat-loss block above 18% for men / 25% for women), and picks a
start date.

**The three main lifts (bench, squat, deadlift) show real kilograms** —
calculated from the client's own 1RM — while every other exercise shows a
percentage and rep range for the trainer to judge by feel. Any exercise can
be **swapped** for a similar alternative. Sets and reps are intentionally
not editable in the app — the trainer adjusts on the spot by how the client
performs that day.

**Old programs are never lost.** Regenerating creates a new program and
keeps the previous one in history.

**No data at risk.** This is a purely additive change — nothing about
existing clients, sessions, or evaluations changes.

---

## v2.12.1 — Sync token can now be replaced in the app (July 7, 2026)

**The red sync dot got smarter.** The cloud sync key (a GitHub token) expired
on June 30 and every phone showed a permanently red dot with no way to fix it —
a week of bookings sat waiting on the coach's phone until we shipped this.
Now, when the key has expired, tapping the red dot opens an **Update sync
token** dialog (also always available under General → Backup). Paste the new
key, tap Connect, and everything the phone was holding syncs up — nothing on
the phone is ever touched or lost. The stranded week (22 sessions and a new
client) was recovered the same day.

---

## v2.12.0 — 1RM strength battery replaces the mass-test battery (July 6, 2026)

**Evaluations now measure raw strength.** Instead of push-ups, pull-ups, and
timed squats, "Evaluate" records a **1RM test**: the client's bodyweight plus
their max single-rep bench press, squat, and deadlift. Each lift gets a live
verdict (Weak … Excellent) based on how it compares to bodyweight, plus the
same overall classification (Beginner A … Pro) as before.

**Old evaluations are kept, view-only.** Every 30-second-battery evaluation
already in a client's history stays there — you can look at it or delete it,
but the old form to edit it is gone.

**Norm Charts updated.** General → Norm Charts now shows the strength-standard
ratios instead of the old rep-count tables. These are published general values
until the coach sends his own numbers to confirm.

## v2.11.1 — Evaluation timer & quicker access (June 13, 2026)

**The Evaluate button is now at the top of a client's card.** Open any client and it's right there under their info — no more scrolling past every session to reach it.

**A built-in timer for running the tests.** During an evaluation you pick the test you're doing, then run a 30-second countdown for the rep tests (push-ups, pull-ups/row, squats) — it beeps and vibrates when time's up — or a count-up stopwatch for the 1-mile run. You can adjust the countdown length on the fly (−5/+5 seconds).

**Still fully manual when you need it.** Every number stays editable by hand, so when the 1-mile run was done without you, just type the time the client reported. After the run timer stops it jumps to the next test automatically.

---

## v2.11.0 — Client Fitness Evaluations (June 11, 2026)

**The PT can now score clients against published norms.** v2.11 adds a full fitness evaluation battery directly inside each client's card. The PT measures five tests by hand — push-ups, pull-ups (or inverted row) and bodyweight squats timed at 30 seconds each, plus an optional 1-mile run and sit-and-reach — types the raw numbers into the app, and gets a scored result on the spot.

**Live verdict chips while typing.** As each number is entered, a coloured chip appears beside the field (Weak / Below Average / Average / Good / Excellent) so the PT can give the client immediate feedback without waiting to save.

**A classification tells you where the client stands overall.** The three muscle-test scores are averaged and translated into a fitness band: Beginner A, Beginner B, Intermediate A, Intermediate B, or Pro. The latest classification shows as a badge on the collapsed client card so it's visible at a glance.

**History kept forever, never overwritten.** Each evaluation is saved as its own record with the date, age, and the exact chart version used. Re-evaluate every 8 weeks to track progress — the full history stays in the app. Editing an old record re-freezes its scores; deleting one asks for confirmation and writes to the audit trail.

**The norm charts are visible in-app.** General → Norm Charts shows the exact numbers the app scores with, so there's no guesswork. The sit & reach chart currently uses YMCA published norms (a placeholder until the PT sends his own chart). The 1-mile run gets its own verdict but doesn't affect the muscle-test average.

**Pro/Elite 1RM battery is coming next.** The button for it is visible in the evaluation form but disabled — barbell 1RM tests (bench, squat, deadlift scored against bodyweight ratios) ship in v2.12 once the PT confirms the Elite boundary and scoring approach.

**No schema migration needed.** The new evaluations data is purely additive. Existing clients and sessions are untouched, and the app was verified against a copy of today's live data to confirm zero changes to existing records.

---

## v2.10.4 — More internal cleanup, nothing visible (June 10, 2026)

**One owner for package edits.** Editing a client's package settings or session-count override used to be assembled by hand in two different screens — the exact pattern that caused a silent bug back in April (v2.9.2). All package edits now go through a single, tested code path that also writes the audit trail. Bonus robustness: committing an override from the booking popup can no longer accidentally overwrite client details that were edited on the other phone while the popup was open.

---

## v2.10.3 — Internal cleanup, nothing visible (June 10, 2026)

**Housekeeping under the hood.** Two structural cleanups from the June review, with zero visible change: the repeat-booking feature now builds its sessions through the exact same code as normal bookings (so future features can't accidentally apply to one and not the other), and the "due for renewal" calculation — previously written three slightly different ways in three tabs — is now computed once and shared, so the renewal rule can never drift between screens.

---

## v2.10.2 — Historical session numbers fixed (June 10, 2026)

**Old sessions now show the number they really were.** For clients on contracts, every session from before a renewal used to display the same wrong number — the app always counted within the *current* package, so a March session of a client renewed in April showed "current count + 1" instead of its real place in March. The app now works out which package each session belonged to by its date (skipping the empty zero-day package leftovers some clients have from renewal experiments) and numbers it within that package. A count override stays locked to the package it was set in — it can't bleed into history or into the current period.

**Editing a booking shows the right count too.** The number chip next to the client's name when *editing* a session used to show today's count regardless of the date you were moving it to. It now shows the number the session will actually have at its new date — the same number the confirmation popup and WhatsApp message will use.

**Built for the long run.** Session numbers used to be recomputed from the entire history for every card on screen — fine at 200 sessions, visibly slow at a few thousand. The counting now happens once per data change and is reused by every card, so the Sessions and Dashboard tabs stay fast as history grows into the years.

**Verified against real data.** A first version of the package-matching logic looked right on clean test data but produced nonsense for one real client whose package history contains artifacts from renewal experiments. A new 39-check test now covers exactly those messy real-world shapes, and the final fix was confirmed to change nothing on a copy of today's live data.

---

## v2.10.1 — Health check and fix pack (June 10, 2026)

**A fresh pair of eyes over the whole app.** With a new, stronger AI model available, we ran a top-to-bottom review of the entire codebase — every file, seven different review angles, every finding independently double-checked. About 30 real issues surfaced. This release fixes the urgent and easy ones; the big-ticket items are written up and queued.

**The scariest find: sync was close to breaking on the PT's iPhone.** The code that uploads data to the cloud had a hidden size limit (~65 thousand characters on iPhones), and the data file had already grown past 110 thousand. One growth spurt away from every sync attempt failing permanently with a red dot. Fixed by encoding in small chunks — and the upload is now about half the size too, which matters on Beirut internet.

**Second: old data sneaking past the upgrade machinery.** When a device running an outdated cached copy of the app synced in, or when an old backup file was restored, its records skipped the data-upgrade step and stayed in the old format forever — which could even crash a tab (a leftover safety net had been quietly broken since the v2.9.5 tag rename). Both holes are closed and covered by a new 17-check test that runs against a copy of the PT's real data.

**A round of small annoyances fixed.** Arabic WhatsApp messages no longer contain English dates. Tomorrow's 6pm session no longer glows amber during today's 6pm hour. "This Week" counted 8 days; now 7. The repeat-booking form no longer promises an auto-renewal it doesn't do. The client form is fully translated in Arabic mode. The in-app "App Instructions" button was serving two-versions-old docs — fixed, and bumping it is now part of the release checklist. Plus a faster, smoother feel on the Dashboard and booking form (lots of recomputation eliminated).

**What's deliberately left for next time.** The review also found deeper issues — most notably that historical session numbers display wrong for clients on contracts (every pre-renewal session shows the same number), and that session lists will get slow as history grows into the thousands. Those need careful design, not a quick patch. Everything is written up in `docs/reviews/2026-06-10-fable5-codebase-review.md` so the next work session starts with a ready-made list.

---

## v2.10.0 — Recurring session generator (June 9, 2026)

**Booking a whole protocol in one go.** Lots of the PT's clients train on a fixed weekly rhythm — Mon/Wed/Fri at 8:15, say. Until now he booked each of those ten sessions by hand. v2.10.0 adds a **Repeat** toggle to the booking form: pick the client, tap the weekdays, set one time, type a number of sessions, and the app lays the whole series onto the calendar. Ten sessions on Mon/Wed/Fri simply land across the next ~3.3 weeks — the count is what decides how far it runs, not a fixed number of weeks.

**It shows you the dates before it commits.** Creating ten sessions blind would be a pain to undo, so Repeat ends on a **preview**: every date it's about to create, each ticked, with any slot the client is *already* booked for flagged "Already booked" and pre-unticked. Untick a holiday, untick a clash, then hit **Create N sessions**. They all appear at once and the calendar jumps to the first one.

**Deliberately kept simple and safe.** It only touches the calendar — it does **not** change the client's contract, package, or renewal state, so none of the renewal machinery can misfire. One time for all the days (edit individual sessions later if needed). No automatic WhatsApp at booking time — the app has no server to send "the day before" on its own, so that piece is a separate feature coming next. No schema change, nothing to migrate.

**Tested before deploy.** A new sanity script (`sanity-recurring.mjs`, 21 checks) covers the date math, the conflict flagging, and the new batch-create. All pass.

*This is the first of three features the PT asked for. Next: a fitness-evaluation protocol, then an automatic program suggestion based on the results.*

---

## v2.9.6 — Booking-chip preview math (May 4, 2026)

**A small confusion that kept coming back.** Every couple of weeks the PT would screenshot the app and ask "why does it show zero?" The screenshot was always the same: the booking screen, a brand-new client (zero past sessions), and a chip on the form reading `Nayla Sfeir (0)`. Then he'd tap **Book Session**, the confirmation popup would say `#1`, the WhatsApp would say "session 1 of …" — all consistent — but the chip on the booking form had said `(0)`. He kept reading that as "this booking is session zero" instead of "this client has zero sessions so far."

**Why the chip was right and wrong at the same time.** Two chips, two helpers: the booking-form chip used `getEffectiveClientCount` (the client's CURRENT period count — pre-booking), while the post-booking confirmation used `getEffectiveSessionCount` against the just-created session (the new session's ordinal — post-booking). Both correct in isolation, but presenting two different semantics for the same idea ("the number next to the client's name") in two screens shown back-to-back.

**Fixed by aligning the booking-form chip to post-booking semantics.** It now simulates the booking — appends a preview session at the form's date/time and asks the same helper the confirmation popup uses. So Nayla's chip now reads `(1)` on the booking form, the confirmation says `#1`, and the WhatsApp says "session 1." Three screens, one number. For a client at their contract limit (renewal-due), the chip reads `(1)` too — because the actual booking will auto-renew the package and this session lands as #1 in the fresh package, matching what the PT will see immediately after.

**Edit mode unchanged.** Editing an existing session still shows the client's current period count — that's correct because no new session is being created.

**Pure UI fix.** No schema change, no migration, no new feature. One file touched (`Schedule.jsx`). New TRAP recorded: when a number appears in two consecutive screens of the same flow, both must use the same semantics — pre-action and post-action are different things, and showing both to the user is the bug.

---

## v2.9.5 — Arms split into Bi/Tri + Custom renamed to Endurance (May 2, 2026)

**The PT wanted finer arm tracking.** "Arms" as a single focus tag was lumping biceps and triceps days together — most of his sessions train one head, not both. v2.9.5 splits "Arms" into two independent tags, **Bi** (biceps) and **Tri** (triceps), under both Strength and the renamed Endurance category. Going forward, when the PT opens a Strength session he'll see `Chest, Back, Shoulders, Bi, Tri, Legs, Core, Glutes, Full Body` — Bi and Tri sit side-by-side where Arms used to be. He can pick one or both depending on what the session actually worked.

**The historical sessions get rewritten too.** Hundreds of past Arms sessions can't just be left tagged with a focus that no longer exists in the catalog. v2.9.5 walks every client's Arms-tagged sessions in date order and alternates: 1st becomes **Bi**, 2nd becomes **Tri**, 3rd **Bi**, and so on — independently per client. Cancelled sessions count toward the alternation order (so the sequence the PT sees in his history matches what would have happened day-by-day). Mixed-tag sessions like `[Chest, Arms]` keep Chest and just swap Arms for the alternation pick, e.g. `[Chest, Bi]`. Free-text notes are untouched. This is a one-shot data migration (schema v3 → v4) — runs once on the next app open, then sleeps forever.

**Custom became Endurance.** The "Custom" session type was a misnamed catch-all that mostly mirrored Strength. The PT clarified this slot is really "Strength Endurance" — strength-flavoured movements held for time or volume. v2.9.5 renames it everywhere: the type label in the dropdown, the focus tag list (still anatomical, mirroring Strength's body-part split), and any past session marked `Custom` is rewritten to `Endurance` on the same migration pass. Order, color, and emoji unchanged so muscle memory doesn't break.

**Tested before deploy.** A new sanity script (`scripts/sanity/sanity-arms-migration.mjs`) covers 17 cases — alternation order, cancelled inclusion, out-of-order inserts, mixed tags, idempotency (running the migration twice produces the same result), and the type rename. All pass. The pre-existing v2→v3 sanity test was updated to expect dataVersion 4 (a v2 blob now flows through both migration steps in one load).

**Not in this release:** no UI redesign, no new feature, no client-facing copy change. The Bi/Tri buttons appear in the existing focus-tag chip group; nothing new to learn.

**Post-release fix (May 2, 2026):** the v2→v3 migration sanity test had a hardcoded date stamp for "Alice" that quietly went stale when the calendar rolled from April to May. The migration code was always correct — the test fixture was authored with `2026-04-02` baked in as Alice's "current period start", and on May 2 that value is one window in the past so the migration correctly drops it. Test now computes Alice's stamp at runtime from the same logic the production code uses, so the fixture stays valid forever. New trap entry recorded in `docs/traps.md` ("Hardcoded date stamps in test fixtures rot silently") with a general principle: test stamps that must match a `today()`-derived value get computed at runtime; "stale" stamps that just need to be old can stay hardcoded.

---

## v2.9.4 — Schedule focus-tag preserve (retroactive fix + documentation) (Apr 21, 2026)

**A behavior that was approved three weeks ago, but only half-applied.** On Apr 2, Pierre made a deliberate product decision: when the PT changes a session's type in the inline dropdown (Strength → Cardio and back), the focus tags must NOT be wiped. A single session can mix subcategories across types — think a Strength session that records Back work, then flips to Cardio for a segment, then returns to Strength with Back still selected. Hidden tags from other types stay there, waiting for the switch-back. That commit updated the Dashboard screen. It did not update the Schedule screen, and nobody noticed until the SessionCard-refactor brainstorm ran today and flagged the inconsistency as "possibly a bug, possibly a design choice — we can't tell from the code alone." Pierre immediately recognized it: not a bug in the architecture, but an incomplete rollout that also never made it into the changelog, so future reviewers (human or Claude) had no way to know it was intentional.

**Fixed:** Schedule now preserves focus tags across type changes, matching Dashboard.

**The bigger deliverable is the process fix.** This is the third instance of the same pattern — decision applied to one place, missed in others (v2.8 parser `.mode/.type`, v2.9.2 inline-override storage, now this). The lesson added to `docs/traps.md` is two-part: (1) propagate architected behaviors to every author site in the same commit (pre-commit grep the old behavior, not just the file you touched); (2) every architected behavior decision lands in `changelog-summary.md` AND `changelog-technical.md`, not just a file comment or commit message. A behavior that lives only in a file comment is indistinguishable from personal preference three weeks later. The changelog is the durable record.

**Not in this release:** the SessionCard refactor itself (brainstorm is paused awaiting Pierre's scope decision in a follow-up session). No schema change. No new user feature.

---

## v2.9.3 — Safety Net + Test-Script Promotion (Apr 21, 2026)

**Two debt-reduction items, no new user-visible features.** Both pulled from the backlog Pierre kept after v2.9.2 shipped earlier the same day.

**1. The blank-screen problem is solved.** Until now, if the data in the browser ever got corrupted — by a manual edit, a half-finished write during a crash, or a buggy future migration — the app would render nothing. White screen, no buttons, no way to back up. Data was still safely in the browser, but the user had no way to reach it. v2.9.3 wraps the entire app in a "safety net" that catches any crash and shows a recovery screen instead. Three buttons: **Download backup** (saves your data to a file before you do anything else), **Try again** (reload — sometimes that fixes it), and **Reset** (erase everything and start fresh, with a double-confirm because there's no undo). The recovery screen is deliberately written in both English and Arabic, with no fancy styling, so it works even if the rest of the app is broken — including the language system itself.

**2. The test scripts moved out of the disposable folder.** Five small Node scripts (`sanity-reducer.mjs`, `sanity-counting.mjs`, `sanity-slidingwindow.mjs`, `sanity-migration.mjs`, `sanity-live-migration.mjs`) verify the app's data math and reducers behave correctly. They were sitting in `tmp/` — a folder that any cleanup tool could wipe. They've already paid their rent: the v2.9.2 critical bug had a regression test added to one of them. Moved to `scripts/sanity/` so they're treated as the long-lived assets they are. No behaviour change to the app itself.

**Nothing else changes.** No data migration, no new features, no UI redesign. v2.9.3 is purely "make the app safer to crash and treat the test code with respect."

---

## v2.9.2 — Post-Deploy Review Fixes (Apr 21, 2026)

**v2.9 had a silent bug nobody noticed.** Right after v2.9 (contracts) and v2.9.1 (evening rolloff) shipped, Pierre ran a comprehensive code review — the kind he does after 3+ feature changes per the project rules. The reviewer flagged a critical bug: the booking-confirm pencil-editor (the small `✎` next to the session count in the booking success popup) was writing the override into the **old v2 storage location** that the v2→v3 migration deletes. Result: every time the PT typed a quick override from the booking popup, it got erased on the next app load. Silently. The Clients tab edit form path worked fine — only the booking popup was broken. Caught only because the review re-read both code paths side-by-side.

**Fixed by mirroring the working path** — the booking popup now writes the override into the package, same as Clients.jsx. Added a regression test so this can't come back.

**A second, smaller bug:** if two devices opened the renewal dialog at the same time and one confirmed first, the second device's Confirm tap silently did nothing — the dialog just closed. Now it shows an inline "already renewed by another device" warning and keeps the dialog open so the PT understands what happened.

**Performance smoothing:** the booking form was recomputing "is this client at their contract limit?" on every keystroke for every client × session combination. Now it's computed once per render and reused. Imperceptible on small data, but it scales with the PT's growing client list.

**Cleanup of small things that bug Pierre:**
- Removed an unused legacy helper (`getClientPeriod`) that was kept "for compatibility" — nothing was using it anymore.
- Replaced a brittle string-comparison for change detection with an explicit field check.
- Added a defensive guard for sessions that lack a time (legacy/imported records).
- Removed two `'9999-12-31'` sentinel values that were no longer needed (the underlying helper accepts `null` for "no upper bound").
- Made the audit log size visible in the debug panel so it can be observed approaching the 10k entry threshold.
- Translated the pencil button's accessibility label.

**CLAUDE.md slim-down.** Session-startup printed a warning: `⚠ Large CLAUDE.md will impact performance (40.8k chars > 40.0k)`. Pierre extracted the TRAPS section (the hard-won lessons list) into its own file (`docs/traps.md`) and collapsed older version histories into one-line pointers to their respective instruction docs. CLAUDE.md is now 19.5k characters — under the warning threshold, more focused on what's currently relevant. Two new TRAPS entries added: this incident's lesson ("when refactoring a storage location, grep EVERY read AND write across the whole codebase, not just the file you're in") and a parser-contract note from v2.8.

**No data migration. No new features. No schema change.** Pure cleanup and a critical bug fix that nobody had noticed.

---

## v2.9.1 — Evening Dashboard Cleanup (Apr 21, 2026)

**The evening view got crowded.** After v2.7 made the home screen show "Upcoming Sessions" (today's + future, no cancellations), the list worked great all day. But at night, when Pierre or the PT opens the app to peek at tomorrow's first session, they had to scroll past every session the PT already finished that day. Day-progress value in the morning, scroll-fatigue by dinnertime.

**v2.9.1 rolls off completed sessions 2 hours after their end time.** A session at 17:00–18:00 stays visible through 20:00; at 20:00+ it disappears from the Upcoming list. The Sessions tab still keeps the full history — only the home screen glance is trimmed. No-shows (sessions past their end time that are still marked `scheduled`) stay visible because they still need a decision (mark complete, cancel, or follow up).

**One filter change, nothing else.** No new settings, no data migration, no UI redesign. Both Expanded and Compact views on the home screen share the same list, so both benefit from the one change. Works on dark, light, and RTL the same way.

---

## v2.8 — Manual Session Count Override (Apr 20, 2026)

**The auto count was the only voice in the room.** The session count for each billing period was computed by looking at all scheduled + completed sessions dated inside the period. That's usually right — but when it's wrong, there was no clean way to correct it. If the PT's paper records said the client was on session 10 but the app said 12, his only options were destructive: book a retroactive fake session (pollutes history) or cancel-without-count an existing one (pollutes history). Both leave permanent record-keeping garbage.

**v2.8 adds a per-client manual override for the current billing period.** On the Clients tab → Edit, there's a new small field at the bottom of the form. Type a whole number (`10`) to set the count directly, or a signed number (`+1`, `-1`) to adjust the auto count. A live preview next to the field shows the result: `Auto 12 → 13`. Tap Save.

**You can also edit it right before sending a WhatsApp confirmation.** The booking success popup now shows the pair `#12 → 13` with a pencil (`✎`) next to it. Tap the pencil to change the override on the spot, then tap Send WhatsApp — the outgoing message uses the new value. No need to bounce to the Clients tab mid-booking.

**The override shows up everywhere the period count is shown.** Home tab session cards, Schedule day view, Sessions tab rows — all render `#12 → 13` instead of just `#12` when an override is active. Client chips in the booking popup show `(12→13)`. Every WhatsApp template with the `{number}` placeholder uses the effective value. The only place unchanged is the client list card itself, which shows the lifetime count (not period-scoped) — overrides don't apply there by design.

**It clears itself when the billing period rolls over.** The override is stamped with the period it was set in. When that period ends, the app just stops applying it — no cleanup job, no alert, no migration. The stored value sits inert in storage until the next save sweeps it out, so nothing is lost and there's no ceremony for the PT. If he wants the override to persist into the new period, he just re-enters it (takes a second).

**Small visibility polish alongside.** The session count text on client list cards was too dim in both themes — you had to squint. v2.8 bumps it up a notch so it's readable at a glance.

**Long-press the override field** (hold for 500ms) or right-click on desktop → a help popup appears explaining the syntax with a one-tap Clear button. Input validation handles `+0`/`-0` (null, no-op), non-numeric junk (null), and clamps negative results to zero.

**Two new optional client fields** (`sessionCountOverride`, `overridePeriodStart`). No data migration needed — pre-v2.8 clients load with both fields absent, which reads as "no override", which is the status quo. The fields ride the existing v2.6 per-record merge for sync, so overrides set on one device propagate cleanly without clobbering other edits.

---

## v2.7 — Upcoming Sessions on Home Screen (Apr 20, 2026)

**The home screen went blind at night.** The main section was labeled "Today's Sessions" and only showed sessions dated today. So at 8pm on Apr 19, a session booked for Apr 20 at 7am wasn't visible at all until midnight crossed. The PT couldn't glance at his home screen to see what tomorrow's morning looked like — he had to open the Schedule tab. Uncomfortable for a day-ahead workflow.

**Replaced with "Upcoming Sessions" — all future non-cancelled sessions, closest first.** The section title now shows "📅 Upcoming Sessions (N)" with the count in both Expanded and Compact views. Tomorrow's 7am session appears tonight, below today's remaining sessions. Sessions booked further out (next week, next month) appear below those. Today's completed sessions stay visible so the PT still sees his day-progress ("3 done, 2 to go"), but they roll off at midnight when they become "past". Cancelled sessions are hidden in both views.

**Each card shows its date.** Today's cards say "Today" under the time/type meta row. Future cards show the formatted date (e.g. "Apr 20"). A quick glance tells the PT which day a card belongs to without mental math.

**Compact view's old 5-session limit is gone.** Compact and Expanded now show the same list — the only difference is interaction style (Compact = tap for action sheet, Expanded = inline controls).

**What stays unchanged:** the three stat cards (Clients, Today, This Week) — "Today" still counts only today's sessions because that's a workload-density metric, not an action queue. The in-progress amber glow still fires on sessions currently running. The Compact/Expanded toggle still works. The Schedule and Sessions tabs are untouched.

**Small change, big day-to-day improvement.** ~20-line diff in `Dashboard.jsx` plus one new i18n key (`today` in en + ar). No data migration, no sync impact, no visual redesign.

---

## v2.6 — Bulletproof Multi-Device Sync (Apr 19, 2026)

**Second data loss — "Hala Mouzanar" session vanished.** The PT booked a new client, Hala Mouzanar, for a session on Apr 17 at 10:00. The WhatsApp confirmation went out (saying "Session #3"). The next day, the session was gone — not under her client history, not in remote on GitHub, not in any snapshot going back weeks. Same pattern as the Apr 13 incident: a push silently failed on one device, then another device pushed stale state that didn't include the session, and REPLACE_ALL wiped the original local copy on next open.

**Root cause was four more silent `.catch(() => {})` patterns** in App.jsx that the Apr 13 fix missed. Only `debouncedSync` was hardened then. The initial-load path and the retry-button handler still had the same "pretend it worked, swallow the error" pattern in four separate places. They also set the sync indicator to green (`synced`) BEFORE the push promise actually resolved — lying to the user.

**The real problem with "timestamp wins".** The Apr 13 fix used one `_lastModified` timestamp for the whole state. If mother's phone had an old state and then made any change, her timestamp became "newest" and she'd overwrite everyone's work — even records she had never seen. That's still a data-loss hazard.

**New approach: per-record last-write-wins merge.** Every session, client, and todo now carries its own `_modified` timestamp, stamped by the reducer on every add or edit. On sync, the app unions records by ID — if both sides have the same record, the one with the newer `_modified` wins. **No record is ever discarded** — the worst case is a "tie" where both sides keep their copy of a brand-new record. The PT's fresh edit on his iPhone will always win over mother's stale device because his timestamp is newer. This works even if pushes keep failing for hours — once any push gets through, all three devices converge on the same data.

**Why this is bulletproof for the 3-device setup** (PT iPhone, Pierre Android, mother iPhone, unstable Beirut internet): (1) mother's phone opening after weeks merges-not-replaces, so her stale data can't clobber PT's; (2) PT's fresh session from his iPhone is preserved through any combination of failed pushes, 409 conflicts, or cross-device races; (3) 409 conflicts in `pushRemoteData` now fetch remote, merge, and push merged — no more blind-overwrite of newer remote data; (4) every sync error is visible (red dot) — no more silent swallowing.

**Deletes trade safety for simplicity.** If mother's phone has a client PT deleted, the client will resurrect on next sync. Intentional — this aligns with the project's "never lose user data" rule. The PT can re-delete in a few taps; the alternative (blind deletion winning) could lose real business records.

**Hala's Apr 17 session was NOT auto-restored** by this fix — the data is gone from every snapshot. Pierre re-booked it manually.

---

## v2.5 — Sync Safety, Status Indicator, PWA Fix (Apr 13, 2026)

**Session #0 in WhatsApp fixed.** (Apr 19) The PT reported that booking a brand-new client's first session sent a WhatsApp message saying "Session #0" instead of "#1". Root cause: at the moment the user tapped "Send WhatsApp" right after booking, the React state hadn't finished updating to include the newly-dispatched session. `getSessionOrdinal` then called `findIndex` on a sessions array that didn't contain the new session yet, which returned `-1`, plus the `+1` gave `0`. Fixed in two places for safety: (1) the booking modal in Schedule.jsx now explicitly includes the new session in the list it passes to `sendBookingWhatsApp`, and (2) `getSessionOrdinal` itself falls back to `length + 1` when the session isn't found — treating it as if being appended. Either fix alone would solve it; both make it impossible to leak "#0" into a message. Not platform-specific — the timing quirk can happen on Android, iOS, or desktop.

**Data loss incident fixed.** On Apr 13, the PT lost all of today's sessions, focus tags, and notes. Root cause: Pierre's Android had stale localStorage from Apr 11. When he opened the app at the gym, the initial fetch to GitHub may have failed — but the failure was silently swallowed (`.catch(() => {})`). The auto-complete effect triggered a state change, which pushed the stale 35-session data to GitHub, overwriting the correct 40-session remote. When the PT reopened his PWA, it loaded the corrupted remote data via REPLACE_ALL, wiping his local data too.

**Three guards prevent stale pushes.** The sync effect now requires ALL three conditions before pushing to GitHub: (1) `initialLoad` must be complete, (2) `syncReady` ref must be true (only set when the initial fetch succeeds — stays false on failure), (3) `skipSync` ref must be false (one-time skip for the REPLACE_ALL echo). If the initial fetch fails, no push can happen — the data is safe in localStorage and the user sees a red indicator.

**Timestamp-based conflict resolution.** Every local change stamps `_lastModified` on the data (via a reducer wrapper). On startup, if local is newer than remote, local pushes up. If remote is newer, remote replaces local. This prevents both stale-push (Pierre's device) and stale-replace (PT's device) scenarios.

**Sync status indicator.** A colored dot in the header shows sync state: green = synced, blue pulse = syncing, red pulse = failed. Tapping the red dot retries. All silent `.catch(() => {})` on sync operations have been replaced with visible error handling.

**Debug panel.** Long-press the ⋮ menu button to toggle a diagnostic overlay showing: version, sync state, syncReady flag, session count, client count, last modified timestamp, and token snippet. Useful for troubleshooting without browser DevTools.

**Header simplified.** The version label was removed from the header — it was crammed against the ⋮ dots and barely visible on the PT's iPhone. Now the header right side shows just the sync dot and the ⋮ button, well-spaced. Version lives in the debug panel and the General panel.

**PWA standalone mode fixed.** The app was missing `apple-mobile-web-app-capable` meta tag and a `manifest.json`. Without these, iOS "Add to Home Screen" creates a Safari bookmark instead of a standalone app — the token doesn't persist between opens, and Safari's URL bar shows at the bottom. Pierre's mother hit this setting up the app on her iPhone. Fixed by adding the meta tag, a manifest with `display: standalone`, and an SVG dumbbell icon. The deploy process now copies `manifest.json` to gh-pages alongside `index.html` and `sw.js`.

---

## v2.4 — Visual Polish, Light Theme Redesign, Haptic Feedback (Apr 3–7, 2026)

**Client session count excludes cancelled.** (Apr 7) On the Clients tab, each card showed a total session count that included cancelled sessions — so it could say "5 sessions" while the expanded month view broke it down as "4 + 1 cancelled". Confusing. Now the header count excludes cancelled sessions, matching the PT's mental model (cancelled = "didn't happen") and matching the expanded breakdown.

**iOS keyboard not appearing on session notes.** (Apr 7) The PT (iPhone) reported tapping any session notes field didn't bring up the keyboard. Worked fine on Android. Two-layer bug: (1) the `Modal` component's new swipe-to-dismiss was using React's synthetic touch events at the document root, which interfered with iOS focus events near form fields, and (2) the `.focus-notes` textareas were starting as `readOnly` and removing it in `onFocus` — on iOS Safari, the keyboard decision is made BEFORE focus fires, so this pattern silently breaks the keyboard. Fix: switched Modal to native passive touch listeners with a tap-target dead zone, and removed `readOnly` from all four files (Dashboard, Schedule, Sessions, Clients). The collapse/expand styling still works via the `.editing` CSS class.

**iPhone reachability fix — toggles and modal close.** (Apr 7) On tall iPhones, the Ar/En and Lit/Drk toggles in the top-right of the header were impossible to reach one-handed, and the × button on the General panel was out of reach too. Fixed by moving both toggles into the General panel (top of the sheet, easy thumb reach) and adding a swipe-down-to-dismiss gesture with a visible drag handle to every modal. The header is now cleaner — just logo and the v2.4 ⋮ button. Swipe only activates when the modal content is scrolled to the top, so normal scrolling still works.

**Per-client billing periods.** (Apr 4) Session counts (#1, #2, #3...) and WhatsApp messages now follow each client's billing period instead of always resetting on the 1st of the month. By default nothing changes — it's still calendar month. But the PT can set a custom start date and period length (1 month, 4 weeks, 2 weeks, 1 week) per client. WhatsApp messages include `{number}` (session count) and `{periodEnd}` (period end date) placeholders. Switching the dropdown back to "Default" resets everything cleanly — even if the start date field still has a value, the app ignores it.

**Client session history is editable.** (Apr 4) In the Clients tab, expanding a client's session history now shows focus tags and notes — same as the Sessions tab. The PT can edit past sessions directly from the client view instead of hunting through the full session log.

**Active sessions glow amber now.** (Apr 4) Sessions currently in progress used to have a blue glow — same blue as everything else. Now they glow amber/yellow, which makes "happening right now" visually distinct from "selected" or "active UI element." Works in both dark and light themes.

**Glossier glass, punchier colors, readable text.** (Apr 4) The nav bar and header glass went more transparent with stronger blur — they feel frosted now instead of painted on. The three stat cards (Clients, Today, This Week) have more solid accent fills so the indigo/blue/green actually reads as color. All the small gray text across the app — "PERSONAL TRAINER," phone numbers, session counts, meta info, notes placeholders — got noticeably darker so nothing washes out on the blue canvas. The Ar/En and Lit/Drk toggle buttons have a visible background and border now, with darker inactive text so you can actually read both options.

**Code cleaned up under the hood.** (Apr 4) A comprehensive review caught and fixed: duplicate SVG icons extracted into a shared Icons module (7 icons, ~20 copies eliminated). The cancel session modal (count/forgive) was copy-pasted in two files — now it's one shared component. Native browser `confirm()` and `alert()` dialogs (which were English-only, ugly, and blocked the iOS thread) replaced with themed in-app modals and notification banners. The token setup screen was entirely English — now fully translated. The "at" connector between date and time was hardcoded English — now uses i18n. A variable shadowing bug (callback params named `t` silently hiding the translation function) was fixed in 8 places across 3 files. One RTL layout bug fixed (margin that didn't flip). Stat card colors that broke in light theme fixed by moving from inline styles to CSS classes. None of this changes how the app looks or behaves — it prevents future bugs and makes the code maintainable.

**Light theme feels like its own app now.** The background is a blue-toned gradient (the old beige clashed), cards are **soft blue** (not white — white was too harsh) with shadows that make them float, the header and nav bar are **stronger blue frosted glass** that frames the content, and modals are clean white overlays. Everything has clear visual layers — background (blue-grey) < cards (soft blue) < header/nav strips (stronger blue) < modals (white).

**Everything moves smoothly.** Cards, focus tags, filter buttons, badges, and week day pills all transition between states instead of snapping. The modal slides up with a spring bounce (slight overshoot that settles). Buttons darken and push inward on press. Tappable cards push down 1px. Small things, but the whole app feels more alive.

**Session notes glow blue.** When you tap into a notes field, it gets a blue tint (you're recording). When you type something and tap away, the blue stays — a visual signal that "this session has notes." Empty fields return to normal.

**You can feel the taps.** On Android, tapping nav tabs, focus tags, complete/cancel buttons, filters, delete buttons, and todo checkboxes triggers a 10ms vibration. Subtle tactile feedback that makes the app feel physical. iOS doesn't support this (Safari limitation), but the PT can try it on Pierre's phone.

**The logo is a dumbbell now.** The old icon (two tall rectangles connected by a bar) looked like a water jug. Replaced with a proper horizontal dumbbell — center bar with stacked weight plates on each side. Recognizable at any size.

**Sessions auto-complete 1 hour later.** Previously, sessions were marked completed the moment their end time passed. Now there's a 1-hour buffer — gives the PT time to cancel a no-show before the system marks it done. Sessions from previous days still complete immediately on app load.

**Dark theme header has a blue tint.** The header and nav bar both use a subtle blue-tinted glass instead of being transparent/near-black. They match each other and connect to the blue accent system. Previously they were indistinguishable from the dark background.

**Stat cards have a glow.** The three stat cards on the dashboard now have colored gradient tints (indigo for Clients, blue for Today, green for This Week) instead of being flat.

**Active tab dot.** A small blue dot appears under the active nav tab icon — an extra "you are here" signal beyond the color change.

**Pages bounce like rubber.** Scrolling past the top or bottom of any page triggers an elastic rubber-band effect — the content stretches slightly and springs back. Feels physical and premium, like a native app.

**Light theme deepened into a "blue theme."** (Apr 4) The background shifted from light blue-grey to a deeper steel blue gradient. Cards became opaque white-blue so they separate clearly from the canvas. Header and nav bars use darker blue glass that's more see-through. The theme no longer needs to be bright — just lighter than dark. Switching between themes doesn't hurt the eyes.

**Dark theme nav buttons are readable now.** (Apr 4) Inactive nav labels went from grey (0.55 opacity) to near-white (0.75). The active tab uses mid-blue #3B82F6 instead of the too-pale #60A5FA — strong enough to stand out against the page.

**Notes expand when you tap them.** Session notes show as a single collapsed line by default — the page scrolls freely over them. Tap a notes field and it smoothly expands downward (the session card and tags stay visible above), becomes scrollable for editing. Tap outside to collapse it back. No more accidentally scrolling notes when you meant to scroll the page.

---

## v2.3.2 — Visual Polish: Solid Badges, Indigo Light Theme, Depth (Apr 3, 2026)

**Light theme no longer bland:** The light theme got a personality upgrade. All text now has an indigo tint instead of plain black — headings, labels, meta text all carry a subtle purple-blue warmth. The logo gradient matches. Cards have soft shadows for a layered "3D" feel similar to the dark theme. The nav bar has a top shadow for visual separation.

**Status badges pop:** Scheduled and Completed badges are now solid blue with white text (both themes). Confirmed is solid green, Cancelled is solid red. The old "colored text on pastel background" approach washed out in light theme — these solid fills are visible everywhere.

**Filter tabs are clickable-looking:** The active filter tab (Active, All, Scheduled, etc.) is now solid blue with white text instead of a subtle blue outline. Makes it obvious which filter is selected.

**Delete buttons are unmistakable:** All trash/delete buttons across the app (Clients, Dashboard, Schedule) are now solid red with a white icon. Previously they were faint red outlines that blended into the background.

**Cards have depth:** Both themes now have subtle box-shadows on cards. The dark theme gets a deeper shadow, the light theme gets a softer one. Combined with the slightly more opaque card backgrounds in light theme, this creates the layered look that makes the dark theme feel "3D."

---

## v2.3.1 — Bug Fix Round + Code Review (Apr 3, 2026)

**Timezone bug (toISOString → local helpers):** The app was using `toISOString()` to format dates in several places. This converts to UTC, so midnight in Beirut (UTC+3) becomes 9 PM the previous day. Result: the Clients month navigator jumped by 2 months instead of 1, the Schedule week strip could show wrong dates, and the "This Week" dashboard stat miscounted sessions. The `today()` function had already been fixed in an earlier version, but the same bug existed in 8 other places. All fixed now using new `localDateStr()` and `localMonthStr()` helpers.

**Code review — 11 fixes in one pass:** After the timezone fix, a comprehensive review of the entire codebase caught:
- Infinite recursion in GitHub sync on persistent 409 conflicts (now capped at 3 retries)
- Auto-complete firing N separate dispatches for N lapsed sessions (now batched into one)
- Status badges showing English labels even in Arabic mode (now uses i18n)
- Variable `t` (translation function) shadowed in .map()/.find() callbacks across every component
- GitHub sync firing on every tiny action (now debounced 1 second)
- RTL layout broken by inline `marginLeft` (changed to `marginInlineStart`)
- WhatsApp template "Reset to Defaults" not updating the visible textareas
- Unused imports removed

---

## v2.3 — Blue Accent, Warm Light Theme, Todo Checkboxes (Apr 3, 2026)

**Blue accent everywhere:** The entire app now uses a blue accent color in both dark and light themes. The old red accent is gone — buttons, toggles, selections, focus tags, nav highlights, and active states are all blue. Session type indicators use distinct colors (indigo for Strength, blue for Cardio, purple for Flexibility, etc.) but the UI chrome is consistently blue.

**Warm light theme:** The light theme background was toned down from harsh white to a warm cream/stone palette. Cards blend gently instead of popping with stark white-on-grey contrast. Much easier on the eyes in bright environments.

**Unified logo:** The dumbbell logo icon is the same blue in both themes for a consistent brand look.

**Header layout improved:** The Ar/En and Lit/Drk toggles are stacked vertically instead of side by side, giving the logo and app title more room. Both toggle rows have fixed-width buttons for clean alignment.

**Todo checkboxes:** The To Do list in the General panel now has checkboxes. Tap to mark an item as done — it turns green with a strikethrough. Done items stay visible until deleted. Tap the text to edit, tap the x to delete. Much easier than manually typing "Done" at the end of each item.

---

## v2.2 — Arabic, Light Theme, Editable WhatsApp Messages (Apr 3, 2026)

**Full Arabic support:** The Ar/En toggle in the header now switches the entire UI to Arabic — all labels, buttons, section titles, dates, and empty states. The layout flips to right-to-left (RTL). Session types and focus tags stay in English (the PT knows them that way). Dates use Arabic-Lebanon locale when in Arabic mode.

**Arabic WhatsApp messages:** Default booking and reminder message templates are now available in Arabic. When the language is set to Arabic, the default templates switch automatically. Custom templates (edited in General panel) override the defaults regardless of language.

**Editable WhatsApp templates:** Both the booking confirmation and reminder messages can now be customized from the General panel (⋮ menu → WhatsApp Messages). The PT can rewrite the messages however he wants using placeholders: `{name}`, `{type}`, `{emoji}`, `{date}`, `{time}`, `{duration}`. A "Reset to Defaults" button restores the originals.

**Light theme:** A Lit/Drk toggle in the header switches between the dark theme (default) and a new light theme — white background with blue accent color replacing red. Both theme and language preferences persist across sessions.

---

## v2.1 — Streamlined Workflow, Readability, Language Toggle (Apr 3, 2026)

**Confirmation removed:** The "Confirm" button and "Confirmed" status have been hidden everywhere — sessions go straight from Scheduled to Completed. The Confirmed stat card is gone from the Dashboard. The PT never used confirmation, so it was just clutter.

**Auto-complete lapsed sessions:** When a scheduled session's end time passes, it's automatically marked as completed. No more forgotten sessions stuck on "Scheduled" from yesterday. If a session needs cancelling, the Cancel option is still there.

**Completed sessions are editable:** In the Sessions tab, completed sessions now have tappable focus tags and an editable notes field — same as the Schedule and Dashboard views. Previously these were read-only after completion.

**Better readability:** All secondary text (labels, meta info, notes, placeholders) has been brightened for better visibility on the dark background. The app was hard to read in bright environments.

**Language toggle (Ar/En):** A small Ar/En pill toggle in the header, between the title and the ⋮ button. Defaults to English, persists across sessions. Arabic translations will be wired up in a future version.

**Editable todo list:** Todo items in the General panel can now be tapped to edit inline. Previously they could only be added or deleted.

---

## v2.0 — Nicknames, General Panel, Backup & Docs (Apr 2, 2026)

**Nicknames:** Clients now have a nickname field that auto-fills with their first name. The nickname is used in WhatsApp messages instead of the full name — "Hi Ahmad!" instead of "Hi Ahmad Khalil!". Existing client names were auto-capitalized and nicknames populated during migration.

**General panel (⋮ button):** The backup/restore section was moved out of the Clients tab and into its own panel, accessible from the ⋮ button in the header. The panel also includes links to the app's documentation (instructions and changelog) on GitHub.

**Backup improvements:** Four options now available — local Backup, Cloud Backup (GitHub snapshots), local Restore, and Cloud Restore. Restore always merges by ID: adds missing records without overwriting existing ones.

**Data schema v2:** Migration auto-capitalizes all existing client names and populates the nickname field with the first name.

---

## v1.9.2 — Restore Cancelled Sessions, Sessions Default to Scheduled (Apr 2, 2026)

Two fixes driven by real use:

**Restore cancelled sessions:** The PT accidentally cancelled Pierre's completed session that had notes and focus tags. Before, cancellation was permanent — data was preserved but there was no way back. Now cancelled sessions show a "↩ Restore" button (back to Scheduled) and a "✅ Complete" button (mark done directly). Available on both the Schedule tab and the Sessions tab. Notes and tags are never lost.

**Sessions tab defaults to Scheduled:** The Sessions tab now opens showing only scheduled sessions — what's coming up. Cancelled sessions are out of view by default. Tap "Cancelled" or "All" to see them.

---

## v1.9.1 — Offline Mode, Smarter Highlights, Client History (Apr 2, 2026)

A batch of quality-of-life improvements:

**Offline support:** The app now works without internet. A service worker caches the page after the first load, so the PT can open it even with no connection (common in Beirut). Google Fonts load non-blocking — if they don't load, the app uses system fonts and still looks fine.

**Current session glow:** The session card for whatever's happening right now gets a visible red glow — tinted background, red border, soft shadow. If multiple sessions run at the same time (group training), they all glow. The old 1px nearly-invisible border is gone.

**Sequential session numbers:** The #N on cards now means "this is the client's Nth session this month" — #1 for the first, #2 for the second, etc. Before, it showed the same total on every card which wasn't useful.

**Client session history:** Tap a client card on the Clients tab to expand it. Shows their sessions for the current month with a summary (total, completed, cancelled). Browse other months with < > arrows.

**Sessions tab cleanup:** Defaults to "Active" view (hides cancelled sessions). New "Active" filter button added alongside All, Scheduled, etc.

**Focus tags persist:** Switching a session type (Strength → Cardio → Strength) no longer wipes the focus tags. They're hidden when viewing a different type but come back when you switch back.

---

## v1.9 — Tap to Change Session Type (Apr 2, 2026)

Sometimes the PT books a session as "Strength" but switches to cardio or HIIT during the actual workout. Before, he'd have to open the Edit modal just to change the type.

Now the session type on each card is tappable — tap it, pick a new type from the dropdown, done. Focus tags automatically reset to match the new type (old tags like "Chest" don't make sense for a "Cardio" session). Notes stay untouched.

Works on both the Schedule tab and the Home tab (expanded view). One tap, everything adjusts.

---

## v1.8 — Work From Home Screen (Apr 2, 2026)

The Home screen used to just show a list of upcoming sessions. Tap one to see options. Simple but limited — the PT couldn't tag what he did during a session without switching to the Schedule tab.

Now Home defaults to a full working view: all of today's sessions with every button and feature right there. The current or next session has a subtle glow so the PT knows where he is in his day. A "Compact" toggle switches back to the old simple list for a quick overview.

We tried auto-scrolling to the current session but removed it — with only 5-8 sessions per day, the glow is enough and scrolling could be annoying if you're looking at something else.

---

## v1.7 — Record What Was Done (Apr 2, 2026)

After a session, the PT can now tap tags to record what they worked on. A "Strength" session might be tagged "Chest + Arms". A "Cardio" session might be "Running + Stairs".

Each session type has its own set of tags (muscle groups for Strength, activities for Cardio, etc.). Tap a tag to activate it, tap again to remove it. No save button — it saves instantly.

There's also a notes field for anything the tags don't cover. The PT can write things like "Bench press 3x10 80kg" — we can parse these later for detailed tracking.

The tags show up in the Sessions history so there's a record of every workout.

---

## v1.6 — Smarter Booking + Session Counting (Apr 1, 2026)

Four improvements in one update:

**Visual time picker:** The old time dropdown was replaced with a grid of buttons. Slots already taken show up in red with the client's name. The PT can see at a glance what's booked and what's free. He can still book on a red slot if he wants to (for group sessions or back-to-back).

**Monthly session counter:** Each client's session card now shows a number like "#3" — meaning this is their 3rd session this month. The PT gets paid per month for a set number of sessions (usually 10), so knowing the count at a glance matters.

**Cancel with accountability:** Cancelling a session used to just delete it. Now the PT chooses:
- "Count" — for no-shows or last-minute cancellations. The session counts toward the monthly total even though it didn't happen. The client used one of their sessions.
- "Forgive" — for legitimate cancellations with proper notice. Doesn't count against the client's monthly total.

**Client profiles:** Added optional gender and birthdate fields.

Also changed the default session length from 60 to 45 minutes.

---

## v1.5 — Book Multiple Clients at Once (Apr 1, 2026)

The PT sometimes trains two or three people at the same time. Before, he had to create each booking separately — same time, same type, different client. Tedious.

Now he picks multiple clients from the dropdown. Each one appears as a little tag. Hit "Book Session" and it creates separate appointments for each. Then WhatsApp confirmations cycle through the clients one by one.

The sessions are completely independent — the PT can confirm, complete, or cancel each one separately. It's just a faster way to create them.

---

## Before v1.5 — The Foundation

The app started as a simple mobile-first tool: manage clients, book sessions, send WhatsApp confirmations. Dark theme, works on any phone browser, all data stored on the device.

The PT bookmarked it on his iPhone and started using it immediately. All his clients on day one were booked through the app. That early adoption proved the UX was right and shaped every decision since: keep it simple, keep it fast, don't add friction.

---

## Guiding Principles

These rules emerged from building the app and watching how the PT actually uses it:

1. **Simple beats clever.** The PT adopted the app because it's easy. Extra confirmations, complex flows, and "just in case" features add friction. If a mistap takes one tap to undo, don't add a confirmation dialog.

2. **Watch first, build second.** When we're not sure about a feature, ship the simplest version and see what happens in real use. Assumptions about what the PT needs are usually wrong.

3. **Everything counts.** The PT won't consistently mark sessions as confirmed or completed — he's busy training. So every session counts toward the monthly total. Only cancelled-and-forgiven sessions don't count.

4. **Don't solve imaginary problems.** This is a single-user app on one phone. Edge cases that require multiple simultaneous users or real-time sync don't apply yet.

## v2.9 — Session Contracts & Package History

**Core:** Optional per-client contract size (default 10 when filled in); billing period extends past time window until contract is met; red "Renewal due" flag fires when hit; renewal via explicit button or auto-advance on next booking.

**Data model:** Every client now has `packages[]` — first-class history of past + current packages. Root `periodStart` / `periodLength` / override fields moved inside the current package. DATA_VERSION bumped 2→3, migration automatic and non-destructive.

**UI:** Edit form billing section rewrites period as unit+value, adds contract field, status line "Package #N · Session X/Y". Red state on Clients cards + Dashboard "Due for renewal" section + booking confirm banner. Shared RenewalModal used from both Clients and Dashboard.

**Forensics:** `state.auditLog[]` captures every package lifecycle event. Append-only, syncs via mergeById union. Inspect via exported backup.

**New doc:** `docs/app-health.md` — Feature Overhead Register tracks knobs on medium/heavy-path features (audit log, future accounting).
