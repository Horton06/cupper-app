# Tasting core: spec

3 December 2026. Covers one thing: the moment of tasting. Setup and compare are described only as far as tasting needs them. The prototype is `prototype/index.html`, a single file with no build step. The older Expo app in this repo is untouched and unused by it.

## 1. How tasting works

One screen, never a form. From the bottom up, in order of how often the thumb needs each thing:

| Zone | What it does |
|---|---|
| Flavor pad | A fixed 3×3 grid of the nine SCA wheel categories. Most-used, so nearest the thumb. |
| Live line | The last mark, with a three-step strength control and a remove button. |
| Scales | Acidity, Sweet, Body, Finish, Overall. Each button is a miniature of its own chart. |
| Cup rail | One numbered button per cup, a table overview on the left, a typed comment on the right. |
| Cup card | The cup number, what it is (unless blind), days off roast, the clock, and the notes so far, grouped by pass. Read often, touched rarely. |

### Flavor: tap to narrow, flick for strength

- Tap a category and a note exists at once ("fruity" is a real answer). The pad then shows that category's families in the same grid.
- Tap a family and the same note becomes more specific. Tap a flavor and it becomes specific again, then the pad returns home.
- To stop early, tap the cell you started from. It is under your thumb already, so "fruity, strong" is a flick and a tap in one place.
- Strength is the direction of the touch: lift in place for medium, slide up for strong, slide down for faint. The tile previews the result before you lift, so you can change your mind mid-touch.
- Positions never move. The outer ring of the grid runs clockwise in wheel order with Sweet in the centre, so neighbours on the grid are neighbours on the wheel. Each tile lists what sits inside it in small type, which is the learner's map of the wheel.

Why direction and not distance or position: it needs no reading and no haptic count. Three outcomes, three distinct movements. It also matches what the team knows, because Cropster tags descriptors low, medium or high.

### Scales: one touch sets how much and how good

Tap a scale and the pad becomes a chart. Up is more (0 to 15, the CVA intensity scale with its low, medium and high bands). Right is better (1 to 9, the CVA impression-of-quality scale). Touch, slide, lift.

Two things appear on the chart while you place the mark:

- The other cups, as numbered circles. You place this cup against them, which is how cups are actually judged.
- This cup's earlier passes, as a dotted trail. That trail is the record of how the cup changed as it cooled.

Overall has no "how much", so it is a single line from 1 to 9.

### Passes cost nothing

Every mark is stamped with seconds since the pour. One tap ("Water's on") starts the clock. The pass name is derived from the clock: dry before the pour, crust to 8 minutes, hot to 16, warm to 26, cool after. The taster never picks a pass. They can pin one if the clock has it wrong, and the mark records that it was pinned.

Because the minutes are stored and the pass name is only a label, the boundaries can be changed later without touching old data.

Within one pass, touching a scale again corrects the earlier mark. In a later pass it adds a new point. Earlier notes stay on the card, dimmed. Tapping one logs it again for the current pass ("still there"), which makes the second and third laps faster than the first.

The cup rail puts a dot under every cup you have marked in the current pass, so you can see where you are in a lap.

### Provisional until submitted

Any mark can be changed or removed until the taster submits. Notes keep the order they were made in.

## 2. What is captured, and what I cut

The default set comes from the CVA descriptive and affective forms. Sources for the CVA details are in section 8; I could not read the SCA documents directly, so treat the exact wording as unconfirmed.

| CVA has | This design | Why |
|---|---|---|
| Intensity 0 to 15 for seven sections | Kept for acidity, sweetness, mouthfeel (called Body) and aftertaste (called Finish) | These four are the ones a working table argues about. |
| Fragrance, aroma and flavor intensity | Cut as scales | The notes carry it. A note made before the pour is fragrance, during the crust is aroma, after is flavor, and each has a strength. The clock sorts them for free. |
| Flavor descriptors, check up to 5, two levels deep | Replaced by the full three-level wheel, any number, each with strength, in order | Richer and faster than ticking boxes. Rolls up to the CVA categories exactly, since they are the wheel's top two levels. |
| Quality 1 to 9 for eight sections | Kept for the four scales and overall | Quality comes free with the same touch as intensity. Rating fragrance, aroma and flavor quality separately on every pass is the form pulling attention off the cup. |
| A score out of 100 | Not calculated | The formula needs all eight quality ratings and five cups per coffee. With fewer it is not a CVA score, and showing one would mislead. See the note below. |
| Main tastes (up to 2) | Cut | Sour and sweet are scales. Bitter and salty are on the wheel under Other, Chemical. |
| Mouthfeel words (rough, oily, smooth, mouth-drying, metallic; up to 2) | Cut from the prototype | Typed comment for now. This is the cut I am least sure of, because "silky" and "syrupy" are product-copy words. If you find yourself typing them, they earn a place. |
| Non-uniform and defective cup counts | Cut | They assume five cups per coffee. Your tables have one or two. A taint is a note. |
| One rating per section for the whole session | Replaced by a rating per pass | CVA asks for at least three rounds as the coffee cools but records one number. Keeping each round is the addition that shows which coffees hold up. |
| Positive or negative per descriptor (Cropster) | Cut | Most descriptors announce their own direction. Worth adding if the team uses it today. |

**A trap to avoid later.** If a CVA score is ever added, an unfinished sheet must show no score. In the formula, eight untouched ratings left at the midpoint produce 79, which looks like a result. And CVA scores are not interchangeable with 2004-form scores, so they must never share a field.

## 3. Approaches I considered for flavor

1. **Fixed grid, tap to narrow, flick for strength.** Built. Large targets, works with a wet thumb, learnable as a sequence of positions, and the narrowing teaches the wheel.
2. **One continuous stroke** (press a category, slide out to a family, on to a flavor, lift). Faster for an expert in theory. A wet thumb that loses contact mid-stroke commits the wrong level, and the labels open under the thumb where a learner cannot read them.
3. **A map in the manner of How We Feel**, where the place you touch sets both the flavor and its strength. This is what you pictured. With nine categories it needs each region to hold several strength bands, which makes each band too small to hit without looking. It also leans on haptics to confirm where you are, and the web cannot provide them on iPhone.

Where I landed differently from you: I kept the "one touch, two values" idea but moved it to the scales, where there really are two independent axes (how much, how good). For flavor I used direction. If the grid feels flat in the hand, approach 3 is the one to revisit once haptics are available in a native build.

## 4. Setup, at the depth it needs

- A table is a number of cups. That alone is enough to start.
- Each cup may have a name, one or more roast numbers (several for a blend), and a roast date. All optional.
- **Days off roast** is roast date against table date. In the real app the roast number should bring its date with it, from a list of roasts imported from wherever roasts are logged, so nobody types a date. The prototype takes the date by hand.
- **Blind** hides names on the tasting screen until someone reveals them. In the real app the person who sets the table is the only one whose phone holds the names before the reveal.
- Whoever sets the table shares it with a code or a link. Everyone else joins and gets the same cups. The pour time is part of the table, so one person taps "Water's on" and the others inherit it when they join, or tap it themselves.

## 5. Compare, at the depth it needs

- Each taster's log is their own list of marks. Nobody edits anyone else's. Combining a table is therefore a plain merge with nothing to reconcile, and it does not need to be live.
- The same views work for one taster or many: per cup, the notes by pass with how many people said each, and each scale as a cloud of points on the same chart used for capture.
- Per cup across passes: the trail. This is where "holds up" and "falls apart" become visible.
- The output for labels and copy is the merged note list per cup, in order, with strengths.

Not designed yet. The prototype's table view is a single-taster version so you can check a lap at a glance.

## 6. Data shape

Four kinds of record. Everything later (insights across tastings, reference profiles, roast curves, QC measurements, accounts) attaches to one of them without changing it.

```
Table      id, createdAt, pouredAt, blind, revealedAt, vocabulary: "sca-wheel-2016", scaleSet: "default-1"
Cup        id, tableId, position, label?, roasts: [roastNumber], kind? (production, retail, green sample, other roaster)
Roast      roastNumber, roastery, roastedOn, coffee?        <- curves, colour, moisture, weight loss attach here later
Mark       id, tableId, cupId, tasterId, at, sincePourSeconds,
           pass: {name, source: clock | pinned},
           kind: flavor | scale | text
           flavor: {path: [category, family?, flavor?], strength: 1..3}
           scale:  {attribute, amount: 0..15 | null, quality: 1..9}
           text:   {body}
Submission tableId, tasterId, submittedAt
```

Decisions inside that shape:

- **Marks are the only thing a taster creates.** The current value of a scale is its latest mark. History is the list. Nothing is overwritten after submission.
- **Time is stored raw.** Pass names are derived, so the boundaries can change, or be replaced by a cooling model, without rewriting marks.
- **A flavor is a path of any depth.** "Fruity" and "Fruity, Berry, Blueberry" are the same kind of record, so insights can roll up or down the wheel.
- **Scales carry their own range.** A fuller CVA sheet or a house scale can sit beside the default set.
- **Days off roast is never stored.** It is derived from Roast and Table.
- **The taster is on the mark, not the device.** Accounts can arrive later without migrating anything.

The prototype stores `{table, cups, marks}` in this shape, minus Roast and Submission as separate records. "Copy data" in the table view gives you the JSON.

## 7. Platform recommendation

**Build the real app native for iPhone, in SwiftUI, distributed through TestFlight.** Use this web prototype first to settle the interaction, because changing it costs nothing.

The reason is one finding. Since iOS 26.5 a web page on iPhone cannot trigger a haptic from code, including inside an app saved to the Home Screen. Apple closed the last workaround on purpose, and the change is still in place in iOS 27. Your goal of capturing without reading the screen depends on the hand being told what happened. On the web the phone is silent to the hand.

Two further reasons, smaller:

- Storage. A native app's data sits in its own container. A web app's data can be removed by the browser's rules, or with the Home Screen icon.
- Edge gestures. A web app cannot turn off the swipe-back from the left edge or soften the swipe-up at the bottom. A native app can defer both.

What native costs you: an Apple Developer account, Xcode on your Mac, and each build goes out through TestFlight (up to 100 internal testers, who need a role on your developer team; external testers need the first build reviewed). Claude Code can write SwiftUI and Xcode 27 has agent support built in, though I did not verify how smooth that loop is.

**The alternate is Capacitor**: this same web code inside a thin native shell, with a native plugin for haptics. Pick it if anyone at either roastery cups on Android, or if you want to keep changing the interface as quickly as a web page allows. You still take on Xcode and TestFlight, and nobody has measured the delay between a touch and a haptic across that bridge, which matters for a tick during a slide.

Technical choices you will meet, one sentence each:

- **SwiftUI**: Apple's current way to build iPhone screens in code. It is the default and the right one here.
- **SwiftData**: Apple's built-in on-phone database. Use it; the data shape above maps onto it directly.
- **CloudKit**: Apple's sync service tied to iCloud accounts. It is the cheapest route to "everyone's logs come together" without building logins, when you get there.

## 8. What the research found, and how far to trust it

Checked against primary sources (Apple's Safari release notes, WebKit source and commits):

- Safari 27.2 on iOS 27.2 is current. Any site added to the Home Screen opens as a web app since iOS 26.
- `navigator.vibrate` is unsupported on iPhone. The hidden-switch haptic trick stopped working in iOS 26.5; WebKit's commits say haptics should fire only for real taps on a real switch.
- A proposed Web Haptics API exists but ships nowhere, and Apple has taken no position.
- Screen wake lock works in Home Screen web apps since iOS 18.4.
- TestFlight tester limits as above.

From secondary sources or search excerpts only, because the SCA and Cropster sites were blocked from this session:

- The CVA form details in section 2, including the 0 to 15 scale, the quality anchors, the descriptor limits and the score formula.
- Cropster's cupping sheets include the CVA combined form (added July 2025), and descriptors take low, medium or high plus positive or negative.
- SCA 102-2024 asks for at least three rounds of tasting as the coffee cools and gives no fixed start time. The "taste from 8 to 10 minutes" convention comes from the older protocol, so my pass boundaries are a starting guess, not a standard.

Not verified at all:

- How the How We Feel check-in works in detail.
- Any measured evidence on thumb reach newer than 2013, or on tap sequences against strokes.
- How Cropster links a cup to a roast, or shares a session between cuppers.

**One thing to check before this is ever sold or made public.** The flavor wheel is published under a licence that forbids commercial use and derivatives (CC BY-NC-ND 4.0, per a third-party copy; I did not read the SCA's own terms). Internal use at two roasteries is one thing. A public app built on the wheel's structure probably needs the SCA's permission.

## 9. Assumptions I made

- A tap with no flick means medium. It is a default, not a statement, and later analysis should treat it that way.
- Pass boundaries are 8, 16 and 26 minutes after the pour.
- Body is CVA's mouthfeel intensity. Finish is CVA's aftertaste intensity.
- A cup is one position on the table, however many bowls sit there.
- Right-handed layout. Nothing is mirrored for the left hand yet.
- Typed comments use the keyboard's own dictation. No separate voice feature.

## 10. What the prototype does not prove

- Haptics. It has none on iPhone, for the reason in section 7.
- Several people. It is one taster on one phone.
- Whether the clock-derived passes hold when a lap straddles a boundary. Watch for cups 1 to 3 landing in "hot" and 4 to 8 in "warm" on the same lap. If that happens, the fix is to name passes by lap and keep the clock as detail.
