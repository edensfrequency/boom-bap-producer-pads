[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# Step sequencer & Roll

![The SEQ tab](../../../../assets/screen-shots/sequencer-tab.png)

## Step sequencer

SEQ tab. The whole beat in one grid: a row for every pad in the active
bank (its number and name on the left), across the 16 steps of one bar of
4/4, grouped by beat in shaded blocks of 4.

**Where things are** (since 1.695.0):

- **The top row** is for tasks: Copy, Paste and Humanize for the selected
  pad, then three menus -- **Generate** (Generate..., Surprise me,
  Euclidean, Randomize, Randomize keeping the beat, Ghost notes, Flip),
  **Groove**, and **Pattern options** (Speed, Meter, Swing grid, Switch
  patterns on the beat, whether the bass line and the KEYS synth part
  switch with the patterns, Hide empty, Heat, and Save / Load in the
  pattern library). **Export** is on the right, with the export length and
  the three drag-out grips beside it.
- **Right above the steps**: the bank (A-D) and the pattern (1-16) with
  Duplicate and Fill, then the edit mode (Steps, Accent, Ratchet, Flam,
  Locks), the bars and the bar shown, Follow, and the lane.
- **Under the steps**: what you are editing. Normally that is the selected
  pad -- its Nudge, Shift / Mirror / Invert, its own swing, its row length
  and grid. In **Locks** mode it is the step you clicked, with its locks.

Every button that moved into a menu is still in Ctrl+K under the same name.

- **Click a pad's name** to select that pad. The tools that work on one
  pad (Copy / Paste, Humanize, Randomize, Clear Pattern, Nudge) use the
  selected pad; it's the same selection as on the PADS tab.
- **Click a step** on any row to toggle it on/off.
- **Scroll on a lit step** to adjust its velocity; **Shift+scroll** to
  adjust its trigger probability (shown as a % on the step once it's
  below 100 — a step at less than 100% has a chance of skipping each
  time round, for evolving/generative patterns).
- **Copy / Paste** — copy the selected pad's whole pattern (steps,
  pitch, length, velocity, probability) and paste it onto another pad.
- **Humanize** nudges the velocity and timing of already-lit steps a little, for a
  less mechanical feel. **Randomize** regenerates which steps are on/off
  at roughly the same density as before — the two compose (Randomize
  first, then Humanize the result, or either alone). **Flip** generates
  a fresh pattern across every pad that's a slice of the same chop as
  the selected pad — a quick way to hear a chopped loop rearranged.
  Right-click a pad and choose **Favorite** to protect its pattern from
  both Randomize and Flip — a favorited pad (shown with a small gold
  star) keeps its pattern exactly while everything else changes around
  it, so you can lock in a part you like and keep regenerating the rest.
- **Shift-click Randomize** to keep the steps on the beat (1, 2, 3, 4)
  and redraw only the ones between.
- Each generation has a **seed**, shown beside the Generate button. Type a
  seed back in and you get that exact pattern again; leave the box empty and
  one is picked for you. Continue and Humanize use the same seeds, so the
  readout always says what the last press ran with.
- **Generate...** builds a whole drum pattern across several pads at
  once from a genre template — different from Randomize/Flip, which
  each work on one pad's existing pattern. 19 styles, from Boom Bap and
  Golden Era to Amapiano, Gqom, Kwaito and Baile Funk; besides Kick,
  Snare and the hats it can write a **Clap / Rim** and a **Perc** part.
  **Density** thins the pattern out (under 50) or fills it in (over 50) --
  the kick on 1 and the backbeat always stay; **Complexity** adds ghost
  notes, a syncopated kick and hat rolls; **Variation** changes the later
  bars from the first; **Fill in the last bar** ends on a snare run.
  **Continue bar 1** keeps the first bar you made and carries it through
  the pattern's other bars, varied by Variation. Opens a small popup:

  ```mermaid
  flowchart TD
      A["Click Generate..."] --> B["Assign pads to roles:\nKick / Snare / Closed Hat / Open Hat\n(auto-guessed from pad names,\nany role can be left blank)"]
      B --> C["Pick a genre template — or let it\nauto-suggest one from the Kick\npad's detected tempo"]
      C --> D["Click Generate"]
      D --> E["Each assigned pad's pattern\nis replaced with that role's part\n(favorited pads are skipped)"]
  ```

  - Roles left as **(none)** are skipped — you don't have to fill in
    all four, e.g. assign just Kick + Snare and leave the hats alone.
  - A pad named something like "Kick 1.wav" gets auto-selected for the
    Kick role (matched by name, e.g. "kick"/"bd", "snare"/"sd", and
    similar hints for the hats) — always changeable, never required.
  - 8 genre templates: Boom Bap, Trap, House, Dembow, Halftime,
    Afrobeats, Drill, Lo-Fi — each a different kick/snare/hat feel.
  - The Template dropdown auto-suggests whichever template best matches
    the Kick pad's detected tempo (closest match if none fits exactly)
    — a starting point, always changeable.
  - Generate **replaces** each assigned pad's whole pattern (not a
    merge) — same one-undo-snapshot safety net as Randomize/Flip, so
    Undo gets you back if you don't like the result.
  - Favorited pads are protected here too, same as Randomize/Flip.
- **Export WAV...** renders the current pattern (1-8 bars, the length
  beside it) to a WAV file, and **Export Full Song** the whole
  arrangement. Both are the whole mix as you hear it: the pads, the bass
  and the KEYS synth part, with their effects, sends, Duck and buses, and
  the master's effects, fader and limiter. A pattern's reverb and delay
  tails wrap round to its start, so the file loops cleanly; a song's ring
  out at the end.
- **Drag straight into your DAW.** The small dotted grips skip the save
  dialog. They sit beside **Export**, left to right: the beat as audio (as
  many bars as chosen), the pattern as MIDI, and the song (it renders
  first, so give it a moment). Drop it on a track. The file is named with the tempo
  and key ("Boom Bap Beat - 4 bars - 90 BPM - A Minor.wav"), so a DAW that
  reads tempos from names lines it up, and it's kept in **Music > Boom Bap
  Drag Out**, by date -- your DAW keeps pointing at it, so don't empty
  that folder while a song still uses something in it.
- **Export SFZ...** exports the current kit (every loaded pad's trimmed
  sample + volume/pan/tuning/ADSR/reverse, Play To End or Loop, and choke
  groups) as an SFZ instrument you can load in any SFZ-compatible sampler
  outside this plugin. More formats (SoundFont, DecentSampler, sliced WAV,
  an FL Studio pack) and kit import are on the PADS tab's **Kit...** button
  -- see [Kit import & export](../pads/kit-import-export.md).
- **More...** (at the bottom of the **Export** menu):
  - **Stems**: one WAV per sound -- each loaded pad, the bass, the synth --
    with its own effects, sends and bus, for this pattern (the bars
    chosen) or the whole song, into a new folder. The master's effects and
    limiter are left off, so the stems add up to the mix in your DAW.
  - **Each song section as its own loop**, one WAV each, named by section.
  - **MIDI**: one file with a track per pad, the bass and the synth, for
    the pattern or the song.
  - **Import drum MIDI** replaces the pattern: **by sound** puts each note
    on the pad that sounds like it (a General MIDI kick on your kick, a
    hat on your hat), **by note** puts note 36 on pad 1, 37 on pad 2... Undo
    puts the pattern back.
  - **Export options**: 16, 24 or 32-bit; the project's sample rate or
    44.1 / 48 / 88.2 / 96 kHz; **Normalise** (the loudest peak at -0.3
    dB); and **Tails** -- loops wrap round and songs ring out (as before),
    cut where the music ends, or ring out after. Saved with the project,
    used by every audio export.
- **Export Full Song** puts a marker at each song section in the WAV,
  named by it -- your DAW shows them.
- **Every save dialog opens where the last export went**, across all the tabs
  and across restarts; remembered for this computer, never inside the project.
  A folder that has since gone falls back to where the dialog always opened.
- **When an export finishes, the box offers to show it.** **Show it** opens the
  file or folder in Explorer; **Close** does nothing. The pattern WAV, the
  full-song WAV, the pattern MIDI, the kit and the SFZ kit used to say nothing
  at all when they worked, and now confirm where they wrote.
- **Clear Pattern** wipes the selected pad's steps.
- **Right-click a row's name** to **mute** or **solo** that pad (the same as
  its M / S on the pad grid); the name shows [M] or [S].
- **Swing** delays every second step slightly, for a less mechanical feel.
  It reads as a percent: 50% is straight, 67% a triplet feel. **Groove...**
  picks a named feel (Straight, Nudge, Lean, Shuffle, Triplet, Lazy, Drunk).
- **Volume** — persistent per-pad level, audible immediately even on a
  currently-playing pad (separate from the transient per-hit velocity).
- **Pad Quantize** (toolbar) — a *live-triggered* hit (real MIDI or a
  click) waits for the next beat instead of firing instantly; sequencer
  steps are unaffected, they're already on the grid. See [The
  toolbar](../toolbar/toolbar-and-presets.md).
- The sequencer follows your DAW's transport and tempo — press play in
  your DAW, not in the plugin. (Running the plugin standalone, without a
  DAW, is different — see [Saving your work & running
  standalone](../../saving-and-standalone.md).)
- Whatever's actually playing here (and on the BASS lane) can also be sent
  out live as real MIDI, in addition to triggering this plugin's own
  audio — see the toolbar's [MIDI Out toggle](../toolbar/toolbar-and-presets.md).

Each pad has its own row and its own pattern, so you build the whole beat
in one view.

**Bank A / B / C / D** buttons switch between 4 complete kits — see [The
pad grid & sample browser](../pads/pad-grid-and-browser.md) for what a bank
switch carries with it.

## Drum groove: accent, ratchet, flam, nudge and locks

The row under the SEQ buttons sets what a click on a step does -- **Edit**:

- **Steps** (the usual): a click turns a step on or off.
- **Accent**: a click makes the step louder (marked **A**), or back.
- **Ratchet**: each click plays the step 2 to 8 times inside its own
  16th (marked **x2**-**x8**), then back to once -- rolls and stutters on
  hats and snares.
- **Flam**: a click adds a soft grace hit just before the step's hit
  (marked **f**), the way a drummer flams a snare.
- **Locks**: a click picks the step; then give that one step its own
  **Pan**, **Filter** cutoff and **Start** (how far into the slice it
  begins) -- marked **\***. A hi-hat that opens up on the last step, a
  snare that hits from the middle of its sample, a kick panned for one hit.
  **Clear locks** puts the step back to the pad's own settings. A lock lasts
  until that pad's next hit; playing the pad live always uses its knobs.
  The same panel also has:
  - **Play** -- when the step plays (marked **?**). **1:2** is the 1st of
    every 2 times round its row, **2:4** the 2nd of every 4, and so on;
    **Fill** only while Fill is held; **First** only the first time round;
    **Prev** only when the row's last step with a Play setting played. A
    **!** means the opposite. A kick on 2:2 plays every other bar.
  - **Time** -- the step early (-) or late (+), up to half a step (marked
    **~**). Double-click it for on time.
  - The ratchet's **Even** / **Ramp up** / **Ramp down**: its repeats get
    louder or softer.
  - **Rev** -- the step plays its sample backwards (marked **R**).
  - **Sticky** -- the step's locks stay on for the pad's next steps that
    have no locks of their own, until a step with its own locks.

### The lane, painting and the keys

The picker at the right of the Edit row opens a **lane** under the grid for
the selected pad: **Velocity**, **Chance**, or one lock -- **Pan**,
**Filter**, **Start**, **Time**, **Reso** (filter resonance), **Send** (its
reverb send, live) or **Flam gap** (how far ahead a flam's grace hit is).
Drag across it to draw a bar per lit step; right-click (or Alt-drag) clears
a lock. A faint line means the step has no lock there.

- **Paint:** in Steps, press on a step and drag along the row -- every step
  you cross turns on (or off, if the first one was on).
- **Range:** the step you last clicked is outlined. Shift-click another on
  the same row (or shift + arrow keys) to pick the steps between. **Copy**
  then copies just those, and **Paste** puts them at the outlined step.
- **Keys** (after clicking a step): **Left / Right** move along the row,
  **Up / Down** to the next pad, **Space** or **Enter** clicks the step the
  way Edit says, **+ / -** changes its velocity, **Delete** turns it (or the
  range) off.

In any mode but Steps, clicking a step that's off turns it on with that
change. The marks show on the steps (and the chance, if it's under 100%).

**Nudge pad N** (on the right when Edit isn't Locks): plays the selected
pad a little late, up to half a 16th -- the laid-back snare that drags
behind the beat. Each pad has its own; it's saved with the kit.

**Groove...** (beside Ghost...) takes the feel of a loop and puts it on
your pattern. Take it from **this pattern**, from **the selected pad's
sample** (a drum loop chopped onto a pad -- its hits are found for you, as
1 to 4 bars), or from **a MIDI file**; then **Apply** it to the selected pad
or every pad at 25%, 50%, 75% or 100%. Each lit step moves that much toward
the loop's timing and accent on that step (steps where the loop had no hit
stay as they are). Undo takes it back. The groove is kept with the project. **Save it as a MIDI file** keeps the groove for
your DAW's groove tools, or for later.

Next to Nudge, **Swing: kit** gives the selected pad its own swing (kit =
the PADS Swing) -- a straight hat over swung drums -- and **Swing steps /
8ths / 16ths / 32nds** picks what the swing moves: every second step, or
the off 8ths, 16ths or 32nds.

Beside it, **< Shift** and **Shift >** move the selected pad's row a step
earlier or later (what falls off one end comes round to the other),
**Mirror** plays it last step first, and **Invert** turns its on steps off
and its off steps on. They work over the row's own length; Undo takes
them back.

All of it is saved with the pattern and its bank, copied by **Copy** /
**Paste**, taken back by Undo, and heard the same in **Export WAV**.
**Randomize** estimates the selected pad's density using the active
pattern length. **Generate > Randomize hits with a seed** lets you enter a seed and a
density. Reuse both at the same pattern length to get the same hits.
**Reroll and apply** picks another seed. A roll only adds an Undo entry
when it changes the hits.

### Previewing groove changes

In **Groove**, choose **Preview on the selected pad** or **Preview on every
pad**, then choose a strength. The preview lists each affected step's
timing offset and MIDI velocity before and after. **Apply groove** writes
those edits as one Undo step. Closing the preview leaves the pattern as it was.

### Grid shortcuts

Click a step to focus the grid. **Home/End** jumps to the first or last step
of the pattern. Hold **Shift** to extend the selected range.

**Page Up/Down** moves to the previous or next page, keeping the column
when it exists on the destination page. **Shift** extends the range.

**Escape** clears a selected range and leaves the cursor in place.

**+/-** raises or lowers velocity by 8 on lit steps in the selected range.
With no range, it changes only the current lit step.

## This bar is...

The drum generator asks what the bar is FOR, under the template:

- **Main groove** -- the pattern as the template plays it. Nothing is
  changed, so this is the generator exactly as it always was.
- **Intro - stripped back** -- fewer hits and nothing in the way, so
  something can come in over it.
- **Build - rising** -- busier, with the later bars moving further from
  the first, ending in a fill so the bar after it lands.
- **Turnaround - last bar** -- turns around into the next part.

A role is not a separate kind of generation: it sets Density, Complexity,
Variation and Fill for you and then leaves those controls showing what it
chose, so your next press starts from there instead of from a mystery.

### Held parts

The row of ticks -- Kick, Snare, Hat, Open, Clap, Perc -- says which
parts Generate will leave alone. Tick Kick and the kick you like survives
while everything else is written again. A role with no pad assigned is
greyed out: there is nothing to hold.

## Longer patterns

A bank's pattern can be **1 to 4 bars**. The row above the grid:

- **Bars** sets the length. Going longer starts the new bars as copies of
  the ones you have; going shorter keeps the bars past the end (unheard),
  so going back brings them back.
- **Bar 1-4** shows that bar in the grid (the grid is always one bar).
  **Follow** shows whichever bar is playing.
- **Speed**: **Half time** plays every step as an 8th (the pattern lasts
  twice as long), **Double time** as a 32nd -- the same steps, nothing
  rewritten.
- **Hide empty** takes the pads with no steps out of the grid, so a big kit
  is easy to read. The selected pad always stays.
- **Meter**: 4/4, 3/4, 5/4, 6/8 or 7/8 -- how long a bar of this pattern is.
  Bank and pattern switches, ARRANGE sections, the count-in and Export WAV
  all count its bars (a 3/4 pattern switches every 3 beats). A pattern can
  be up to 64 steps, so 5/4 goes to 3 bars. The bass line and synth part
  stay in 4/4. In 4/4 the page buttons are bars; in other meters they show
  the steps (1-16, 17-32...).
- **Heat** colours the steps by velocity -- teal for soft, red for hard.
- **Row** gives the selected pad's row its own length (1-64 steps;
  **Pattern** = the pattern's). It loops on its own: a 3-step hat row
  against a 16-step pattern drifts and lines up again every 48 steps -- the
  classic polymeter. Each row shows its own playhead, and steps past a
  row's end are drawn dark (they don't play).
- The picker beside **Row** puts the row on its own grid: **1/16T** or
  **1/8T** (triplets) or **1/32**. Its steps then play on that grid -- the
  columns are its own steps, not the 16ths above them (a 1/16T row has 24
  steps in a 16-step bar). Accent, ratchet, flam and locks work as usual.

Each bank keeps its own length and speed. A bank switch still happens on
the next bar of the song, and the new bank starts at its own bar 1.
Generate, Euclid, Chords and Melody write a bar and repeat it over the
pattern; Randomize, Humanize and Flip work over the whole length.

## Pattern slots

Each bank holds **16 patterns** that share its kit -- the **Pattern** row:

- **1-16**: click one to play it. While the beat plays it waits for the
  next bar (**On beat**: the next beat) and shows a **\*** until then; when
  stopped it switches at once. Lit buttons hold steps; gold is the one
  playing. Each pattern keeps its own Bars and Speed.
- **Right-click a pattern** to give it a name and a colour. The button then
  shows the name instead of the number (the number is still in its tooltip,
  and it is what ARRANGE's menus call it), and a section in ARRANGE that plays
  it reads **Verse beat** rather than **P3**. Both are saved with the song and
  go with the bank if you copy or swap it. The pattern that is *playing* keeps
  its own gold highlight, so a colour never hides what is on.
- **Duplicate** copies this pattern to the next empty slot and switches to
  it -- the quick way to start a variation.
- **Fill**: hold it and pattern 16 plays from the next bar; let go and the
  pattern you came from comes back. Keep your fill in 16.
- **Save... / Load...**: your pattern library (Documents > Boom Bap Producer
  Pads > Patterns). Load replaces the pattern you're on; Undo brings it back.
  A pattern remembers which sound each row played (kick, snare, hats...)
  and the key: load it on another kit and each row goes to the pad with
  the same sound -- the kick row to your kick -- and melodic rows move into
  the song's key. Patterns saved before v1.515.0 load as they always did.
- **Bass** and **Synth part**: turn one on and the bass line (or the KEYS
  synth part) switches with the patterns too -- pattern 3 plays bass line 3.
  Turning it on copies the line you have into all 16, so nothing goes quiet;
  then change each one on its own. The numbers are shared by every bank.

Banks (**A**-**D**) are still whole kits; to chain patterns into a song,
use the **ARRANGE** tab (right-click a section > **Pattern**).

## Roll / note-repeat

**Roll** toggle + rate dropdown (1/8, 1/16, 1/32), next to Clear Pattern.
Turn it on, then press and hold any loaded pad — it auto-retriggers at the
selected subdivision for as long as you hold it, free-running from your
DAW's current tempo. Release to stop. While Roll is on, dragging a pad
(the sample-export gesture on the [pad grid](../pads/pad-grid-and-browser.md)) is
disabled to avoid the two gestures colliding.

With Roll on, a pad held on a MIDI controller rolls too, at the velocity
you hit it with -- and pressing harder (aftertouch) plays it louder.

**Roll...** (beside the rate):

- **Latch** -- the roll keeps going after you let go; press the same pad
  again to stop it (another pad takes it over).
- **Triplets** -- the rate in triplets (1/16 becomes 1/16T).
- **Swing** -- every second hit late by the Swing amount.
- **Velocity** -- even, or ramping up or down over a bar.

With Record armed, a roll is recorded into the pattern as ratchets on the
steps it crosses (a 1/32 roll over 16th steps = x2 on each).
