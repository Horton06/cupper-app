# Cupping: spec

A rebuild that starts from how a cupping goes. One taster, one phone, one hand. v6.1 in `prototype/` is untouched; this folder stands alone.

## 1. The flow

Three screens. The middle one carries the whole walk.

| The cupping | The phone |
|---|---|
| Set the table | **Table.** Five numbered cups are already there. Start is one tap. Names, roast number and roast date are optional and can be filled in at any point, including at Finish. An unnamed table is a blind table. "+1 cup" on a row adds a second cup of the same coffee. |
| Dry fragrance | **Cup.** Notes only. They are timed as before the pour. |
| Pour | The **Pour** button, top right of the cup. It becomes the clock. |
| Break the crust | Same screen. Notes only. Your fragrance notes sit there, dimmed, as earlier marks. |
| First lap, hot | Same screen. From minute 7 the four scales appear on their own ("Tasting already" brings them sooner). |
| More laps | Same screen. Earlier notes are dimmed chips; earlier scale values are dimmed on their tracks. Touch only what changed. |
| Finish | **Finish.** Every cup side by side for the first time, an Overall for each, everything editable in place, Submit. |
| Talk | Not on the phone. No pass or fail anywhere. |

**Moving to the next cup** is the largest button, bottom right, and wraps from the last cup to the first. The numbered dots beside it jump to any cup.

**On a cup you see that cup and your own marks on it.** Nothing from another cup appears before Finish. That rule also rules out a "recent notes" shortcut, which would show other cups' notes. Speed comes from position instead: the twelve tiles and the two tracks per scale never move.

## 2. The cup screen

From the top: the cup, your marks on it, the scales, the category tiles, the cup dots and Next. Nothing scrolls except your marks if there are more than two rows of them.

**A note is three taps:** category tile, the note, its strength. The category sheet shows the category itself, its families and their flavors together, so you stop at whichever level is true: "Fruity, strong" is two names shorter than "Blackberry, strong" and the same number of taps. Tapping a name shows its description and related notes above the strength buttons, which is where someone learning their palate reads. Nothing is logged until a strength is tapped.

**Held or faded is two taps:** the earlier chip, then a strength (held) or Gone (faded). Untouched means not checked, and is stored as nothing.

**Scales are two separate controls each,** as on the forms. How much is a bar that fills, 0 to 15; touch where the value is, or slide. How good is one of nine numbered cells. One touch each, no sheet, no confirm. A number rides above your finger while you touch. Touching the value you just set clears it. How good can be skipped; it is stored as nothing.

**Faults** are the amber tile and amber chips, a separate kind in the data. **Feel** holds the mouthfeel words, which belong to Body. **Comment** opens the keyboard.

**Changing something** happens where it is shown: tap a chip for its strength or Remove, touch a track, tap a comment, tap the cup's name for its details, tap the clock to move the pour.

## 3. What I did differently from the brief, and why

- **Laps come from the walk, and the clock only names them.** A new lap on a cup starts when you have marked another cup in between. The minute then labels it hot (to 14), warm (to 21) or cool. Fixed minute bands would mislabel a slow table. Laps are worked out from the marks and never stored or asked for.
- **The pour can be moved.** Tap the clock: one minute earlier or later, or not poured yet. Every mark keeps its real time, so the minutes are worked out again.
- **Changes at Finish are tagged `review`,** so an adjustment at minute 25 is not read later as a cool-lap impression.
- **Blind is not a setting.** Leave the names empty; fill them in at Finish.
- **Later laps re-rate only what moved** (your answer). The dimmed value is your last one; an untouched scale stores nothing for that lap.
- **No 2D pad** (your answer). The speed comes from both tracks being on the cup itself with no step in or out.

## 4. Tap count, pour to submit, five cups

Measured by driving the real page (`tools/walkthrough.js`), not estimated: **197 taps.**

| Stage | Per cup | Assumed | Taps |
|---|---|---|---|
| Pour | | one tap | 1 |
| Break | 3 + next | one aroma note | 20 |
| Hot lap | 9 + 8 + next | three notes; four scales, how much and how good | 90 |
| Warm lap | 7 + 2 + next | one note held, one gone, one new; two scale values moved | 50 |
| Cool lap | 4 + 1 (+ next) | two notes held; one scale value moved | 29 |
| Finish | | open Finish, five Overalls, Submit | 7 |

Not counted: setting the table (one tap with no names) and dry fragrance (three taps a note, one to move on).

**The hot lap is 18 touches a cup.** At 20 to 30 seconds that is tight but real, and it is the number to test at the table. If it runs long, how good is the half to leave for a later lap: 14 touches without it.

## 5. Data shape

```
Table   id, type: cupping, createdAt, startedAt, pouredAt, tasteFromMin, finishedAt, submittedAt, vocabVersion
Coffee  id, name?, roastNumber?, roastedOn?            <- two cups of one coffee share this
Cup     id, position, coffeeId
Mark    id, cupId, tasterId, at, min, review?          <- min: minutes since the pour; nothing before it
        kind: flavor | fault | mouthfeel   node, name, path: [..], strength: 1..3, or 0 for gone
        kind: intensity                    attr, value: 0..15
        kind: quality                      attr (acidity, sweetness, body, finish, overall), value: 1..9
        kind: comment                      text
```

- **Marks are all a taster creates.** A scale's value is its latest mark; the history is the list.
- **Not rated is no mark.** Intensity and quality are separate marks, so either can exist alone.
- **A note kept on a later lap is a new mark** with its own minute. Gone is a mark with strength 0. No mark means not checked.
- **A correction on the same visit to a cup changes the mark in place.** After you move on, a change is a new mark.
- **`at` is the truth and `min` follows from the pour.** Moving the pour recomputes `min`.
- **Fragrance, aroma and flavor are not stored.** A note before the pour is fragrance, before `tasteFromMin` it is aroma, after it is flavor.
- **Days off roast is derived,** never stored.
- **A note carries its node, name and path,** so records stay readable if the vocabulary changes.
- **Room for later:** `tasterId` is on every mark and `type` on every table, so a team database and other session types add rows and presets, not migrations. The CVA's fragrance, aroma and flavor intensities would be three more `attr` values.

Against the CVA: intensity is the descriptive form's 15-point scale and quality the affective form's 9-point scale, for Acidity, Sweetness, Mouthfeel (Body here) and Aftertaste (Finish here), plus the affective Overall. No score is calculated.

## 6. On the phone

- **Stays awake** with the Screen Wake Lock, re-taken whenever the page comes back to the front. Needs iOS 16.4 or later.
- **Survives a lock or reload:** every tap is written to the phone's storage straight away, including which cup you are on. The clock is the pour time, so it is right after any gap.
- **Works without signal** once it has been opened once.
- **Add to Home Screen** gives about 100 points more height. A Home Screen copy keeps its own records, separate from Safari's, so pick one and stay with it.
- **Records stay on the phone:** the last 30 tables, under Past tables. Nothing is sent anywhere.

## 7. What this does not prove

- Whether 18 touches fits in the time. Only a table will say.
- Whether a 22-point cell on the how-much bar is fine enough to hit standing up. The number above the finger is there for that, and sliding corrects it.
- Anything about feel. No haptics on the web; native comes after the flow is right.
- The wake lock and Home Screen behaviour were not run on a real iPhone here. The rest was run in a phone-sized browser.

## 8. Files

`index.html`, `style.css`, `app.js` are the app. `notes.txt` (copied from v6.1) is the vocabulary to edit; `vocab-tree.json` says what rolls up to what; `node tools/build-vocab.js` bakes both into `vocab.js`. `sw.js` is the offline copy.
