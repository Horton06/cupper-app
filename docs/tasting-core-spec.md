# Tasting core: spec

Version 2, 3 December 2026. Covers one thing: the moment of tasting. Setup and compare are described only as far as tasting needs them. The prototype is `prototype/index.html`, a single file with no build step. The older Expo app in this repo is untouched and unused by it.

**What changed from version 1.** The goal is no longer "usable without reading the screen". It is input that feels easy, natural and satisfying while you look at it. That change removed the tap-through grid and the two-in-one scale pad, and replaced them with a flavor map you drag around and separate intensity and quality controls. Faults, mouthfeel words and a QC call now have a home. Time is stored as minutes since the pour and nothing else.

## 1. How tasting works

One screen with two faces, Flavor and Structure, and the same frame around both.

| Zone | What it does |
|---|---|
| Header | Cup number, what it is (unless blind), days off roast, the clock. Under it, this cup's notes as chips and its latest comment in full-size type. |
| The middle | Flavor: the map, edge to edge. Structure: the scales. |
| Focus bar (Flavor only) | Names the bubble at the centre of the map and where it sits in the vocabulary. Three circles, faint, medium, strong. |
| Cup rail | One numbered button per cup, and Table. |
| Bottom bar | Flavor or Structure, and a wide "Add a comment" field. |

### The flavor map

One fixed map holds everything you can say about what is in the cup: 172 bubbles packed like a honeycomb.

- **Drag to explore.** The map follows the thumb, glides when you let go, and settles with one bubble at the centre. Bubbles grow toward the centre and shrink toward the edges, so the eye lands where the thumb is heading. Dragging never adds a note.
- **Neighbours are similar.** Territories meet through the flavors that connect them. Honey sits between Sweet and Floral. Dried fruit sits between Fruity and Sweet. Brown roast sits against Dark chocolate. Winey and Overripe sit between the tropical fruits and Fermented. You cross from one category to the next through what they share, which is the part a learner needs.
- **The map never rearranges.** Positions are generated once and frozen in `prototype/flavor-map.json`. A new note may only be added in a free cell at the rim.
- **Categories and families are bubbles too.** "Fruity" and "Berry" are real answers, with a ring to mark them as hubs. You stop at whatever level you can taste.
- **Colour is the wheel's own.** Each bubble uses the colour the SCA wheel gives that flavor, on a pale canvas with a soft wash of the territory colour behind. All colour in the app is spent here.

Three quick ways to get a note down:

1. **Tap any bubble you can see.** It is noted at medium and glides to the centre. Change the strength or remove it in the focus bar.
2. **Tap a strength circle** to note the centred bubble at that strength in one touch.
3. **Find by typing.** The magnifier takes two or three letters ("rasp", "bak") and notes the match. This is the fast path until positions are learned.

The whole-map button, or a pinch, zooms out to show every territory by name. Tap a region to dive in.

On the map, this cup's notes wear a dark ring, thicker for stronger. Notes from an earlier pass wear a dashed ring. Tap a dashed one and it is logged again for the current pass ("still there"), so later laps are faster than the first.

### What lives on the map

| Kind | Shape | Count | Source |
|---|---|---|---|
| Flavor | Circle | 146 | The SCA wheel (9 categories, 28 families, 73 flavors) plus 36 house notes |
| Mouthfeel | White rounded square | 15 | The CVA mouthfeel list (rough, oily, smooth, mouth-drying, metallic and their sub-words) plus Creamy, Juicy, Watery |
| Fault | Dark hexagon, amber edge | 11 | Ten faults and a hub. See below |

**House notes** are the words your earlier version had that the wheel lacks: Lavender, Honeysuckle, Orange blossom, Hibiscus, Bergamot, Green tea, Cranberry, Blackcurrant, Apricot, Plum, Mango, Papaya, Melon, Passionfruit, Fig, Date, Lactic, Toffee, Butterscotch, Candy-like, Marshmallow, Milk chocolate, Cocoa nibs, Walnut, Pecan, Cashew, Praline, Licorice, Cardamom, Allspice, Ginger, Bread, Toast, Biscuit, Grassy and Mint. Each is flagged as a house note in the data and rolls up to a wheel family, so anything recorded still maps back to SCA vocabulary.

Two wheel names were changed to avoid a clash: the wheel's inner "Floral" family is "Flowers", and its inner "Green/Vegetative" family is "Greens".

### Faults and QC: where they live, and why

Decided now, because the map is fixed.

- **Faults are on the map, as their own kind.** A taster finds a fault by tasting something, so it belongs where tasting happens. They are a different shape and colour so they are never mistaken for a flavor, and they are stored as faults, never mixed into flavor notes.
- **The fault district sits at the bottom, between Roasted, Other and Green.** Roast faults: Baked, Underdeveloped, Quakery, Roasty, Scorched, Tipped. Age: Faded, Baggy. Those are the neighbours a fault is confused with (Baked beside Cereal and Grain, Scorched beside Burnt, Baggy beside Papery and Cardboard), so the choice between "a flavor" and "a fault" is made with both in view.
- **Two faults sit away from the district, beside the flavor they grow out of.** Potato is next to Peapod. Over-fermented is next to Fermented.
- **The wheel's own taints stay flavors.** Phenolic, Medicinal, Rubber, Musty, Moldy and the rest of Other are already on the wheel and stay where the wheel puts them.
- **The QC call is not on the map.** Pass, Hold or Fail is a decision about the cup, not something tasted. It sits at the foot of the Structure page with the cup's faults listed beside it. Untouched means not called.

Not included, on purpose: roast colour, moisture, weight loss, and matching against a reference profile. Those are measurements and comparisons that attach to the roast, and are in "not now".

### Structure: intensity and quality are separate

Acidity, Sweetness, Body and Finish each have two controls, and Overall has one.

- **Intensity** is a bar, 0 to 15, with the CVA's low, medium and high bands. Touch or slide.
- **Quality** is nine steps, 1 to 9, with the CVA's wording shown as you set it ("moderately high"). The middle step is marked.
- **Each can be set without the other, and each can be cleared.** Untouched reads "not rated" and is stored as nothing. No default is ever recorded.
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
- If the bubble at the centre of the map is one of this cup's notes, the card offers "The whole cup" or that note. That is the nuance: "more like dulce de leche now" can hang on Caramelized.
- The latest comment shows in the header in full. All of them show in the cup's record, where a tap edits or deletes.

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
| Mouthfeel words, up to 2 | On the map, any number | "Silky" and "syrupy" are product-copy words. |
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

**Decided: native iPhone, in SwiftUI, through TestFlight.** With most of the team on iPhone, the feel is the reason:

- **Haptics.** A web page on iPhone cannot make the phone tick (blocked on purpose since iOS 26.5, still blocked in iOS 27). A dragged map wants a light tick each time a new bubble reaches the centre and a firmer one when a note lands. That is most of the difference between this prototype and How We Feel in the hand.
- **Scroll feel.** Native gives the system's own glide and bounce at the screen's full refresh rate. The prototype imitates it.
- **Edges.** A native app can stop the left-edge back swipe from stealing a drag that starts at the edge of the map. A web page cannot.
- **Storage.** A native app's data sits in its own container and is not subject to the browser's clean-up.

This prototype is still a web page because this session runs in the cloud with no Mac attached, and SwiftUI cannot be compiled or run without Xcode. Its job is to settle the design. The native build is the next step and needs your Mac.

What carries over unchanged: `flavor-map.json` (positions, colours, kinds), the data shape, the pass boundaries, the wording. What gets rewritten: the drawing and touch code, which is about 150 lines here.

Terms you will meet, one sentence each:

- **SwiftUI**: Apple's current way to build iPhone screens in code.
- **SwiftData**: Apple's built-in on-phone database; the data shape above maps onto it directly.
- **CloudKit**: Apple's sync service tied to iCloud accounts; the cheapest route to combining everyone's logs later without building logins.
- **TestFlight**: Apple's way to put a build on the team's phones without the App Store; up to 100 internal testers.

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

- How the How We Feel check-in is built. The map here follows your description of it, not an inspection.
- The wheel transcription came from a third-party package and was not checked against the SCA's own file.

**Check before this is ever sold or made public.** The flavor wheel is published under a licence that forbids commercial use and derivatives (CC BY-NC-ND 4.0, per a third-party copy). This version rearranges the wheel and adds to it, which is closer to a derivative than version 1 was. Internal use at two roasteries is one thing. A public app probably needs the SCA's permission.

## 8. Assumptions I made

- A tap means medium. It is a default, not a statement, and later analysis should treat it that way.
- The house-note list is the earlier attempt's vocabulary minus what the wheel already has. I placed each by judgement.
- The fault list is my reading of what a production roastery flags. It is the easiest thing to change before the team learns the map.
- QC call is Pass, Hold, Fail.
- "Simple and still nuanced" for comments means one big field, plus the option to hang the comment on a note.
- A light look: pale canvas, white surfaces, one rounded typeface, colour only on the map.
- Pass boundaries are 8, 16 and 26 minutes.
- Body is CVA's mouthfeel intensity. Finish is CVA's aftertaste intensity.

## 9. What the prototype does not prove

- Haptics and native scroll feel. See section 6.
- Several people. It is one taster on one phone.
- That tapping to add does not litter a learner's cup with notes they only meant to look at. Dragging is the safe way to look; watch whether people do.
- Whether clock-derived passes hold when a lap straddles a boundary. Because only minutes are stored, the fix (grouping by lap) is a display change.
- It was tested in a desktop browser at phone size, not on an iPhone.
