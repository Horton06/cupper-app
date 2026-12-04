# Tasting core: spec

Version 5, 4 December 2026. Covers one thing: the moment of tasting. Setup and compare are described only as far as tasting needs them. The prototype is `prototype/index.html`, a single file with no build step. The older Expo app in this repo is untouched and unused by it.

**What changed from version 4: look and feel only.** The screen is now built around the cup, not the menu. This cup's notes are the largest type on the screen, under the cup's name, and take all the room the picker does not need. The category tiles are quiet: neutral grey, each marked by its category colour as a bar on one edge, so colour is spent on meaning. The type, colour and spacing follow Apple's dark system palette and text sizes, so they carry straight over to SwiftUI (see "Look and feel" at the end of section 1). Every target is 44 points or more. Four bugs are fixed: starting a scroll on a Structure scale no longer sets a value; a new table survives a reload; "Faults on the map" is gone from the QC card; Remove no longer sits against Faint. The flavor path, the vocabulary, the notes file and the data shape are unchanged.

The audit of version 4 named in the brief did not arrive in this session, so this round works from the problems as you summarised them.

**What changed from version 3.** The map is gone from the app. Each category opens as its own fixed screen: the category name, then its families as labelled groups of notes, every name at full size, nothing that pans or zooms. Exploring moved onto the note: after a log, the grid shows the notes near it, which can be logged or swapped in, and the notes already used at this table. Every note has a one-line description, shown under its name. Descriptions and related notes live in one plain file, `prototype/notes.txt`, for you to correct. No other features were added; Structure, the clock, passes and setup are unchanged.

## 1. How tasting works

One screen with two faces, Flavor and Structure, and the same frame around both.

| Zone | What it does |
|---|---|
| Header | Cup number, what it is (unless blind), days off roast, the clock. A tap on the name opens the cup's record. |
| The cup | Flavor only, on the grid. This cup's notes in 21 point type, each with a dot in its category colour sized by strength, then the latest comment. It takes whatever height the picker leaves, and scrolls if the notes outgrow it. |
| The picker | Flavor: the category grid with two quick rows, or one category's screen in place of both. Structure: the scales. |
| Focus bar (Flavor only) | Names what is chosen, with its one-line description under it. Three circles, faint, medium, strong: the only place a flavor note is logged. Beside them, remove for a note already logged, or swap (see below). |
| Cup rail | One numbered button per cup, and Table. |
| Bottom bar | Flavor or Structure, and a wide "Add a comment" field. |

### Flavor: the grid, then one category

**The grid.** Nine category tiles, Sweet in the middle: neutral grey with the category's colour as a bar down the leading edge. A small number in the category colour counts this cup's notes in that category. Under the tiles: Faults and Find. Under those, two rows that scroll sideways:

- **This table.** Notes logged on the other cups and not yet on this one, the most-used first, up to ten. A note the table keeps finding is two taps away on the next cup.
- **Near ...** The notes related to the last note logged, up to six, from `notes.txt`.

**A category opens its own screen**, in place of the cup and the grid. A back button and the category name as a title, then any notes that sit directly under the category, then each family: its name as a heading, its notes as chips. The order is the order in `notes.txt`. Nothing pans or zooms. A category longer than the screen scrolls up and down like a list, and its bottom edge fades while there is more below. At iPhone size that is only Fruity.

**Opening a category chooses the category itself**, so logging "Fruity" is the tile and a strength. A family heading is chosen and logged the same way as a chip.

**Choose, then log.** These are two different actions and they never merge.

- A tap on a chip, a heading, or a note in either quick row chooses it. It never logs.
- The focus bar names the choice and says what it means ("Blackcurrant: dark, tart, slightly leafy, like cassis"). Faint, medium or strong logs it. Tapping the chosen note again only nudges the three circles.
- After a new note is logged on a category screen, the screen returns to the grid after a short pause, with that note still in the focus bar so its strength can be changed or the note removed. A tap on the category screen during the pause keeps you there.

**Taps for a note the taster already knows.**

| Note | Version 1 grid | Version 3 map | Now |
|---|---|---|---|
| A flavor (Raspberry) | 3 | 3 | tile, chip, strength: 3 |
| A family (Berry) | 2 | 3 | tile, heading, strength: 3 |
| A category (Fruity) | 1 | 2 | tile, strength: 2 |
| A note already used on another cup | 3 | 3 | This table, strength: 2 |
| A note near the one just logged | 3 | 3 | Near, strength: 2 |

**Find** takes two or three letters ("rasp", "bak") and opens the match's category with the match chosen. It does not log.

### Exploring: near, swap, refine

This is the second job: the beginner, or the team turning cupping notes into bag copy, growing the words they reach for.

- **Near.** After a log, the Near row shows the notes related to it. Choosing one puts its description in the focus bar beside the one you logged, so "Berry: bright, juicy, sweet-tart berries" can be weighed against "Blackcurrant: dark, tart, slightly leafy". Tap a strength to add it as a second note.
- **Swap.** When the note chosen from the Near row is not already logged in this pass, a swap button sits beside the circles. It replaces the note you logged with this one, keeping its minute and strength: it was Blackcurrant all along. The Near row then follows the new note, so you can keep narrowing, Fruity to Berry to Blackcurrant. If the new note is already on the cup in that pass, swap removes the old one instead of making a duplicate.
- **Refine from the record.** In the cup record (tap the cup's name), and on the cup's notes above the grid, a tap on a note brings it up on the grid with its Near row, to change its strength, remove it, or swap in a closer word. This is the step for bag copy after the table. A note from an earlier pass can be swapped too, and keeps its minute.

**On a category screen, a note already on this cup** is tinted in its category colour, and its dot grows with its strength. Notes from an earlier pass show a hollow ring and stay grey; choose one and log it again if it is still there. The chosen note has a white ring around it, wherever it is.

### Descriptions and related notes: `prototype/notes.txt`

One entry per note, in screen order. Each entry is two lines: the name and a one-line description, then `near:` and the related notes by their exact names, most related first.

```
Blackcurrant: Dark, tart, slightly leafy, like cassis.
near: Blackberry, Blueberry, Cranberry, Cherry, Rose, Fig
```

- **Written as a draft.** Descriptions are mine, in SCA vocabulary where it has a word and plain barista language where it does not. Not checked against the SCA lexicon's own definitions.
- **Related notes were seeded** from each note's family and its neighbours on the version 3 map, then edited by hand. Neighbours the map forced together only by packing (Raisin and Marshmallow, Orange and Blackberry, Mint and Over-fermented) were dropped. A family or category lists its own notes first, so a coarse note can be swapped for a precise one. A fault lists the flavors it is mistaken for.
- **Order is yours to set.** Moving an entry moves it on screen. I moved Citrus fruit above Other fruit in Fruity so Lemon and Orange are above the fold; Dried fruit is now last.
- **After editing**, run `node tools/embed.js` in the `prototype` folder. Node is the program that runs the small JavaScript tools in this repo; the command checks every name, bakes the file into the page, and stops with a list of lines to fix if a name does not match. Or ask Claude to run it.

**Colour.** One hue per category, with families and flavors shifted only slightly inside it. Fruity red, Floral pink, Sour / Fermented lemon yellow, Sweet gold, Nutty / Cocoa brown, Green / Vegetative green, Other blue. Roasted and Spices are both red on the wheel and were moved: Roasted is ash grey, Spices is violet. Where that colour appears is set out under "Look and feel".

**Touch.** Every tile, chip and button dips under the thumb. Every target is at least 44 by 44 points. Category screens scroll vertically only, with the system's own scrolling. The drag, glide, lens and rubber-banding of version 3 went with the map.

### The vocabulary

| Kind | Looks like | Count | Source |
|---|---|---|---|
| Flavor | Coloured chip | 121 | The SCA wheel's 73 flavors and 12 families that have no flavors under them, plus 36 house notes |
| Fault | Amber outline on dark | 10 | See below |
| Category or family name | Title or heading, choosable | 26 | The wheel's 9 categories and 16 families with flavors under them, plus "Faults" |

157 in all, each with a description and related notes. Mouthfeel words sit with Body on the Structure page. `prototype/flavor-map.json` still holds what rolls up to what; its map positions are no longer used by the app.

**House notes** are the words your earlier version had that the wheel lacks: Lavender, Honeysuckle, Orange blossom, Hibiscus, Bergamot, Green tea, Cranberry, Blackcurrant, Apricot, Plum, Mango, Papaya, Melon, Passionfruit, Fig, Date, Lactic, Toffee, Butterscotch, Candy-like, Marshmallow, Milk chocolate, Cocoa nibs, Walnut, Pecan, Cashew, Praline, Licorice, Cardamom, Allspice, Ginger, Bread, Toast, Biscuit, Grassy and Mint. Each is flagged as a house note in the data and rolls up to a wheel family or category, so anything recorded still maps back to SCA vocabulary.

Two wheel names were changed to avoid a clash: the wheel's inner "Floral" family is "Flowers", and its inner "Green/Vegetative" family is "Greens".

### Faults and QC: where they live, and why

- **Faults have their own screen**, from the Faults button under the grid, in three groups. Roast faults: Baked, Underdeveloped, Quakery, Roasty, Scorched, Tipped. Age faults: Faded, Baggy. Green faults: Potato, Over-fermented. They are amber outlines so they are never mistaken for a flavor, and they are stored as faults, never mixed into flavor notes.
- **A fault's Near row lists the flavors it is confused with** (Baked: Underdeveloped, Grain, Bread), and some flavors list the fault they shade into. In version 3 the map did this by placing each fault beside its look-alikes.
- **The wheel's own taints stay flavors.** Phenolic, Medicinal, Rubber, Musty, Moldy and the rest of Other are already on the wheel and stay where the wheel puts them.
- **The QC call is not with the flavors.** Pass, Hold or Fail is a decision about the cup, not something tasted. It sits at the foot of the Structure page with the cup's faults listed beside it. Untouched means not called.

Not included, on purpose: roast colour, moisture, weight loss, and matching against a reference profile. Those are measurements and comparisons that attach to the roast, and are in "not now".

### Structure: intensity and quality are separate

Acidity, Sweetness, Body and Finish each have two controls, and Overall has one.

- **Intensity** is a bar, 0 to 15, with the CVA's low, medium and high bands. Tap or slide sideways.
- **Quality** is nine steps, 1 to 9, with the CVA's wording shown as you set it ("moderately high"). The middle step is marked.
- **Each can be set without the other, and each can be cleared.** Untouched reads "not rated" and is stored as nothing. No default is ever recorded.
- **Mouthfeel words sit in the Body card**, under its two controls: Smooth, Syrupy, Silky, Velvety, Creamy, Juicy, Oily, Watery, Mouth-drying, Metallic, Rough, Gritty, Chalky, Sandy. Tap to add, tap again to remove. A word from an earlier pass shows dashed. They are stored as their own kind of note.
- Other cups appear as small numbered tags on each control, so a cup is placed against the table. This cup's value from an earlier pass shows as a dashed ghost, which is the record of how it changed as it cooled.

### Time

- Every mark stores the clock time and **minutes since the pour**, to a tenth. That is the record.
- One tap on "Start pour" starts the clock. Notes made before the pour are kept and get a negative minute once the pour is set.
- Pass names (Dry, Crust from 0, Hot from 8, Warm from 16, Cool from 26) are worked out from the minutes when displaying. They are never stored on a mark. Changing the boundaries later changes how old data is grouped, and loses nothing.
- If the pour time was wrong, shift it by a minute at a time. Every mark's minutes follow.
- There is no pass picker and no pinning.

### Comments

- One wide field in the bottom bar. It opens as a large card at the top of the screen, above the keyboard, in 20 point type.
- Type or use the keyboard's microphone.
- If the note in the focus bar is one of this cup's notes, the card offers "The whole cup" or that note. That is the nuance: "more like dulce de leche now" can hang on Caramelized.
- The latest comment shows under the cup's notes, in quotes, with a count of any others. All of them show in the cup's record, where a tap edits or deletes.

- **A scroll never sets a value.** A touch that starts on a scale and moves up or down scrolls the page and sets nothing. A tap that does not move sets the value where it lands, when the finger lifts. A touch that moves sideways first drags the value. The direction is decided after 8 points of movement and then held for that touch.
- The value shows on the right of each control's label in words ("12, high", "6, slightly high"), with Clear beside it.

### Provisional until submitted

Any mark can be changed or removed until the taster submits. After submitting, the tasting is locked until it is reopened.

### Look and feel

The aim is a quiet frame with the cup at the centre. Structure is neutral grey on black. Colour appears only where it means something, and the largest type is the cup's own notes.

**Colour, and what each one means.**

| Colour | Means | Where |
|---|---|---|
| Category hue | Which category a note belongs to | The dot beside each note; a bar on each tile; the tint of a note already on this cup; family headings |
| Amber #F5A524 | A fault | The Faults button and fault chips, as an outline and amber text |
| White | What you are acting on | The current cup's number, the ring around the chosen note |
| Green, amber, red | The QC call | Pass, Hold, Fail, and nowhere else |

Every other surface is a step of grey. The tokens are Apple's dark system colours, so SwiftUI can use the system colours directly:

| Token | Value | SwiftUI |
|---|---|---|
| Background | #000000 | `Color(.systemBackground)` |
| Grouped surface (tiles, chips, cards) | #1C1C1E | `.secondarySystemBackground` |
| Raised surface (rows in a card, fields) | #2C2C2E | `.tertiarySystemBackground` |
| Selected pill | #3A3A3C | `.systemGray4`, dark |
| Text | #FFFFFF | `.primary` |
| Secondary text | 64% white | `.secondary` |
| Tertiary text | 34% white | `Color(.tertiaryLabel)` |
| Separator | #545458 at 60% | `Color(.separator)` |

**Type.** One family, the system font (SF Pro on iPhone; the screenshots use Inter as a stand-in). Sizes are Apple's text styles where one fits. The two that sit between styles (24 and 21) would be set in SwiftUI as custom sizes scaled with the nearest style, so Dynamic Type still drives them.

| Size | Weight | Nearest text style | Used for |
|---|---|---|---|
| 24 | Bold | between Title 2 and Title 1 | Category title |
| 22 | Bold | Title 2 | Chosen note in the focus bar; cup number |
| 21 | Semibold | between Title 3 and Title 2 | This cup's notes |
| 20 | Semibold | Title 3 | Cup name; Structure card titles; comment field |
| 17 | Medium | Body | Note chips; record rows; comments |
| 16 | Semibold | Callout | Tiles; quick-row notes; strength buttons |
| 15 | Regular | Subheadline | Descriptions; days off roast; value words |
| 13 | Semibold | Footnote | Row labels ("This table"); pass headings in the record |

Note and category names are never smaller than 16 points, so they read at arm's length.

**Spacing and shape.** Side margins 16 points. Gaps between targets 6 to 8 points. Tiles and cards have 14 to 16 point corners; chips, quick-row notes and the tab control are capsules; cup numbers are circles. Tiles are 50 points tall, 44 on short phones and 54 on tall ones.

**Targets.** Nothing that can be tapped is smaller than 44 by 44 points. The three strength buttons are 48 tall and a third of the width each. Remove and Swap sit on the same line as the chosen note's name, at the opposite end from Faint, so they are never next to a strength.

**The cup's record.** A sheet that rises from the bottom: the cup number and name, its QC call as a coloured label, then one group per pass ("Crust, 0 to 8 min"). In each group, notes come first, each with its dot, name, strength and minute, and a chevron because a tap brings it up to refine. Then one row per scale with intensity and quality on the same line ("Acidity, intensity 12, quality 6"). Then that pass's comments, each a card.

**Short phones.** On a phone 700 points tall or less (an SE, or any iPhone with Safari's bars showing), the tiles drop to 44 points, descriptions to one line, and an empty quick row is hidden, so the cup keeps at least one full line of notes.

### Room left for what comes next

Not built. The layout is meant to take these without moving anything that exists.

- **Session types as presets of one screen.** Casual, QC (this one) and calibrated. A calibrated session would add the CVA's fragrance, aroma and flavor intensity as three more Structure cards in the same form as Acidity; casual might hide the scales and the QC card. The cup, the picker and the focus bar do not change between them.
- **The team database.** Marks already carry everything a shared store needs except the taster, which is a field on the mark when accounts arrive (section 5). History and trends belong in a separate compare screen, not on the tasting screen.
- **Passes and the end of a session.** Still open. The record already groups by pass and the cup screen already dims earlier-pass notes, so whichever rule you choose for carrying a note forward is a display change.

## 2. What is captured, against the CVA

The CVA details are from secondary sources (section 7). Treat exact wording as unconfirmed.

| CVA has | This design | Why |
|---|---|---|
| Intensity 0 to 15 for seven sections | Kept for acidity, sweetness, mouthfeel (Body) and aftertaste (Finish) | The four a working table argues about. |
| Fragrance, aroma and flavor intensity | Cut as scales | The notes carry it. A note before the pour is fragrance, during the crust is aroma, after is flavor, and each has a strength. The clock sorts them. Adding them back is one line each. |
| Quality 1 to 9 for eight sections | Kept for the four scales and Overall, each separate from intensity | As on the CVA and in Cropster. |
| Flavor descriptors, up to 5, two levels | The full vocabulary, any number, each with strength, in order | Rolls up to the CVA categories, since they are the wheel's top two levels. |
| Mouthfeel words, up to 2 | Chips in the Body card, any number | "Silky" and "syrupy" are product-copy words. |
| Main tastes, up to 2 | Cut | Sour and sweet are scales. Bitter and salty are notes under Other. |
| Non-uniform and defective cup counts | Replaced by fault notes and the QC call | The counts assume five cups per coffee. Your tables have one or two. |
| A score out of 100 | Not calculated | Needs all eight quality ratings and five cups. See the trap below. |
| One rating per section per session | A rating per pass | Keeps how the cup changed. |
| Positive or negative per descriptor (Cropster) | Cut | Faults now carry the negative case. |

**A trap to avoid later.** If a CVA score is ever added, an unfinished sheet must show no score. In the formula, eight ratings left at the midpoint give 79, which looks like a result. "Not rated" being stored as nothing is what protects against this. CVA scores are also not interchangeable with 2004-form scores and must never share a field.

## 3. Setup, at the depth it needs

- A table is a number of cups. New table asks only "how many".
- Each cup may have a name, one or more roast numbers (several for a blend), and a roast date. All optional.
- **Days off roast** is roast date against today. In the real app the roast number should bring its date with it from wherever roasts are logged. The prototype takes the date by hand.
- **Blind** hides names until someone reveals them.
- Whoever sets the table shares it with a code or link, and the pour time travels with it. Not built.

## 4. Compare, at the depth it needs

- Each taster's log is their own list of marks. Nobody edits anyone else's. Combining a table is a plain merge with nothing to reconcile, and does not need to be live.
- Per cup: notes by pass with how many people said each, faults and QC calls side by side, each scale as a spread of values.
- The output for labels and copy is the merged note list per cup, in order, with strengths and comments. "Copy summary" in the prototype is the single-taster version of this.

Not designed further. The prototype's Table view shows each cup's notes, scales and QC call for one taster.

## 5. Data shape

```
Table   id, createdAt, pouredAt, blind, revealedAt, submittedAt, mapVersion
Cup     id, tableId, position, label?, roasts: [roastNumber], roastedOn?
Roast   roastNumber, roastery, roastedOn, coffee?      <- curves, colour, moisture attach here later
Mark    id, cupId, tasterId, at, min                   <- min: minutes since the pour, the record
        kind: flavor | mouthfeel | fault   node, name, path: [..], strength: 1..3
        kind: intensity                    attr, value: 0..15
        kind: quality                      attr (acidity, sweetness, body, finish, overall), value: 1..9
        kind: qc                           value: pass | hold | fail
        kind: comment                      text, about?: node
```

- **Marks are the only thing a taster creates.** The current value of a scale is its latest mark. History is the list.
- **No pass on the mark.** Only `at` and `min`.
- **Intensity and quality are separate marks**, so one can exist without the other and "not rated" is the absence of a mark.
- **A note points at a vocabulary node and also carries its name and path**, so old data stays readable if the vocabulary ever gains notes, and insights can roll up or down the vocabulary.
- **Faults are their own kind**, so QC queries never have to pick them out of flavor notes.
- **Days off roast is never stored.** It is derived.
- **The taster is on the mark, not the device.** Accounts can arrive later without migrating anything. The prototype has one taster and omits the field.

"Copy data" in the Table view gives the JSON, including the pass boundaries in force.

## 6. Platform

**Decided: native iPhone, in SwiftUI, through TestFlight.** This round stayed on the web on purpose, to settle the look in a form that carries over: layout, type sizes, colours, spacing. Feel cannot be judged here:

- **Ticks.** A web page on iPhone cannot make the phone tick at all. With the map gone the tick matters less: it would confirm a log, not guide a drag.
- **Scroll feel.** The category screens use the browser's own scrolling, which is close to native already. The rows and sheets will feel more settled native.
- **Storage.** A native app's data sits in its own container and is not subject to the browser's clean-up.

What carries over unchanged: `notes.txt`, the hierarchy in `flavor-map.json`, the colour rule and tokens, the type scale, the data shape, the pass boundaries, the wording. What gets rewritten: the screens.

**What a native build needs from you.** This session runs in the cloud with no Mac attached, and an iPhone app can only be compiled on a Mac.

1. A Mac with a current Xcode installed (free from the Mac App Store).
2. An Apple ID signed in to Xcode. A free one installs the app on your own phone and the install expires after about a week. The paid Apple Developer Program is what TestFlight needs, to put it on the team's phones. Both points are from memory and worth checking on Apple's site before paying.
3. The Mac connected to a Claude Code session, so the code can be built and run there: the Claude desktop app on the Mac with this repository's folder shared under Settings, Claude Code, Remote Control, or Claude Code started on the Mac in the repository folder.
4. Your iPhone on a cable the first time, with Developer Mode switched on when Xcode asks.

Terms you will meet, one sentence each:

- **SwiftUI**: Apple's current way to build iPhone screens in code.
- **SwiftData**: Apple's built-in on-phone database; the data shape above maps onto it directly.
- **CloudKit**: Apple's sync service tied to iCloud accounts; the cheapest route to combining everyone's logs later without building logins.
- **TestFlight**: Apple's way to put a build on the team's phones without the App Store.

## 7. What the research found, and how far to trust it

Checked against primary sources (Apple's Safari release notes, WebKit source and commits):

- Safari 27.2 on iOS 27.2 is current. Any site added to the Home Screen opens as a web app since iOS 26.
- `navigator.vibrate` is unsupported on iPhone. The hidden-switch haptic trick stopped working in iOS 26.5.
- Screen wake lock works in Home Screen web apps since iOS 18.4.

From secondary sources or search excerpts only, because the SCA and Cropster sites were blocked from this session:

- The CVA form details in section 2: the 0 to 15 scale, the quality wording, the descriptor limits, the mouthfeel list, the score formula.
- Cropster offers the CVA combined form and tags descriptors low, medium or high.
- SCA 102-2024 asks for at least three rounds as the coffee cools and gives no fixed start time, so the pass boundaries here are a starting guess.

Not verified:

- The wheel transcription came from a third-party package and was not checked against the SCA's own file.

**Check before this is ever sold or made public.** The flavor wheel is published under a licence that forbids commercial use and derivatives (CC BY-NC-ND 4.0, per a third-party copy). This version rearranges the wheel and adds to it, which is closer to a derivative than version 1 was. Internal use at two roasteries is one thing. A public app probably needs the SCA's permission.

## 8. Assumptions and choices I made

**Why fixed screens and not a small map per category.** A plane forces about six neighbours on every note, whatever is actually related, so position is a weak sign of similarity, which is what your review found. A fast logger then has to scan a cluster instead of reading a short list. The small map would be the better pick only if native haptics and position memory turn out to drive discovery, which can only be judged on a phone.

**Where this differs from the review.**

- **Opening a category chooses the category.** The review used a long press to log a category, which nobody would find. Here the tile then a strength logs it, two taps.
- **The Near row lives on the grid only.** A category screen already shows each note's family around it, so it stays calm. Near appears where you land after a log.
- **Refining from the record reuses the grid.** No separate refine screen: the note comes up in the focus bar with its Near row, and swap changes it in place, keeping its minute.

**Other choices.**

- **After a new note is logged, the screen returns to the grid.** Kept from version 3: every known note starts from the same place, and the Near row is waiting there.
- **Only the strength circles log.** A tap chooses; a second tap only nudges. Find chooses too.
- **Swap shows only for a note chosen from the Near row.** Anywhere else, a strength adds a note. Swap is for "this word, not that one", and Near is where that question comes up.
- **This table** leaves out notes already on this cup in this pass, counts each cup once, and shows the notes found on the most cups first.
- **Hues for the two moved categories:** Roasted ash grey, Spices violet.
- The house-note list is the earlier attempt's vocabulary minus what the wheel already has. I placed each by judgement.
- The fault list is my reading of what a production roastery flags.
- QC call is Pass, Hold, Fail.
- Pass boundaries are 8, 16 and 26 minutes.
- Body is CVA's mouthfeel intensity. Finish is CVA's aftertaste intensity.

## 9. What the prototype does and does not prove

Checked by script in a desktop browser with touch input, at four phone sizes (393 by 852, 393 by 759 with Safari's bars, 375 by 667 and 430 by 932 points):

- A known flavor is logged in three taps and the screen returns to the grid. A family takes three, a category two, a note from either quick row two.
- A tap on a chip, a second tap, a pick from either row, and Find all leave the cup's notes untouched.
- Swapping Berry for Blackcurrant keeps the mark's minute and strength. Opening a note from the cup record brings it up on the grid with its Near row.
- Every description fits on two lines at iPhone width.
- Category screens that fit without scrolling: at 393 wide, all but Fruity. At 393 by 852 only Dried fruit sits below the fold. At 375 by 667, Floral, Green / Vegetative and Spices fit, the others scroll a little, and Fruity is about two screens tall.
- Structure, the clock, passes and setup behave as before, and everything survives a reload, including a new table.
- Nothing tappable on the grid, a category screen or Structure is under 44 points.
- A vertical swipe that starts on a scale scrolls the page and sets nothing; a tap sets the value; a sideways drag sets it.

Not proved:

- **Feel.** No ticks. See section 6.
- **The look on a real screen.** Screenshots use Inter for SF Pro, and a phone's display renders the greys and hues differently from a laptop.
- **A real iPhone.** It has not been run on one.
- **The table test.** Whether known notes are as fast as the grid in real hands, and whether people pick up more precise words from the Near row and swap.
- **The notes file.** The descriptions and related notes are a draft for you to correct.
- Several people. It is one taster on one phone.
- Whether clock-derived passes hold when a lap straddles a boundary. Because only minutes are stored, the fix (grouping by lap) is a display change.
