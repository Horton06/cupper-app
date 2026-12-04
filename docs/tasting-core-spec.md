# Tasting core: spec

Version 3, 4 December 2026. Covers one thing: the moment of tasting. Setup and compare are described only as far as tasting needs them. The prototype is `prototype/index.html`, a single file with no build step. The older Expo app in this repo is untouched and unused by it.

**What changed from version 2.** The map alone was too big and too hard to read, so flavor is now a hybrid. The nine-category grid from version 1 is the way in. A category opens the map on that category's territory, fitted to the screen. Nothing on the map logs a note any more: a tap chooses, and the three strength circles log. Colour is one hue per category on near-black. Category and family names are labels on the territory, not bubbles. Mouthfeel words left the map and sit with Body. No features were added.

## 1. How tasting works

One screen with two faces, Flavor and Structure, and the same frame around both.

| Zone | What it does |
|---|---|
| Header | Cup number, what it is (unless blind), days off roast, the clock. Under it, this cup's notes as chips and its latest comment. |
| The middle | Flavor: the category grid, then the map. Structure: the scales. |
| Focus bar (Flavor only) | Names what is chosen and where it sits in the vocabulary. Three circles, faint, medium, strong: the only place a flavor note is logged. |
| Cup rail | One numbered button per cup, and Table. |
| Bottom bar | Flavor or Structure, and a wide "Add a comment" field. |

### Flavor: grid first, then the map

**The grid.** Nine category circles in the category colours, with Sweet in the middle. Small dots on a circle count this cup's notes in that category. Under the grid: Faults, Whole map, Find.

**A category opens its territory.** The map appears centred on that category and sized so the whole category is on screen with as many flavors as possible large enough to carry their name. The category's own flavors are full bubbles. Its neighbours are small unlabeled dots in their own colours, with the neighbouring category names as signposts at the edges. Drag past the border and the map switches to its everyday lens: full size at the centre, shrinking to unlabeled dots at the edges.

**Choose, then log.** These are two different actions and they never merge.

- Tapping a bubble or a label chooses it and glides it to the centre. Dragging chooses whatever settles at the centre. Neither logs anything.
- The focus bar names the choice. Tapping faint, medium or strong logs it. Tapping the chosen bubble again only nudges the three circles.
- After a new note is logged the screen returns to the grid, ready for the next note, with the note just logged still in the focus bar so its strength can be changed or the note removed.

**Taps for a note the taster already knows.**

| Note | Version 1 grid | Now |
|---|---|---|
| A flavor (Raspberry) | category, family, flavor: 3 | category, flavor, strength: 3 |
| A family (Berry) | category, family: 2 | category, family label, strength: 3 |
| A category (Fruity) | category: 1 | category, strength: 2 |

A flavor costs the same three taps and now carries a strength. Stopping at a family or category costs one tap more than the grid did. That is the price of a tap never logging by accident.

**Two other ways in.** Whole map shows every territory at once as dots with the category names; tap a region to go in. A pinch on the map does the same. Find takes two or three letters ("rasp", "bak") and opens the map on the match, chosen and ready to log. Find does not log by itself.

**The map itself.**

- **Fixed.** Positions are generated once by `prototype/tools/build.js` and frozen in `prototype/flavor-map.json` (version 2). This round the layout was rebuilt, which is allowed because nobody has learned it yet. From here a new note may only take a free cell at the rim.
- **Families stay together.** Every family is one unbroken clump and every category is one unbroken territory. The build checks this and reports any split.
- **Neighbours are similar.** Honey sits between Sweet and Floral, dried fruit between Fruity and Sweet, Winey and Overripe between the tropical fruits and Fermented. You cross from one category to the next through what they share.
- **Hierarchy is labels and size.** A category name sits in its own cell of the territory in the category colour. A family name sits in its own cell in light grey. Both can be chosen and logged like a flavor ("Fruity", "Berry"), so a taster stops at whatever level they can taste. There are no hub bubbles.
- **No squinting.** A name is drawn only when it fits its bubble at about 10.5 points or more, hyphenated onto two or three lines where that helps. Smaller bubbles are plain dots.

**Colour.** One hue per category, with families and flavors shifted only slightly inside it, on near-black (#0B0C0F). Fruity red, Floral pink, Sour / Fermented lemon yellow, Sweet gold, Nutty / Cocoa brown, Green / Vegetative green, Other blue. Roasted and Spices are both red on the wheel and were moved: Roasted is ash grey, Spices is violet. Faults are amber outlines on dark, so they never read as a flavor. All colour in the app is spent on the grid and the map.

**On the map, this cup's notes wear a white ring**, thicker for stronger. Notes from an earlier pass wear a dashed ring; choose one and log it again if it is still there.

**Touch.**

- Drag follows the thumb, a flick glides and settles on a cell. Kept from version 2.
- A new touch stops any glide where it is. A tap that only catches a glide settles the map and chooses nothing new.
- The edges stretch and spring back instead of stopping dead.
- A pressed bubble dips and brightens under the thumb before anything else happens. Grid circles and buttons dip too.

### What lives on the map

| Kind | Looks like | Count | Source |
|---|---|---|---|
| Flavor | Coloured bubble | 121 | The SCA wheel's 73 flavors and 12 families that have no flavors under them, plus 36 house notes |
| Fault | Amber outline on dark | 10 | See below |
| Category or family name | Text in its own cell | 26 | The wheel's 9 categories and 16 families with flavors under them, plus "Faults" |

157 cells in all. Mouthfeel words are no longer on the map; they sit with Body on the Structure page.

**House notes** are the words your earlier version had that the wheel lacks: Lavender, Honeysuckle, Orange blossom, Hibiscus, Bergamot, Green tea, Cranberry, Blackcurrant, Apricot, Plum, Mango, Papaya, Melon, Passionfruit, Fig, Date, Lactic, Toffee, Butterscotch, Candy-like, Marshmallow, Milk chocolate, Cocoa nibs, Walnut, Pecan, Cashew, Praline, Licorice, Cardamom, Allspice, Ginger, Bread, Toast, Biscuit, Grassy and Mint. Each is flagged as a house note in the data and rolls up to a wheel family or category, so anything recorded still maps back to SCA vocabulary.

Two wheel names were changed to avoid a clash: the wheel's inner "Floral" family is "Flowers", and its inner "Green/Vegetative" family is "Greens".

### Faults and QC: where they live, and why

Decided now, because the map is fixed.

- **Faults are on the map, as their own kind.** A taster finds a fault by tasting something, so it belongs where tasting happens. They are amber outlines so they are never mistaken for a flavor, they have their own button under the grid, and they are stored as faults, never mixed into flavor notes.
- **The fault district sits at the bottom, between Roasted, Other and Green.** Roast faults: Baked, Underdeveloped, Quakery, Roasty, Scorched, Tipped. Age: Faded, Baggy. Those are the neighbours a fault is confused with (Baked beside Cereal and Grain, Scorched beside Burnt, Baggy beside Papery and Cardboard), so the choice between "a flavor" and "a fault" is made with both in view.
- **Two faults sit away from the district, near the flavor they grow out of.** Over-fermented is beside the fermented notes. Potato is at the rim below the green notes; the packing did not leave a free cell beside Peapod.
- **The wheel's own taints stay flavors.** Phenolic, Medicinal, Rubber, Musty, Moldy and the rest of Other are already on the wheel and stay where the wheel puts them.
- **The QC call is not on the map.** Pass, Hold or Fail is a decision about the cup, not something tasted. It sits at the foot of the Structure page with the cup's faults listed beside it. Untouched means not called.

Not included, on purpose: roast colour, moisture, weight loss, and matching against a reference profile. Those are measurements and comparisons that attach to the roast, and are in "not now".

### Structure: intensity and quality are separate

Acidity, Sweetness, Body and Finish each have two controls, and Overall has one.

- **Intensity** is a bar, 0 to 15, with the CVA's low, medium and high bands. Touch or slide.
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
- The latest comment shows in the header, except while a category is open, where the map gets the room. All of them show in the cup's record, where a tap edits or deletes.

### Provisional until submitted

Any mark can be changed or removed until the taster submits. After submitting, the tasting is locked until it is reopened.

## 2. What is captured, against the CVA

The CVA details are from secondary sources (section 7). Treat exact wording as unconfirmed.

| CVA has | This design | Why |
|---|---|---|
| Intensity 0 to 15 for seven sections | Kept for acidity, sweetness, mouthfeel (Body) and aftertaste (Finish) | The four a working table argues about. |
| Fragrance, aroma and flavor intensity | Cut as scales | The notes carry it. A note before the pour is fragrance, during the crust is aroma, after is flavor, and each has a strength. The clock sorts them. Adding them back is one line each. |
| Quality 1 to 9 for eight sections | Kept for the four scales and Overall, each separate from intensity | As on the CVA and in Cropster. |
| Flavor descriptors, up to 5, two levels | The full map, any number, each with strength, in order | Rolls up to the CVA categories, since they are the wheel's top two levels. |
| Mouthfeel words, up to 2 | Chips in the Body card, any number | "Silky" and "syrupy" are product-copy words. |
| Main tastes, up to 2 | Cut | Sour and sweet are scales. Bitter and salty are on the map. |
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
- **A note points at a map node and also carries its name and path**, so old data stays readable if the map ever gains nodes, and insights can roll up or down the vocabulary.
- **Faults are their own kind**, so QC queries never have to pick them out of flavor notes.
- **Days off roast is never stored.** It is derived.
- **The taster is on the mark, not the device.** Accounts can arrive later without migrating anything. The prototype has one taster and omits the field.

"Copy data" in the Table view gives the JSON, including the pass boundaries in force.

## 6. Platform

**Decided: native iPhone, in SwiftUI, through TestFlight.** This round stayed on the web on purpose, to settle layout, density and colour. Feel cannot be judged here:

- **Ticks.** A web page on iPhone cannot make the phone tick at all, and so cannot tick as a new bubble reaches the centre during a drag. That tick is most of what makes a dragged map feel precise.
- **Scroll feel.** Native gives the system's own glide and bounce at the screen's full refresh rate. The prototype imitates both.
- **Edges.** A native app can stop the left-edge back swipe from stealing a drag that starts at the edge of the map. A web page cannot.
- **Storage.** A native app's data sits in its own container and is not subject to the browser's clean-up.

What carries over unchanged: `flavor-map.json`, the colour rule, the lens numbers, the data shape, the pass boundaries, the wording. What gets rewritten: the drawing and touch code.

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

- The research write-up attached to the round 3 feedback did not reach the session. Version 3 was built from the feedback message alone.
- How the How We Feel check-in is built. The map here follows your description of it, not an inspection.
- The wheel transcription came from a third-party package and was not checked against the SCA's own file.

**Check before this is ever sold or made public.** The flavor wheel is published under a licence that forbids commercial use and derivatives (CC BY-NC-ND 4.0, per a third-party copy). This version rearranges the wheel and adds to it, which is closer to a derivative than version 1 was. Internal use at two roasteries is one thing. A public app probably needs the SCA's permission.

## 8. Assumptions and choices I made

- **After a new note is logged, the screen returns to the grid.** That keeps every known note at three taps from the same starting point. The other choice is to stay on the map with the back button; it is better if a table tends to log runs of neighbouring notes, and worse for a note in another category.
- **Only the strength circles log.** The write-up may have meant a second tap on the centred bubble. A second tap that logs is still a tap that logs, and a taster who taps twice to make sure a bubble is chosen would get a note they did not mean.
- **Find chooses, it does not log.** Same rule as a tap.
- **A category opens flat, not through the lens.** A lens gives a big centre and dots at the edge, which hides most of a large category behind dots and breaks the three-tap promise for Fruity. Opened from the grid, the category's own flavors are all near one size and its neighbours are the dots. The lens takes over once you drift across a border.
- **The map has no floating buttons.** The way back is in the header row, and Find and Whole map are under the grid. That gave the map the full middle of the screen, which is what lets Fruity's 28 flavors keep their names.
- **Hues for the two moved categories:** Roasted ash grey, Spices violet.
- The house-note list is the earlier attempt's vocabulary minus what the wheel already has. I placed each by judgement.
- The fault list is my reading of what a production roastery flags.
- QC call is Pass, Hold, Fail.
- Pass boundaries are 8, 16 and 26 minutes.
- Body is CVA's mouthfeel intensity. Finish is CVA's aftertaste intensity.

## 9. What the prototype does and does not prove

Checked by script in a desktop browser at phone size (393 by 760 points):

- A known flavor is logged in three taps. A tap on a bubble, a second tap on it, a drag, and Find all leave the cup's notes untouched.
- A new touch stops a glide, the edge stretches and springs back, and the map settles on a cell every time.
- Flavors that carry their name when a category opens: all of them in Floral, Sour / Fermented, Sweet, Nutty / Cocoa, Green / Vegetative, Spices, Roasted and Faults; 27 of 28 in Fruity; 13 of 16 in Other. On a taller phone screen (393 by 852) Fruity shows all 28.

Not proved:

- **Feel.** No ticks, and the glide is an imitation. See section 6.
- **A real iPhone.** It has not been run on one.
- **Small phones.** At 375 by 667 the middle of the screen is too short for Fruity: 5 of its 28 flavors keep their name on opening and the rest are dots until dragged toward the centre. Other shows 10 of 16.
- **The table test.** Whether known notes are as fast as the grid in real hands, and whether people log more specific notes or ones they found by looking around.
- Several people. It is one taster on one phone.
- Whether clock-derived passes hold when a lap straddles a boundary. Because only minutes are stored, the fix (grouping by lap) is a display change.
