[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# KEYS tab

KEYS has two editors -- pick one with the switch at the top left:

- **Synth part**: a part for the INSTRUMENTS tab's instrument -- chords and
  melodies, 1 to 8, 16 or 32 bars, looping with the transport. See the next section.
- **Pad melody**: the selected pad's own melody, one note per step (the
  rest of this page after the next section).

## Synth part

![KEYS: the synth part](../../../../assets/screen-shots/keys-synth-part.png)

A piano roll for the synth. It plays whenever the transport plays (the
Play button at the top, or your DAW), looping every 1-8, 16 or 32 bars.

**Note names** (beside Move parts) names the notes and keys in both piano
rolls as letters (C4), as **Do re mi** counted from the key (in A minor, A
is do and C is me), or not at all. With the rows tall enough (Zoom), every
row is named. It's remembered for every project.

- **Bars** sets how long it is; **Grid** is where notes land and how far
  they move: 1/4, 1/8, 1/16, 1/32, triplets (1/8T, 1/16T) or Off.
  **Width** spreads the beats out (then scroll sideways); **Zoom** (top
  right) makes the rows taller.
- **Draw**: click to add a note, the same length as the last one you made
  or set; drag right as you click to set its length. Stack notes on the
  same beat for **chords**. Drag a note to move it (hold **Alt** to copy),
  or drag its right edge to resize it. The same **Select** and **Erase**
  tools, **Key**, **Scale** and **Snap to scale** work here too.
- **Double-click** or **right-click** a note to remove it.
- **Keys**: **Delete**, **Up/Down** (transpose; **Shift**: an octave),
  **Alt+Up/Down** changes velocity by 1 (**Shift**: 10).
  **Left/Right** moves one grid step while keeping note ends inside the
  clip. **Alt+Left/Right** resizes by one grid step. **Ctrl+A** selects every note. **Ctrl+Shift+A** adds notes
  matching any selected pitch on this track. **Ctrl+I** inverts the
  selection within the current track. **Ctrl+Shift+I** adds notes with
  the same start as a selected note. **Ctrl+D** duplicates the
  full selection at the next grid-aligned offset that fits after it.
  **Ctrl+Z** (undo), **Ctrl+Y** or
  **Ctrl+Shift+Z** (redo), and **Esc** to clear the selection.
- Changing **Note** in the inspector transposes the selected notes together,
  preserving their pitch intervals.
- **Transform** (since 1.697.0) holds the note tools that used to be a row
  of buttons: Quantize, Humanize, Mirror, Notes (legato, lengths, velocities
  and more), Voicing, Stamp and Note FX. They work as described below.
- **Quantize** moves the selected notes (or all of them) onto the grid. It
  asks **Strength** (how far: 100% right onto the grid, less keeps some
  feel) and **Window** (only notes this close to a grid line move -- lower
  it and notes played off the grid on purpose stay put). Gold outlines show
  where the notes will land. **Apply** moves the notes whose full lengths
  fit at their targets.
  **Clear** removes every note.
- **Chords...** writes a chord progression into the part: root, scale,
  progression, rhythm (one chord a bar, two a bar, or stabs on every
  beat), octave, and sevenths if you want them. It opens in the KEYS key.
- The keyboard on the left plays the synth; the lane underneath sets
  velocity (drag the bars); the bottom row shows and changes the selected
  notes' note, length (in 16th steps), velocity and chance -- and when
  they play: **Always**, **1:2** (the 1st of every 2 times round the
  part), **2:4**, **Fill**, **First**, **Prev** and their opposites (**!**).
- **Recording:** with **Record** armed and the beat playing, notes you
  play on the synth's MIDI channel go into the part where you played them
  (pulled to the 16ths by **Rec... > Quantize strength**).
- **Humanize** moves the selected notes (or all of them) a little early or
  late and a little louder or softer.
- **Mirror...** works on the selected notes (or all of them) and offers
  three: **Invert, around the first note** turns every interval upside down
  while the first note stays put (60, 64, 67 becomes 60, 56, 53);
  **Invert, around the middle of them** turns them over without leaving the
  range they were in (60, 64, 67 becomes 67, 63, 60); **Retrograde** plays
  them back to front -- the note that ended last now starts first, and every
  length is kept. An inversion that would run off the end of the keyboard is
  moved back on as a whole, so the shape never gets flattened. Doing either
  one twice puts the notes back where they started.
- **Notes...** works on the selected notes (or all of them): **Legato**
  holds each note until the next one starts; **Fix overlaps** cuts a note
  where the next one of its pitch begins (and removes doubles); **Length**
  sets them to one grid step, or doubles or halves them; **Velocity**
  makes them rise or fall from soft to loud, evens them out, varies them a
  little, or sets them all to 100 -- and **10% louder**, **10% softer** or
  **scale by...** move them all together, keeping the shape the performance
  had, so the loud notes stay the loud ones.
  **Knife** cuts them in two or chops them into 4 or 8 even pieces;
  **Stretch** makes them twice as long (x2), twice as fast (x1/2), x3/2, or
  into triplets (x2/3), counting from the first one.
- **Notes... > Type chords...**: type a progression -- chord names like
  "C Am F G" or numerals of your key like "I V vi IV" (lower case is
  minor, "bVII" works) -- and it's written into the synth part, a chord a
  bar. Put "|" between bars to fit two or more into one: "Dm7 G7 | Cmaj7".
- **Velocity lane**: with several notes selected, drag one of them and the
  others follow by the same amount (hold **Alt** to scale them instead).
- **Spray** (beside Erase): hold and drag over the synth part to scatter
  notes of your key around the mouse.
- **Note FX...** changes the synth part's notes on their way to the synth
  (live and in exports; the notes here stay as written). **On** and
  **Reset** at the top, then:
  - **Pitch**: Transpose (semitones), Key steps (up or down by notes of the
    key -- a third is two steps), Fit to key (stray notes go to the nearest
    key note), Harmony (a second note above: a 3rd, a 5th, an octave...).
  - **Filter**: the lowest and highest key, the softest and hardest
    velocity, every Nth note, a chance per note, and Mono (one at a time).
  - **Velocity**: Fixed (every note the same; 0 = as played), Curve (soft
    notes up or down), Compress (more even), an Accent every Nth note, and
    Random.
  - **Echo**: Repeats in time with the song at a Rate, each Softer, and
    with a Pitch step each climbs -- an arpeggio from one note.
  - **Repeater**: a held note plays again at a Rate until you let go, with
    a Ramp (louder or softer), a Pitch step ladder, Swing and a Chance.
- **Notes... > Capture what I just played**: the last phrase you played on
  the synth (its MIDI channel or the keys strip), record or not, goes into
  the synth part -- where it fell in the loop if the song was playing, or
  from bar 1. A phrase ends at two bars of silence. Undo takes it back.
- **Notes... > Capture takes**: how much Capture lifts -- **The last phrase**
  (what it has always done), **The last N bars**, or **Everything still kept**.
  **How many bars...** sets the window for the second of those (and switches to
  it), and **What counts as a gap between phrases...** sets the silence the
  first one looks for. Reach for the last-N-bars option when you played
  straight through and left no gap for it to find. Saved with the project.
- **Notes... > Copy / Cut / Paste these notes**: copies the selected notes, or
  every note when nothing is selected. The clipboard is shared across clips and
  tracks, so you can copy a phrase here and paste it into another synth track
  or another song. Paste puts the notes at the playhead while the transport is
  running, or at the clip's start when it is stopped, snapped to the grid.
  Anything that would land past the end of the clip is left out, and it says so
  when nothing fits.
- **Notes... > Show the other synth tracks behind these notes**: the clip's
  other tracks appear faint grey behind the one you are editing, so you can
  write a part against what the others play. Off by default.
- **Notes... > Chase notes** (on): start the song inside a long note and
  it sounds at once, for what's left of it.
- **Notes... > Pitch line**: the selected notes get a **fall** at the end
  (two semitones or an octave), a **scoop** up into them, a **rise** at the
  end, or a **vibrato** (light or wide); **None** takes it off. Only those
  notes bend, not the rest of a chord. A white line on each note shows its
  shape.
- **Follow** keeps the playhead in view while it plays. Hold **Ctrl** and
  turn the mouse wheel to zoom in and out.
- **Notes... > Arpeggiate chords** turns each selected chord into an
  arpeggio over its length -- **up**, **down**, or **up and down** -- a note
  per grid step (set Grid to 1/8 or 1/16 first).
- **Play from the computer keyboard**: click the roll, then **A W S E D F
  T G Y H U J K O L** play the synth like a keyboard from C; **Z** and **X**
  move an octave down and up.
- **Ghosts** lets you show the other melodic part, the bass line, both,
  or neither. The parts appear faintly behind the editable notes.
  **Colour** colours the active notes by loudness or by pitch.
- The **CC lane** (under the velocity lane): drag to draw the **Mod**
  wheel or **Slide** over time -- each value holds until the next; Alt or
  right-click removes a point. Send it somewhere in SYNTH's mod matrix
  (source Mod Wheel or Slide). **Notes... > Clear the CC lane** empties it.
- **Glide** (with notes selected): those notes slide into their pitch from
  the note before -- a slide mark shows on them.
- **Chord** (with pad melody notes selected): each plays a **triad**, a
  **seventh** or a **power** chord on its note, built in the key. The
  chord's other notes show lighter above it.
- **Free voicing**: in the pad melody, **Alt+click** above or below a note
  (in its columns) to add that note to the step -- any note from an octave
  below to two octaves above; Alt+click it again to take it away. The
  Chord menu then shows **Free**; picking a chord type there replaces it.
- **Phrase** (a keyboard mode, under the keys): hold a key and the synth
  part plays from its start, moved to that key (C4 plays it as written) --
  a riff on every key, with or without the transport.
- **Chords from a sample**: on the PADS tab, in Note Map, **Chords** reads
  the sample's chords (one a beat) into the synth part.
- **Arp...** (in the pad melody) arpeggiates the synth part's chords onto
  the selected pad -- up, down or up and down, in 16ths or 8ths.
- **To pad melody...** (by the PIANO ROLL title) puts the synth part on
  the selected pad, one note a 16th (a chord keeps its top note); in the
  pad melody, **To synth part** does the reverse.
- **Stamp...** shows your key's seven chords as buttons (named as they'll
  sound). Pick a size and a length, then click chords in order: each one
  goes in after the last, so a few clicks write a progression. When the
  part is full the next one goes back to the start.
- The **chord lane**, under the bar numbers, shows each chord of the synth
  part as a named block lasting until the next one. Click a block to select
  that chord's notes (shift-click adds), then use Voicing... on it.
- Each chord in the synth part is **named** just above its top note -- C,
  Am7, Gsus4, and inversions as C/E (the bottom note after the slash).
- **Voicing...** works on the selected chords (notes that start together):
  **Invert up** / **Invert down** move the lowest note up an octave or the
  highest down one, **Spread** opens the chord out, **Close** packs it into
  an octave, and **Strum up** / **Strum down** start its notes a 32nd apart
  like a guitar (**Unstrum** lines them up again). Under **Reharmonise**:
  swap each for the chord **a third down** (C becomes Am) or **a third up**
  (C becomes Em) in your key, **simplify to triads**, or **make them
  sevenths**.
- **Step in:** turn it on and each note you play goes in at the cursor, a
  16th long; let go and the cursor moves on a 16th (play a chord and it
  goes in together). The button shows the step it writes next.
- **MIDI > Import MIDI...** (or drop a .mid file) brings every note of a
  MIDI file in, up to 8 bars; **MIDI > Export MIDI...** and the drag handle
  next to the MIDI button take the part out to your DAW.
- The sound is the INSTRUMENTS tab's: pick a preset there. **Export WAV**
  includes the part.

## Pad melody

![KEYS: a pad's melody](../../../../assets/screen-shots/keys-pad-melody.png)

A vertical piano keyboard on the left plus a step x pitch grid (as long as
the pattern -- up to 4 bars, see SEQ's **Bars**) (the
piano roll) on the right, both scrolling together. This always plays and
edits whichever pad is currently selected on the PADS tab — it's not a
separate instrument, it's a melodic/chromatic way to play and sequence that
same pad's sample.

The grid fills the whole panel: the steps stretch to its width, and at
the left end of **Zoom** every row fits its height (slide right for taller
rows, then scroll). The beat numbers run along the top, and each note's
velocity shows in the lane underneath.

- **Click or drag along the keyboard strip** to audition the selected pad
  at different pitches. The highlighted row is MIDI note 60 (middle C) —
  that's the pad's own natural pitch (its Tune/Fine settings), with every
  row above or below shifting by a semitone (±36 semitones total -- three
  octaves each way).
- **Three tools** (top left):
  - **Draw**: click an empty spot to place a note (drag right in the same
    move to make it longer). Drag a note to move it, drag its right edge to
    resize it. Hold **Alt** (or **Ctrl**) while dragging to copy instead.
  - **Select**: drag a box around notes to select them (**Shift** adds to
    the selection), then drag them to move or copy them together.
  - **Erase**: click or drag over notes to remove them.
- **Removing a note**: double-click it or right-click it, with any tool.
- **Keys** (after clicking the grid): **Delete** removes the selected
  notes, **Up/Down** transposes them (**Shift**: an octave), **Left/Right**
  moves them a step, **Ctrl+A** selects every note, **Esc** clears the
  selection.
- **Key** and **Scale**: the scale's rows are shaded lighter and the key's
  own note is tinted, so it's easy to stay in key. Scales: Major, Minor,
  Harmonic Minor, Dorian, Phrygian, Lydian, Mixolydian, Pentatonic Major
  and Minor, Blues, Melodic Minor, Locrian, Phrygian Dominant, Double
  Harmonic, Hungarian Minor, Whole Tone, Diminished, Hirajoshi, Major Blues,
  and **Custom** -- **Notes...** picks its notes; **None** shows the piano's
  white and black keys.
  **Snap to scale** makes new and moved notes land on the scale's notes
  (on BASS too). Your project remembers all of it.
  This key is the whole project's: BASS shades it, and a pad's **Key Snap**
  rounds its Tune onto it.
- **Fold** shows only the scale's notes in the synth part's roll -- every
  row a note that fits.
- **Move parts**: with it on, changing the key or scale moves the synth
  part and the bass line into the new key (Undo takes it back).
- **Velocity lane**: drag up or down over a note's bar to set how hard it
  plays; drag across several bars to draw a shape.
- **Selected note** (bottom row): the note, its length, velocity and
  chance (how likely it is to play each time round) of the selected note.
  Change one and every selected note gets it.
- Notes stop (with a short fade, not a hard click) once they reach their
  length, rather than always playing the pad's full sample. Louder notes
  look brighter, less likely ones fainter.
- One note per step: this edits the pad's own step pattern. For chords
  and longer parts, use the **Synth part** (above).
- The playhead highlights the current step in sync with the regular step
  sequencer — this is the *same* pattern data, just a pitch-and-length-aware
  view of it. Anything you place here also shows as "on" in the plain
  [step sequencer](../step-sequencer/step-sequencer-and-roll.md), and vice versa.
- **MIDI > Export MIDI...** — saves the selected pad's pattern as a standard
  `.mid` file, so you can drag it into your DAW's own piano roll/playlist.
- **MIDI > Import MIDI...** (or just drag a `.mid` file onto the panel) —
  loads a `.mid` file's notes onto the selected pad's pattern, replacing
  whatever was there. Reads the file's own tempo resolution, so patterns
  exported from other software should import correctly too.
- **Chords...** generates a chord progression across several pads at
  once — different from everything else on this tab, which edits one
  pad's pattern at a time.

  ```mermaid
  flowchart TD
      A["Load the SAME sustained\nsample onto several pads\n(these become your 'voice pads')"] --> B["Click Chords..."]
      B --> C["Check which pads are voice pads,\npick a root note, scale, and progression"]
      C --> D["Click Generate"]
      D --> E["Each voice pad gets one note\nof the chord —\nplaying together, they sound as a chord"]
  ```

  - **Rhythm** decides where the chords land. **On the beats** is one chord
    per beat held until the next, which is what Pads always wrote.
    **Pushed** lands each chord a 16th before its beat — that lean forward
    is most of what a comp sounds like. **Stabs** are short with the space
    left open. **Two chords, held** plays two of the four across the bar,
    and **Charleston** plays the 1 and the and of 2 and then nothing. Hover
    the choice to read what it does; where a rhythm plays only two of your
    four chords, it says so.
  - The first chord of a bar is never pushed: there is no earlier bar for it
    to lean out of.

  - This needs pads with the **same sustained sample already loaded** —
    the button doesn't load anything for you, it only writes pitch/timing
    into pads you've already prepared.
  - More voice pads than a triad has notes (3) doesn't repeat a pitch —
    extra voices add the same notes an octave higher instead, so a
    5-voice chord still sounds like real harmony, not doubling.
  - Generate **replaces** each checked pad's whole pattern (not a merge)
    — same one-undo-snapshot safety net as every other generator here.
  - Favorited pads are protected here too.
  - **Use Pad's Key** reads the lowest-numbered checked pad's detected
    key (shown on its SEQ/PADS tab sample info once loaded) and fills in
    Root/Scale for you — only works if that pad's sample has a detectable
    tonal key; the button is just a shortcut, still editable afterward.
  - **Export as .mid...** (inside the same popup) saves whichever
    checked pads' patterns as one MIDI file — works even before you've
    clicked Generate, so you can export a chord you built by hand too.

### What the generators write

Every note Pads generates now comes out played rather than typed. Velocity
follows where the note sits in the bar — the downbeat strongest, the
backbeat leaned on, the sixteenths between them ghosted — and the line
sits a touch behind the beat, with the lead leaning further back than the
chords under it so the two sound like two players rather than one late take.
A strong note holds through the sixteenth after it where there is room.

The melody generator has four controls for this:

- **Feel** — how played the line is. At 0 every note is identical, exactly
  what Pads wrote before this; at 100 the spread is at its widest. The
  downbeat never wanders whatever you set, because a bar whose first note
  lands somewhere different each time sounds broken, not human.
- **Bars** — how long the phrase is. **Fill the pattern** writes a real
  phrase across the bars your pattern holds: call, answer, call again,
  turnaround. The answer keeps the call's rhythm with its shape turned over,
  "call again" moves a single note so the repeat is not identical, and the
  turnaround walks home over its last beat. **1 bar, repeated** writes one
  bar and copies it, which is what it used to do.
- **Phrase it** — notes fall where a player would put them. The downbeat
  always plays, quarters nearly always do, and the sixteenths between are
  the first to be left out. Off spreads them evenly across all sixteen
  steps.
- **Resolve notes outside the chord** — a note that is not in the chord
  moves one step into it rather than hanging there. Needs **Chord-aware**,
  since without a progression there is no chord to resolve into.

The **seed** box next to Generate brings a line back: write the number Pads
reports under it and you get the same melody again, dynamics included. Leave
it empty and Pads picks one and tells you what it was.

Swing and these dynamics do not fight: where the pattern is already swung,
the off-beat notes are not moved a second time.

- **Melody...** generates a melody on the currently selected pad —
  unlike Chords, this only ever touches one pad. **Shape** sets how the
  line moves over the bar: **Wander**, **Rise**, **Fall**, **Arch**, **Dip**,
  or **Motif** (a one-beat idea moved up the bar). **Range** keeps it
  within one or two octaves, **Leaps** limits how far it jumps, **Notes**
  how many 16ths play; **End on the root** lands the last note home, and
  **Answer the first half** makes the bar a call and its response.
  **Write a counter-melody** puts a second line on this pad under the pad
  you pick in **Counter to**: in harmony on its beats, moving the other
  way, with passing notes where it rests.

  ```mermaid
  flowchart TD
      A["Click Melody..."] --> B["Pick a root note and scale"]
      B --> C["Optionally check Chord-aware\nand pick a progression"]
      C --> D["Click Generate"]
      D --> E["A scale-constrained random-walk\nmelody is written onto the selected pad"]
  ```

  - The melody's pitch drifts up and down within your chosen scale
    rather than jumping randomly — a more musical result than pure
    randomization.
  - **Use Pad's Key** fills in Root/Scale from this pad's own detected
    key, same as the Chords popup's button above — disabled if this pad
    has no detected key.
  - **Chord-aware** (checkbox) makes the melody outline a chord
    progression's notes on each beat instead of freely wandering the
    scale — pick the same progression you used in the Chords popup to
    get a melody that fits the chords you already wrote. Off by default.
  - Generate **replaces** the pad's whole pattern, same one-undo-
    snapshot safety net as every other generator here. Favorited pads
    are protected.

- **Generate...** is the one-stop version of Chords/Melody above — pick a
  **Genre**, then a **Type**: **Full** (Root/Scale/Mode/Length, writing
  chords, melody, or both together) or **Rhythm** (Kick/Snare/Closed Hat/
  Open Hat role assignment, the same drum-generation idea as the [SEQ
  tab](../step-sequencer/step-sequencer-and-roll.md)'s own Generate...,
  reached from here too). **Mode** (Full type only) picks Chords, Melody,
  or Both — Chords needs voice pads checked the same way the Chords popup
  does, Melody needs a target pad picked from a dropdown.

  ```mermaid
  flowchart TD
      A["Click Generate..."] --> B["Pick Genre, Type, and\n(for Full) Root/Scale/Mode"]
      B --> C["Pick Length: 1 Bar or 4 Bars"]
      C --> D["Click Generate"]
      D -- "1 Bar" --> E["Previews on the grid\n(teal outline) -- nothing is\nwritten yet"]
      D -- "4 Bars" --> F["Writes immediately into\npatterns 1-4 of this bank and\nsets up an Arrangement to\nplay them in order"]
      E --> G["Click Commit to write it for real,\nor generate again to replace\nthe pending preview"]
  ```

  - **1 Bar** only previews — nothing is written to the live pattern until
    you click the **Commit** button (next to Generate...) that lights up
    once a preview is ready. Generating again before committing just
    replaces the pending preview, no separate discard step needed.
  - **4 Bars** writes right away into **patterns 1-4** of the bank you're
    on (see SEQ's pattern slots -- your kit and the other banks stay as
    they are) and arranges them in sequence. There's no preview step for
    this size, since it's already a whole song section. If any of patterns
    1-4 already has steps, you'll get a one-time confirm prompt first.
  - Favorited pads are protected here too, same as every other generator.

## Slices of one pad

Set the keyboard strip's **Mode** to **Slices: 16 equal** or **Slices: at
transients** to play the selected pad in pieces: each key plays one slice,
from note 60 (C3) up, and stops at the slice's end. The slices stay on the
one pad -- nothing is cut onto other pads -- so its sound, effects and
choke group all apply. Pick another pad and the keys follow it.

From your DAW, send the notes on **MIDI channel 6**: note 60 is the first
slice. In FL Studio, give the plugin's piano roll channel 6. If you haven't
switched the keyboard to a Slices mode since opening the project, those
notes play 16 equal slices of the selected pad.

