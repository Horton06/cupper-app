# Tasting core: spec

Version 6.1, 4 December 2026. Covers the QC session from start to finish: setting the table, tasting through the passes, finishing, and a summary per cup. Casual and calibrated sessions, compare and the team database are described only as far as this flow has to leave room for them. The prototype is `prototype/index.html`, a single file with no build step. The older Expo app in this repo is untouched and unused by it.

**What changed from version 5: structure and flow.** The main screen is now the cup: which cup it is, what it is, its notes this pass, and which scales are set and which are still open. Adding a note and setting the scales are views you step into from the cup and come straight back from. A strip of numbered cups runs across the top of every screen, the current one white, each with a ring that fills as that cup is covered this pass; cups also flip sideways like pages. The session has a start (a setup screen) and an end (Finish, then a summary per cup with the QC call, Overall, a draft line for the bag, and the notes and scales by pass). Mouthfeel words show on the Body row. Nothing on screen is ever covered by a message.

**Since version 6.** Your answers to the audit's questions are in: fragrance, aroma and flavor intensity stay out of QC and return in the calibrated session; compare waits for the team database, with no manual sharing in the meantime; and the prototype goes at a plain public web address for the cupping test (section 6). A note from an earlier pass can now be marked gone as explicitly as it can be kept. Setup has one tap to clear the sample coffees.

**The version 4 audit** arrived during this round. Most of it was already addressed by version 5 and this version: the cup-first layout, the type scale, 44 point targets, the scroll fix, the reload bug, an end to the session, a bag-copy output. Three of its points changed this build:

- **Passes carry forward.** A note from an earlier pass shows under "Still there?" with Keep and Gone. One tap either way. The record can now tell "still there", "gone" and "not checked" apart.
- **The clock stops at Submit**, so a submitted table no longer reads Cool forever.
- **New table keeps the old one** on the phone, the last 30, instead of replacing it. It is a safeguard against losing a session, not a way to share; there is no screen for it.

What else the audit raised, and this round leaves for later, is under "Room left" at the end of section 1.

Earlier versions, in one line each: version 5 settled the look (a quiet frame, colour spent on meaning, Apple's type and colours, 44 point targets); version 4 replaced the map with a fixed screen per category, the Near and This table rows, and a description for every note.

## 1. How a QC session works

### The flow

| Step | Screen | What happens |
|---|---|---|
| Set the table | Setup | How many cups, blind or not, and for each cup a name, roast numbers and a roast date, all optional. Start tasting. |
| Pour | The cup | The clock at top right reads "0:00, Not poured" in white. A tap opens the session sheet; Start pour starts it. |
| Taste | The cup, and the views you step into | Notes, faults, scales and comments, cup by cup and pass by pass, in any order. |
| Finish | Summary | Finish tasting, in the session sheet, opens the summary with Keep tasting and Submit table. |
| Call and submit | Summary | Pass, Hold or Fail and Overall for each cup, then Submit. The clock stops and the table locks until it is reopened. |
| Next table | Setup | New table keeps the old one on the phone and opens setup with the same number of cups, blank. |

The screen you are on survives a reload, so a phone that sleeps mid-session comes back where it was.

### Which cup you are on

- **The strip.** A row of numbered circles across the top of every screen but setup. The current cup is white. A tap goes to that cup. With more cups than fit, the strip scrolls sideways and keeps the current one in view.
- **The ring.** Each circle has a ring that fills as that cup is covered this pass: one share for having a note, and one for each scale with both intensity and quality set. Before the Hot pass, when no scales are asked for, a note fills it. A glance at the strip shows which cups still need attention. In the summary the ring shows the call instead, full, in green, amber or red.
- **Pages.** On the cup screen and in the summary, each cup is a page. Swipe sideways for the next or previous cup; the strip follows the swipe as it happens. A swipe never sets anything, including one that starts on Overall in the summary.
- **The cup heads its own page:** its number in a white circle, then its name and, smaller, roast number and days off roast. In a step-in view the cup's number and name stay at the top, and a tap on another cup in the strip moves the view to that cup.

### The cup screen

From the top:

- **Identity.** Number, name, roast and days off roast. A tap opens the summary at this cup.
- **Notes.** This pass's notes in 21 point type, each with a dot in its category colour sized by strength, faults in amber after them. The header names the pass. Under them, "Still there?" and a row for each note from an earlier pass not yet checked in this one, dimmed, with Gone and Keep at the right. Keep confirms the note in this pass at its last strength; Gone records that it was checked and isn't there. Either is one tap, and the row leaves the list. Gone notes show struck through under "Gone this pass"; a tap undoes. A note marked gone doesn't come back in later passes unless it is logged again. A tap on one of this pass's notes opens it in the note view, to change its strength, remove it or swap it for a closer word. Then the latest comment, in quotes; a tap edits it.
- **Structure.** A row for each scale the session asks for: Acidity, Sweetness, Body, Finish. Each row shows this pass's intensity and quality, or "Open", and a white tick once both are set. Body's row carries its mouthfeel words. The header counts "2 of 4 set this pass". Before the Hot pass the rows are faint and the header says "From the hot pass". A tap on a row opens the structure view at that scale.
- **The call.** One row: "Not called yet", or the call and Overall once made. A tap opens the summary.
- **The bar,** at the bottom where the thumb rests: Add a note, wide, and Comment.

### Adding a note: a view you step into

Add a note opens the note view for the cup you are on, with nothing chosen. A log takes you straight back to the cup, where the new note lands with a brief highlight.

- **At the top,** the cup's number and name, and a close button.
- **On this cup:** this pass's notes, small, so nothing is logged twice by accident. It fills the space above the grid, which sits low, where the thumb is.
- **The grid:** nine category tiles, Sweet in the middle, each neutral grey with a bar of its category colour; then Faults and Find; then two rows that scroll sideways. **This table** has notes logged on other cups and not yet on this one, the most-used first. **Near** has the notes related to the last one logged.
- **The focus bar:** the chosen note, its one-line description, and Faint, Medium, Strong. Only these log.

**A category opens in place of the grid:** back, the category's name as a choosable title, close, then any notes directly under the category and each family as a heading with its notes as chips. Opening a category chooses the category itself, so logging "Fruity" is the tile and a strength.

**When a category is taller than the screen, its families are listed in a row at the top** (Fruity: Berry, Citrus fruit, Other fruit, Dried fruit). A tap scrolls to that family; as you scroll, the family at the top of the screen is underlined. The row is left out when everything fits.

**Choose, then log.** A tap on a chip, a heading or a quick-row note chooses it and never logs. A second tap on the chosen note only nudges the strength buttons. Faint, Medium or Strong logs.

**Taps for a note the taster already knows.**

| Note | Version 5 | Now |
|---|---|---|
| A flavor (Raspberry) | 3 | Add, tile, chip, strength: 4 |
| A family (Berry) | 3 | Add, tile, heading, strength: 4 |
| A category (Fruity) | 2 | Add, tile, strength: 3 |
| A note used on another cup | 2 | Add, This table, strength: 3 |
| A note near the last one | 2 | Add, Near, strength: 3 |
| A fault (Baked) | 3 | Add, Faults, chip, strength: 4 |
| A note from the last pass, still there | 2 | Keep, on the cup: 1 |
| A note from the last pass, gone | not possible | Gone, on the cup: 1 |

Every path costs one tap more than version 5: the Add. That is the price of the cup being the main screen, and it is within the "one at most" you set. What it buys: version 5 left you on the grid after a log, so checking the cup meant reading past the menu; now every log ends on the cup, showing where it landed.

**Find** takes two or three letters ("rasp", "bak") and opens the match's category with the match chosen. It does not log.

### Exploring: near, swap, refine

- **Near.** The Near row follows the last note logged, or the note you opened from the cup. Choose one and a strength adds it as a second note.
- **Swap.** When the note chosen from the Near row is not already on the cup this pass, Swap appears beside the note's name. It replaces the note you logged with this one, keeping its minute and strength: it was Blackcurrant all along. If the new note is already on the cup in that pass, swap removes the old one instead of making a duplicate.
- **Refine.** A tap on a note on the cup page, or on a row of "Notes by pass" in the summary, opens it in the note view with its Near row, to change its strength, remove it or swap it. You return to where you came from. This is the step for bag copy after the table.

On a category screen, a note already on this cup is tinted in its category colour and its dot grows with its strength; a note from an earlier pass shows a hollow ring. The chosen note has a white ring around it.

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

157 in all, each with a description and related notes. Mouthfeel words sit with Body, in the structure view and on the Body row. `prototype/flavor-map.json` still holds what rolls up to what; its map positions are no longer used by the app.

**House notes** are the words your earlier version had that the wheel lacks: Lavender, Honeysuckle, Orange blossom, Hibiscus, Bergamot, Green tea, Cranberry, Blackcurrant, Apricot, Plum, Mango, Papaya, Melon, Passionfruit, Fig, Date, Lactic, Toffee, Butterscotch, Candy-like, Marshmallow, Milk chocolate, Cocoa nibs, Walnut, Pecan, Cashew, Praline, Licorice, Cardamom, Allspice, Ginger, Bread, Toast, Biscuit, Grassy and Mint. Each is flagged as a house note in the data and rolls up to a wheel family or category, so anything recorded still maps back to SCA vocabulary.

Two wheel names were changed to avoid a clash: the wheel's inner "Floral" family is "Flowers", and its inner "Green/Vegetative" family is "Greens".


### Faults and QC: where they live, and why

- **Faults have their own screen**, from the Faults button under the grid, in three groups. Roast faults: Baked, Underdeveloped, Quakery, Roasty, Scorched, Tipped. Age faults: Faded, Baggy. Green faults: Potato, Over-fermented. They are amber outlines so they are never mistaken for a flavor, and they are stored as faults, never mixed into flavor notes.
- **A fault's Near row lists the flavors it is confused with** (Baked: Underdeveloped, Grain, Bread), and some flavors list the fault they shade into. In version 3 the map did this by placing each fault beside its look-alikes.
- **The wheel's own taints stay flavors.** Phenolic, Medicinal, Rubber, Musty, Moldy and the rest of Other are already on the wheel and stay where the wheel puts them.
- **The QC call is not with the flavors.** Pass, Hold or Fail is a decision about the cup, not something tasted. It is made in the summary, beside the faults it rests on. Untouched means not called.

Not included, on purpose: roast colour, moisture, weight loss, and matching against a reference profile. Those are measurements and comparisons that attach to the roast, and are in "not now".

### Structure: a view you step into

A tap on a scale's row opens the structure view at that scale's card. At the top, the cup's number and name and the pass. Then a card per scale: Acidity, Sweetness, Body, Finish. Then Done, which returns to the cup.

- **Intensity** is a bar, 0 to 15, with the CVA's low, medium and high bands. **Quality** is nine steps, 1 to 9, with the CVA's wording shown as you set it ("moderately high"). Each can be set without the other and each has Clear. Untouched reads "Not rated" and is stored as nothing.
- **Mouthfeel words sit in the Body card:** Smooth, Syrupy, Silky, Velvety, Creamy, Juicy, Oily, Watery, Mouth-drying, Metallic, Rough, Gritty, Chalky, Sandy. Tap to add, tap again to remove. They are stored as their own kind of note and show on the Body row, never among the flavor notes.
- **Other cups** appear as small numbered tags on each control, so a cup is placed against the table. This cup's value from the last pass shows as a ghost.
- **A scroll never sets a value.** A touch that starts on a scale and moves up or down scrolls and sets nothing. A tap that does not move sets the value where it lands, when the finger lifts. A touch that moves sideways first drags the value. The direction is decided after 8 points of movement.
- **Overall and the call are not here.** They are judgements about the whole cup, made once, in the summary.

### Passes, and how a pass change shows

- Every mark stores the clock time and **minutes since the pour**, to a tenth. That is the record. Pass names (Dry, Crust from 0, Hot from 8, Warm from 16, Cool from 26) are worked out from the minutes when displaying and never stored. Changing the boundaries later regroups old data and loses nothing.
- **When the clock crosses a boundary,** the pass name on the clock flashes and the cup pages redraw: this pass's notes are empty, the last pass's notes move under "Still there?" with Keep and Gone, the scale rows reopen and the rings drop back. Nothing slides over the screen to announce it.
- **The session sheet,** a tap on the clock, shows the five passes as a timeline with the current one marked, and holds the clock's controls: Start pour, a minute earlier or later (every mark's minutes follow), and Clear pour time. Also Finish tasting, Reveal the coffees for a blind table, Edit cups, Copy data and New table.
- **Starting the pour is two taps,** the clock then Start pour, so a brush of the thumb can't start it. Notes made before the pour are kept and get a negative minute.
- **The clock stops when the table is submitted,** and picks up real time again if it is reopened.

### Comments

- Comment, on the cup screen's bar, opens a large card above the keyboard. Type or use the keyboard's microphone.
- The card offers "The whole cup" and this cup's notes this pass, so "more like dulce de leche now" can hang on Caramelized.
- The latest comment shows on the cup page. All of them show in the summary, where a tap edits or deletes.

### Finishing, and the summary

**Finish tasting**, in the session sheet, opens the summary: one page per cup, flipped sideways like the cups, with the strip on top. Each page has:

- **The call.** Pass, Hold, Fail. Under it, the cup's faults with the passes and strengths they were found at, and the pass they were gone by ("Baked (crust, faint; hot, gone)"), or "No faults noted." Then Overall, 1 to 9, set by a tap only, so a sideways swipe across it turns the page instead.
- **For the bag.** A draft line built from the notes: the strongest, most persistent flavors in their most precise words, then the mouthfeel ("Blackcurrant, jasmine and brown sugar. Silky body."). A family is dropped when a note under it was logged, and categories are dropped when there are precise words. Copy puts it on the clipboard and the button says Copied.
- **Notes by pass.** One row per note, a column per pass, a dot sized by strength wherever it was found, a dash where it was checked and gone, blank where it wasn't checked. Notes found most strongly and in the most passes come first, faults last. A tap opens the note to refine it.
- **Structure by pass.** Intensity, then quality, per scale and pass. Then the mouthfeel words with the passes they were found in.
- **Comments,** each with what it was about, its pass and its minute. A tap edits.

The bar reads Keep tasting and Submit table. Submit asks for a second tap and names the cups without a call ("Submit with 2 not called?"). Once submitted, the clock stops, everything is locked, and the bar offers Reopen and New table. The summary can also be opened at any time while tasting, from a cup's name or its call row; its bar then reads Back to tasting.

### Setup

New QC table: a cup count with minus and plus, Blind with a one-line explanation, and a row per cup with its name, roast numbers and a date picker for the roast date. All optional. The very first run fills in sample coffees, with one button to clear them. Start tasting. Edit cups, in the session sheet, opens the same screen mid-session as "Cups on this table", where changes apply at once; removing a cup that has notes asks first.

### No messages that cover anything

Every confirmation happens where you are looking. A pass change shows on the clock. A log shows on the cup, as the note lands. Copy shows on its button. Anything that can't be undone with one tap (Submit, New table, Clear pour time, removing a cup with notes, deleting a comment) asks for a second tap on the same button, which says what it will do.

### Look and feel

The aim is a quiet frame with the cup at the centre. Structure is neutral grey on black. Colour appears only where it means something.

**Colour, and what each one means.**

| Colour | Means | Where |
|---|---|---|
| Category hue | Which category a note belongs to | The dot beside each note; a bar on each tile; the tint of a note already on this cup; family headings and the family index |
| Amber #F5A524 | A fault | The Faults button, fault chips and fault notes, as an outline and amber text |
| White | Where you are and what you act on | The current cup in the strip and on its page; the progress ring; the tick on a set scale; the ring around the chosen note; the main button on each screen |
| Green, amber, red | The QC call | Pass, Hold, Fail in the summary, and the ring in the summary's strip. Nowhere else |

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

**Type.** One family, the system font (SF Pro on iPhone; the screenshots use Inter as a stand-in). Sizes are Apple's text styles where one fits. Sizes between styles would be set in SwiftUI as custom sizes scaled with the nearest style, so Dynamic Type still drives them.

| Size | Weight | Nearest text style | Used for |
|---|---|---|---|
| 30 | Bold | between Title 1 and Large Title | Setup title |
| 26 | Bold | between Title 2 and Title 1 | Cup number on its page |
| 24 | Bold | between Title 2 and Title 1 | Cup name on its page |
| 22 | Bold | Title 2 | Category title; chosen note in the focus bar; "Summary" |
| 21 | Semibold | between Title 3 and Title 2 | This pass's notes on the cup |
| 17 | Semibold | Headline | Scale rows; cup name in a step-in view; call buttons; buttons |
| 17 | Medium | Body | Earlier-pass notes; note chips; the bag line; comments in the summary |
| 16 | Semibold | Callout | Tiles; quick-row notes; strength buttons |
| 15 | Regular | Subheadline | Roast and days off roast; descriptions; the family index; the faults line |
| 13 | Semibold | Footnote | Section headers ("Notes", "Structure"); row labels |

Note and category names are never smaller than 16 points, so they read at arm's length.

**Spacing and shape.** Side margins 16 points. Gaps between targets 6 to 8 points. Tiles and cards have 14 to 16 point corners; chips, quick-row notes and buttons are capsules; cup numbers are circles. Tiles are 56 points tall, 48 on short phones and 64 on tall ones.

**Targets.** Nothing that can be tapped is smaller than 44 by 44 points. The strength buttons are a third of the width each. Remove and Swap sit on the same line as the chosen note's name, at the opposite end from Faint.

**Short phones.** On a phone 700 points tall or less (an SE, or any iPhone with Safari's bars showing), the tiles drop to 48 points, descriptions to one line, and an empty quick row is hidden. The cup page scrolls, so The call sits below the fold on an SE.

### Room left for what comes next

Not built. The flow is meant to take these without moving anything that exists.

- **Session types are presets of this one flow.** A preset says which scales a session asks for, from which pass, and whether it ends in a call. QC asks for Acidity, Sweetness, Body and Finish from the Hot pass, and ends in a call. Casual would ask for no scales and no call, so its cup page is notes and comments and its summary is the notes by pass and the bag line. Calibrated would add the CVA's fragrance, aroma and flavor intensity rows and Overall per pass, and could show a score once every rating is in (see the trap in section 2). The table carries its type; the strip, the rings, the step-in views and the summary don't change.
- **The team database.** Results go to a shared database with no manual sharing; compare waits for it, and no stopgap (file export, AirDrop) will be built. The summary is the single-taster version of what a shared table would show. To get there: a taster on each mark, a table id shared by everyone at the table, and an upload on Submit. History and trends belong on their own screens, not in tasting.
- **From the audit, still open:** compare across tasters, which needs the database; a view of all cups' notes side by side, for judging cups against each other; Near showing both descriptions side by side before a swap; roast numbers as a list rather than one string.

## 2. What is captured, against the CVA

The CVA details are from secondary sources (section 7). Treat exact wording as unconfirmed.

| CVA has | This design | Why |
|---|---|---|
| Intensity 0 to 15 for seven sections | Kept for acidity, sweetness, mouthfeel (Body) and aftertaste (Finish) | The four a working table argues about. |
| Fragrance, aroma and flavor intensity | Cut from QC; back in the calibrated session | Decided. In QC the notes carry it: a note before the pour is fragrance, during the crust is aroma, after is flavor, and each has a strength. The clock sorts them. The calibrated preset adds them as rows. |
| Quality 1 to 9 for eight sections | Kept for the four scales and Overall, each separate from intensity | As on the CVA and in Cropster. Overall is rated once per cup, in the summary. |
| Flavor descriptors, up to 5, two levels | The full vocabulary, any number, each with strength, in order | Rolls up to the CVA categories, since they are the wheel's top two levels. |
| Mouthfeel words, up to 2 | Chips in the Body card, any number | "Silky" and "syrupy" are product-copy words. |
| Main tastes, up to 2 | Cut | Sour and sweet are scales. Bitter and salty are notes under Other. |
| Non-uniform and defective cup counts | Replaced by fault notes and the QC call | The counts assume five cups per coffee. Your tables have one or two. |
| A score out of 100 | Not calculated | Needs all eight quality ratings and five cups. See the trap below. |
| One rating per section per session | A rating per pass for the four scales | Keeps how the cup changed. |
| Positive or negative per descriptor (Cropster) | Cut | Faults now carry the negative case. |

**A trap to avoid later.** If a CVA score is ever added, an unfinished sheet must show no score. In the formula, eight ratings left at the midpoint give 79, which looks like a result. "Not rated" being stored as nothing is what protects against this. CVA scores are also not interchangeable with 2004-form scores and must never share a field.

## 3. Setup, at the depth it needs

Built as described in section 1. Still to come:

- **Days off roast** is roast date against today. In the real app the roast number should bring its date with it from wherever roasts are logged. The prototype takes the date by hand.
- In the team database, a table gets one id that every taster's phone uses, and the pour time travels with it. Not built; there is no manual sharing.

## 4. Compare, at the depth it needs

- Each taster's log is their own list of marks. Nobody edits anyone else's. Combining a table is a plain merge with nothing to reconcile, and does not need to be live.
- Per cup: notes by pass with how many people said each, faults and QC calls side by side, each scale as a spread of values.
- The output for labels and copy is the merged note list per cup, in order, with strengths and comments.

Held until the team database exists. No file export or AirDrop in the meantime. The summary is one taster's version of this.

## 5. Data shape

```
Table   id, type: qc, createdAt, startedAt, pouredAt, blind, revealedAt, submittedAt, mapVersion
Cup     id, tableId, position, label?, roasts: [roastNumber], roastedOn?
Roast   roastNumber, roastery, roastedOn, coffee?      <- curves, colour, moisture attach here later
Mark    id, cupId, tasterId, at, min                   <- min: minutes since the pour, the record
        kind: flavor | mouthfeel | fault   node, name, path: [..], strength: 0..3   <- 0: checked, gone
        kind: intensity                    attr, value: 0..15
        kind: quality                      attr (acidity, sweetness, body, finish, overall), value: 1..9
        kind: qc                           value: pass | hold | fail
        kind: comment                      text, about?: node
```

- **Marks are the only thing a taster creates.** The current value of a scale is its latest mark. History is the list.
- **No pass on the mark.** Only `at` and `min`. A note kept into a new pass is a new mark with its own minute, so the record shows each pass it was confirmed in.
- **Gone is a mark too:** a note mark with strength 0, in the pass it was checked. No mark in a pass means not checked. So the cooling record has three states per note and pass: found (with a strength), gone, not checked.
- **Intensity and quality are separate marks**, so one can exist without the other and "not rated" is the absence of a mark.
- **Overall is a quality mark** with attr `overall`. In QC it is set once per cup, in the summary, and the latest counts.
- **The table carries its type** (`qc` now), so a casual or calibrated table is read with its own preset. **startedAt** marks the move from setting the table to tasting it.
- **A note points at a vocabulary node and also carries its name and path**, so old data stays readable if the vocabulary changes, and insights can roll up or down the vocabulary.
- **Faults are their own kind**, so QC queries never have to pick them out of flavor notes.
- **Days off roast is never stored.** It is derived.
- **The taster is on the mark, not the device.** Accounts can arrive later without migrating anything. The prototype has one taster and omits the field.
- **Which screen you are on** is saved with the phone's copy of the table, not as part of the record.

"Copy data" in the session sheet gives the JSON, including the pass boundaries in force. New table moves the old table and its marks to a list on the phone (`tasting-table-archive` in the browser's storage, the last 30).

## 6. Platform

**Decided: native iPhone, in SwiftUI, through TestFlight.** The prototype stays on the web on purpose, to settle the look and the flow in a form that carries over: screens, layout, type sizes, colours, spacing. Feel cannot be judged here:

- **Ticks.** A web page on iPhone cannot make the phone tick at all. With the map gone the tick matters less: it would confirm a log, not guide a drag.
- **Scroll feel.** The category screens use the browser's own scrolling, which is close to native already. The rows and sheets will feel more settled native.
- **Storage.** A native app's data sits in its own container and is not subject to the browser's clean-up.

**The public address for testing.** Approved. The page is a static file, so any static host serves it: a Vercel project importing this repo with the root directory `prototype`, framework "Other" and no build command. The page asks search engines not to index it. On the public address each phone keeps its own tables in the browser's storage (a Home Screen app keeps its own, separate from Safari), with no cloud copy; Copy data in the session sheet gets a session out as JSON. Inside Claude the same page also saves to your Claude account.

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

**Choices this round.**

- **The strip, and pages too.** The strip answers "which cup" at a glance, and through the rings "which cups are behind", from every screen. Pages give the quickest way to the next cup with one thumb. The alternate is a cup list in a sheet with each cup's status; it would be the better pick at tables of a dozen cups or more, where the strip scrolls and the circles get crowded.
- **The note view closes after a log.** The cup is home, and every log ends where you can see it landed. The cost is the Add tap on every note. If the table test shows tasters logging four or five notes in a row on one cup, the alternate is to stay in the note view after a log and leave with close. I'd test before switching.
- **Overall and the call moved to the summary.** They are judgements about the whole cup, made once, after tasting, and the summary puts the evidence (faults, notes by pass, scales) on the same page. A per-pass Overall belongs to a calibrated session.
- **Keep and Gone are one tap each, per note, with no strength asked.** Keep carries the last strength; a tap on the kept note changes it. There is no "keep all": it would record notes nobody re-tasted, which is the ambiguity this is meant to remove. Gone sits away from Keep, at the inner end of the row.
- **Progress counts only what the session asks for:** a note, and each scale with both of its values. Comments and faults don't count; they aren't asked for.
- **A gone note isn't asked about again** in later passes; logging it again brings it back.
- **The bag line is a draft, not copy.** It picks words; the writing is yours.

**Kept from earlier rounds.**

- **Fixed screens, not a small map per category.** A plane forces about six neighbours on every note, whatever is actually related, so position is a weak sign of similarity. The small map would be the better pick only if native haptics and position memory turn out to drive discovery, which can only be judged on a phone.
- **Opening a category chooses the category.** The tile then a strength logs it.
- **Only the strength buttons log.** A tap chooses; a second tap only nudges. Find chooses too.
- **Swap shows only for a note chosen from the Near row.** Anywhere else, a strength adds a note.
- **This table** leaves out notes already on this cup in this pass, counts each cup once, and shows the notes found on the most cups first.
- **Hues for the two moved categories:** Roasted ash grey, Spices violet.
- The house-note list is the earlier attempt's vocabulary minus what the wheel already has. I placed each by judgement.
- The fault list is my reading of what a production roastery flags.
- QC call is Pass, Hold, Fail.
- Pass boundaries are 8, 16 and 26 minutes.
- Body is CVA's mouthfeel intensity. Finish is CVA's aftertaste intensity.

## 9. What the prototype does and does not prove

Checked by script in a desktop browser with touch input, at four phone sizes (393 by 852, 393 by 759 with Safari's bars, 375 by 667 and 430 by 932 points), 61 checks at each, all passing:

- A first run opens setup. One tap clears the sample coffees. The cup count, a cup's name and Start tasting work. The clock reads Not poured until Start pour.
- A known flavor takes 4 taps and ends on the cup with the note on it. A category takes 3, a note from This table on another cup 3, a fault 4. Choosing a note logs nothing.
- A tap on a note on the cup opens it with its Near row; Swap replaces the word and returns to the cup.
- The strip moves to a cup. A sideways swipe moves to the next cup and the strip follows; an up-and-down swipe stays on the cup.
- Fruity lists its four families at the top; a tap scrolls to the family and underlines it.
- When the pass changes, the clock flashes, nothing covers the screen, the last pass's notes ask to be kept, one tap keeps one, one tap marks one gone, a tap on the gone note undoes it, and the scale rows reopen. A gone note isn't counted as a note on the cup and isn't asked about in the next pass. The summary shows a dash where it went.
- A scale row opens the structure view at that card. A tap sets intensity and quality; an up-and-down swipe that starts on a scale sets nothing. Done returns; the row shows both values and a tick; the ring grows. Mouthfeel shows on the Body row and not among the notes.
- Finish opens the summary. Pass colours the cup's ring. Overall is set by a tap, and a sideways swipe across it turns the page and sets nothing. The bag line copies.
- Submit asks first and names the cups not called. Once submitted, the clock stops.
- A reload keeps the summary and the submit. New table archives the old one, opens setup, and survives a reload.
- Nothing tappable on any screen or sheet is under 44 points. No errors.

Not proved:

- **Whether 4 taps feels slower than 3** in real hands, over five cups and four passes.
- **Whether the ring reads as "what's left"** without anyone explaining it.
- **Feel.** No ticks. See section 6.
- **The look on a real screen.** Screenshots use Inter for SF Pro, and a phone's display renders the greys and hues differently from a laptop.
- **A real iPhone.** It has not been run on one.
- **The notes file.** The descriptions and related notes are a draft for you to correct.
- Several people. It is one taster on one phone.
- Whether clock-derived passes hold when a lap straddles a boundary. Because only minutes are stored, the fix (grouping by lap) is a display change.
