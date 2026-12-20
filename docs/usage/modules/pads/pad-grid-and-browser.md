[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# The pad grid & sample browser

![The PADS tab](../../../../assets/screen-shots/pads-tab.png)

This is the main PADS view: sample browser on the left, the 4x4 pad grid in
the middle, and the waveform/DSP column on the right, with the performance
controls along the bottom and the keyboard under everything.

## Sample browser

Top-left panel.

- **Choose Folder...** — point the browser at your own sample library.
  Remembered across sessions.
- **BPM, key and length** show at the right of each file DISCOVER has
  analysed (its library -- see the DISCOVER tab).
- **Search** box — filters the visible tree by filename (case-insensitive
  substring match). Folders you already had open keep showing what they
  last scanned until you collapse and reopen them; newly opened folders
  always reflect the current search.
- **Preview** — when ticked, clicking a file plays it. The small slider
  next to it sets how loud previews play (DISCOVER's too); it's saved with
  the project.
- **Fit** (next to Recent) — when ticked, a loop you put on a pad plays
  at your song's tempo (time-stretched, so the pitch holds) and in its
  key (the one set on KEYS). One-shots stay as they are.
- **Double-click a file** to load it onto whichever pad is currently
  selected.
- **Drag a file onto a pad** to load it there (Windows Explorer and your
  DAW's own browser work too -- see below).

### Dropping files anywhere

To check the destination first, right-click an audio file in the browser
and open **Preview pad assignment**. The submenu names the bank and pad,
and shows what will be replaced if the pad is occupied. Audition the file
there or choose **Assign sample** or **Replace sample**. This action targets
a single pad, including when assigning a REX file.
**Browse and audition nearby samples** opens a waveform preview with
Previous and Next. Those buttons audition the adjacent file in the folder.
The pad changes only when you confirm, and the swap keeps its sound settings.

Drag audio or video from Windows Explorer (or your DAW's browser) onto:

- **a pad** — loads it onto that pad; a **REX loop** (.rx2, .rex, .rcy)
  is cut at its own slices onto that pad and the empty pads after it, and
  the pattern gets a step for each slice, so it plays the loop back -- move
  the steps to rearrange it;
- **the Sample Editor** — loads it onto the pad it's showing;
- **the deck** (TURNTABLE) or the **bass lane** — loads it there;
- **the DISCOVER crate** — adds it (a folder adds its audio and video);
- **anywhere else** — a menu asks what to do with it: load it onto the
  selected pad, onto the next empty pad (several files: onto empty pads in
  order), send it to the deck, add it to the DISCOVER crate, or **match the
  project tempo to it** (sets the tempo from the file's detected BPM).

A file whose name does not say what it is -- the wrong extension, or none
at all -- can still be dropped: what matters is what the file actually
turns out to be when it is read. Browsing your sample folders still
goes by extension, which is what keeps a big library quick to list.

## The pad grid

**Kit > Kit macros** opens Volume, Pan, Tune, and Decay controls. They
affect the pads together, can be automated or MIDI-learned, and keep each
pad's own settings.

16 pads. By default they're laid out bottom-left to top-right (pad 1
bottom-left, pad 16 top-right), matching how many hardware pad
controllers number their physical pads — so the pad you see selected is
the pad you actually hit. Click **Hardware Layout** in the toolbar to
switch back to plain top-left-to-bottom-right reading order.
Either way, the underlying MIDI note mapping is unchanged (notes 36–51
always trigger pads 1–16 in the same order) — this only affects which
grid cell each pad's box is drawn in.

Each pad plays one sample, one-shot (it always plays from the
start of its region; triggering it again while it's still playing cuts the
previous hit and restarts — different pads never cut each other off,
unless **Mono** mode is on — see [The toolbar](../toolbar/toolbar-and-presets.md)).

- **Save as a REX loop (.rx2)...** (right-click a pad) -- the pads chopped
  from the same sample become one REX loop, a slice per pad, at the song's
  tempo. A pad that isn't chopped is cut at its hits.
- **Tuner** (the top of a pad's right-click menu) -- the sample's note and
  how many cents off it is; tune it with the pad's Tune knob. Below it,
  **Set the song's tempo to this pad's** BPM (standalone).
- **Chop lanes** (right-click a sliced pad > **Chop lanes...**) -- paint
  a value for each chop straight over the waveform. The window shows the
  sample the pad was sliced from, each chop as a column (with its pad
  number); pick a lane and drag across the columns. Letting go plays the
  last chop you painted.

  | Lane | What a chop gets |
  |---|---|
  | **Volume** / **Pan** | Its level and place. |
  | **Pitch** | Up or down, -12 to +12 semitones. |
  | **Reverse** | Top half plays it backwards. |
  | **Stutter** | Its start played 2, 3, 4, 6 or 8 times, in the chop's own length. |
  | **Filter** | The cutoff (top = open), with the filter picked next to the lane: Low-Pass, Low-Pass 24, Band-Pass, High-Pass, Notch or Comb. |
  | **Delay** / **Reverb** | How much goes to the shared delay (a dotted 1/8 at the tempo, bouncing left and right) or reverb. |

  **Random** fills the lane with musical values (pitch mostly on 0, 5, 7
  and 12), **Repeat** copies the chops up to the last one you painted over
  the rest (paint 1-4, then Repeat), **Clear** puts the lane back to
  normal. Each stroke or button is one **Undo**.

  Each chop is a pad, so what you paint is that pad's own setting: it
  plays wherever the chop does -- hit, SEQ, the keyboard, exports -- and
  shows on the pad's own controls. (A lock on a SEQ step only changes that
  one step.) Stutter suits one-shots; a looping pad ignores it.
- **Drum synth** (right-click a pad > **Drum synth...**) -- make a drum
  from scratch instead of loading one: **Kick**, **808**, **Snare**,
  **Closed hat**, **Open hat**, **Clap**, **Rim**, **Tom** or **Cowbell**,
  shaped by five knobs:

  | Knob | What it does |
  |---|---|
  | **Tune** | Up or down a semitone at a time (a kick at +12 is an octave higher). |
  | **Decay** | How long it rings -- a tight hat or an open one, a short kick or a long 808. |
  | **Tone** | Darker or brighter: the click on a kick, the sizzle on a snare or hat. |
  | **Punch** | The attack: how far a kick's pitch drops, a snare's snap, how spread a clap's slaps are. |
  | **Drive** | Saturation: louder, rounder, then gritty. |

  Every change plays the new drum. On an empty pad it starts with a kick;
  on a pad that already has a sound, the first change replaces it (one
  **Undo** brings the old sound back). The drum is saved as a WAV in
  **Music > Boom Bap Captures > Drum Synth**, so it plays like any sample --
  in SEQ, with the crush and stretch modes, in exports and kit exports --
  and opening **Drum synth...** again shows its knobs where you left them.
- **Drag a pad into your DAW.** Drag a loaded pad (without Shift) onto a
  track and its sound -- the trimmed region -- lands there as a WAV named
  after the pad ("Pad 3 - Kick.wav"), kept in **Music > Boom Bap Drag
  Out**. Shift+drag (or Alt+drag) swaps two pads instead.
- **< and >: try the next sample.** Hover a loaded pad and arrows appear
  on its left and right edges. **>** loads the next sound in the same
  folder as the pad's sample, **<** the one before (in the order Explorer
  lists them, going round at the end). The pad keeps its settings --
  pitch, filter, envelope, effects -- so you hear each kick through the
  same chain. If nothing is playing, the new sound plays once; while a
  beat plays, you hear it in the pattern instead. The same two are in the
  pad's right-click menu.
- While a pad plays, a **gold line** moves across its waveform to show how
  far through the sound it is.
- **Full Level** (next to Key Pads) — every pad you play hits at full
  velocity, however hard you hit it. The steps of a pattern keep their own.
- **Velocity curve** (right-click a pad) — how that pad answers how hard you
  play: **Linear**, **Soft** (gentle hits come through louder) or **Hard**
  (only real hits get the top).
- **16 Levels from this pad** (right-click a pad) — pads 1-16 all play
  that one sound: **By velocity** (pad 1 the softest, pad 16 full) or **By
  tune** (pad 1 as it is, a semitone up each pad). **Off** in the same menu.
- **Pad 1's MIDI note** (right-click a pad) — the note pad 1 answers to,
  the others following: C0, C1 (36, the usual), C2 or C3. MIDI Out and the
  pattern's MIDI export use the same notes.
- **DAW output** (right-click a pad) — which of the plugin's 16 outputs the
  pad goes to in your DAW: **Its own** (pads 1-16 have one each; the others
  go to the main mix) or **Out 1**-**Out 16**. Several pads can share one.
  The output has to be switched on in your DAW's routing.
- **Pressure (aftertouch)** (right-click a pad) — on a controller that
  sends it, pressing into a held pad changes **Its volume** or opens **Its
  filter**. Until you press, the pad sounds as it always does.
- **MIDI channel** (right-click a pad) — **Any** (as usual) or one channel,
  and then the pad answers its note only there.
- **Key Pads** (next to Hardware Layout) — play the pads from your
  computer keyboard. The keys are laid out like the pads on screen:

  | Hardware Layout on | Hardware Layout off |
  |---|---|
  | `1 2 3 4` = pads 13-16 | `1 2 3 4` = pads 1-4 |
  | `Q W E R` = pads 9-12 | `Q W E R` = pads 5-8 |
  | `A S D F` = pads 5-8 | `A S D F` = pads 9-12 |
  | `Z X C V` = pads 1-4 | `Z X C V` = pads 13-16 |

  Hold **Shift** to play softer. On a bigger grid the keys cover the
  first 16 pads' corner of it. It works on every tab except TURNTABLE
  (whose letters chop the record), so you can play pads while you're on
  SEQ, KEYS, SYNTH and the rest. While Key Pads is on, **E** plays a pad
  instead of resizing the Sample Editor (use its Expand button), and
  typing in a text box still types. It's remembered for next time.
- **Keyboard and screen readers.** **Tab** moves through the controls;
  on a pad, **Space** or **Return** plays it and **Shift+F10** opens its
  menu. Screen readers (Narrator, NVDA) read each pad as "Pad 3: <its
  sample>", and each knob, fader and dropdown by its name ("Cutoff",
  "Pad 3 volume", "Grid size").
- **Click an empty pad** — opens a file chooser to load a sample onto it.
- **Click a loaded pad** — selects it (highlights gold) and triggers it
  (flashes, and glows orange while the sample is still playing).
- **Quick Stop** — a small stop icon appears in the top-left corner of any
  pad that's currently playing (it takes over the Choke Group letter
  badge's spot, which comes back once playback stops). Click it to cut
  the pad off right away instead of waiting for a long sample to finish.
- **Drag an audio file onto any pad** — loads it directly, from Windows
  Explorer or your DAW's own sample browser if it supports OS-level
  drag-and-drop.
- **Drag a loaded pad's sample out** (past a small threshold) — exports its
  current region to a temp WAV and starts a real file drag: drop it onto
  another pad to copy the sample there, or drop it into your DAW's own
  browser/playlist to pull it out of the plugin entirely.
- **Swap the sound, keep the settings** — right-click a pad you have already
  set up and choose **Swap the sound, keep the settings…** to put a different
  sample under it. Its name, trim and level stay exactly as they were, and so
  do its effects, layers and pattern; only what it plays changes. Loading a
  sample the ordinary way still starts the pad fresh, which is what you want
  when the pad is becoming a different sound rather than the same part played
  by a different sample. If the new sound is shorter than your trim, the trim
  shrinks to fit it. If your trim starts past the end of the new sound, or
  what is left of it would be shorter than a millisecond, the pad plays the
  whole new sound instead — a swap never leaves a pad loaded but silent.
  You can also swap from the browser: right-click a clip in DISCOVER's crate
  and choose **Swap onto the selected pad, keeping its settings**. That route
  ignores the clip's own In and Out points on purpose, because the pad's trim
  is exactly what the swap is keeping.
- **Right-click any pad** — Load Sample… / Clear / Rename… / Swap the sound, keep the settings…, **Send to the
  deck** (to chop it again on the TURNTABLE tab, as it is or as it sounds --
  see [Chop a pad again](../turntable/turntable-tab.md#chop-a-pad-again)), plus Choke
  Group, **Layers** (see below), Color, and eight **Insert FX** submenus (Insert FX 1-8 -- up to
  8 effects in series on that pad; the MIXER strip shows the first five, the
  rest live here). Each slot can hold Chorus, Flanger,
  Phaser, Transient Designer, Harmonic Exciter, Stereo Doubler, Reverb,
  Delay, one of 3 Saturation flavors (Tube, Transformer, Console), or
  Formant Shift, a **Ring Mod** (Freq and Mix: bell-like, metallic tones), a **Compressor** (Threshold, Ratio, Makeup), a **Lo-fi Box** (Bits, Rate, Mix), a **Tremolo** (in time with the song: Rate 1/2-1/32, Depth, Shape), a **Tape Stop** (Stop past halfway slows the sound to a halt over Time -- map Stop to a macro or MIDI button to throw it), a **Gate** (Threshold, Release, Range: the room off a snare, the hiss between hits), an **Era** (one knob from newer to older -- fewer bits, a lower rate, the top and bottom rolled off, wow, hiss and crackle -- and a Mix), a **Scratch** (the sound winds back and forth like a record under a hand, in time with the song -- Depth, Length 1/16 to 4 bars, Mix; it follows the pad's drawn Shape on the Mod page if you've drawn one), a **Frequency Shifter** (Shift in Hz and Mix: metallic, bell-like, or a slow swirl at small shifts), a **Multi-Tap Delay** (four echoes in time with the song, spread left and right: Rate, Feedback, Mix), an **Auto-Pan** (side to side in time with the song: Rate, Depth, Shape), a **De-esser** (tames harsh "s" sounds: Freq, Threshold, Range), a **Bucket-Brigade Delay** (an old analogue-style delay: Time, Feedback, and Age -- longer and older is darker, grainier and wobblier) and a **Maximiser** (one knob louder, never past the Ceiling; Character: punchy, warm, bright or loud), a **Vintage Reverb** (early digital programs -- hall, plate, room, a gated snare reverb, a reverse reverb -- and a Vintage knob for their grainy converter), an **Endless Reverb** (turn Freeze up while a sound rings and it hangs there; Duck keeps the tail down while the sound plays) and a **Level Rider** (evens a vocal or loop out phrase by phrase toward a Target level, within a Range), a **Noise Reduction** (play a quiet bit and turn Learn up and back down, then it turns that hiss down by Reduction; Hum removes 50 or 60 Hz mains hum; it delays the pad by about 23 ms), a **Transient Shaper** (Attack and Sustain boosted or cut on their own, up to 12 dB each, with Speed setting how quickly it reads the hit: more crack on a snare, less of the room behind it), an **Expander** (the Gate's opposite number -- instead of shutting the quiet parts off at a line it leans on them by a Ratio, so a loop keeps breathing while the hiss between hits drops away; Threshold, Ratio up to 8:1 and Release, and it never pushes anything more than 60 dB down), a **Multiband Dynamics** (three bands compressed on their own, split at 200 Hz and 2 kHz, so a loud kick cannot duck the hats and the vocal with it the way one wideband compressor does; Threshold, Ratio and Makeup apply to all three), a **Reverse Delay** (the sound taken in blocks of Time and each one handed back the other way round, so a repeat arrives backwards; Feedback flips it again every pass, Mix blends it in), a **Pitch Delay** (every repeat lands Pitch semitones from the one before it, up to an octave either way, so a single hit climbs or falls as it fades; Time sets the gap, Feedback how many repeats), a **Spectral Freeze** (play a sound and turn up Hold to sustain a full stereo window; the input passes through while the effect gathers that window. Smear moves the freeze from a still chord towards a cloud, and Mix blends it with the live input), **Band Delay** (three bands echoing at their own times -- Time sets the middle, Tilt spreads them so the lows can answer late while the highs answer early, or the other way round), **Resonator** (a tuned body the sound rings through: noise comes out as a pitch, a drum comes out with something behind it -- Note sets the pitch, Decay how long it rings), **Diffusion** (a hit smeared into a wash with no tail added behind it -- Size, Amount and Mix), **True Peak Limiter** (a ceiling that holds between the samples as well as on them, which is where a file that measured fine still clips once it is encoded -- Ceiling, Release and Drive), **Shimmer Reverb** (a room whose tail climbs an octave every time round, so a held chord turns into a choir above itself -- Decay and Shimmer), **Split Decay Reverb** (a hall where the low tail and the high tail ring for different lengths: lows ringing on under a top that dies back, or the reverse -- Decay, Bass and Mix), and under them **Bypass** (the effect off, its settings kept), **Hear only
  this one** (the other loaded slots switched off so you can tell what this one
  is doing; pick it again and they all come back on, including any you had
  bypassed yourself), **Move earlier / later in the chain** (and, in the pad menu, **Insert chains**: save a pad's eight effects under a name, or put a saved set on this pad or every selected one) (and **Inserts in parallel**: every effect works on the pad's dry sound and they're mixed together, instead of one feeding the next) (the slots run 1 to 8; moving one keeps its settings) and **Parallel compression (preset)** -- the Compressor squashing hard, mixed in at half, for thicker drums that still hit -- a **Shape Filter** (a filter that opens and shuts in time with the song
  along a shape you draw), or an **EQ** (with **Edit EQ...**, see the [MIXER tab](../mixer/mixer-tab.md#the-eq)) ("None" is the default — sounds exactly like it always
  did). Every slot but EQ also gets an "Edit Knobs…" option in that same submenu for adjusting their parameters (Size/Damping/Mix,
  Time/Feedback/Mix, Drive, or Shift).
- **Copy pad** / **Paste pad here** (right-click menu) — copy one pad, then
  right-click another and paste **All of it**, the **Sample only**, the
  **Settings only** (its sound: level, filter, envelope, tune, crush,
  inserts, modulation) or the **Pattern only** (its steps). Mute, solo,
  colour and layers stay as they were. A paste takes what the copied pad
  holds at that moment, and Undo takes it back.
- **Name and colour pads by sound** (right-click menu) — listens to every
  loaded pad and colours it for what it sounds like: kick red, snare
  orange, hats yellow, perc green, loop blue, bass purple. A pad you
  haven't named gets the name too ("Kick", "Open Hat"...). It's a guess
  from the sound -- recolour or rename any it gets wrong; Undo takes it
  all back.
- **Tune its root note to C** (right-click menu, on a loaded pad) — finds
  the note the sound plays at (an 808 in G, say) and sets the pad's Tune
  and Fine so it plays as a C. Playing the pad chromatically from KEYS is
  then in tune. A sound with no clear note (a hat, noise) is left alone.
  Undo takes it back.
- **Key Shift Pad** (right-click menu, on a loaded pad) — spreads that
  pad's sample across your other empty pads, each one a semitone higher
  than the last. Turns one chop into a playable chromatic instrument
  across the grid, without needing the KEYS tab.
- **Layers** (right-click menu) — makes this pad play one of several
  pads each time it's hit. That's how you get drums that don't sound
  machine-gunned, and hits that change character with how hard you play.
  Load the variations onto pads next to each other, right-click the first
  one and pick:
  - **Velocity layers:** soft hits play the first pad, harder hits the
    next ones, the hardest hits the last one. Load them softest first.
  - **Round robin:** each hit plays the next pad in turn.
  - **Random:** each hit plays one of them at random, never the same one
    twice in a row.
  - **Stack (all at once):** each hit plays all of them together, each at
    its own level -- a kick with a sub under it, a chord from single
    notes, or a sample's stems (STEMS > **To pad layers** builds one).

  Then choose how many pads (this pad and up to 7 after it). If you've
  batch-selected pads (Ctrl+click), you can also build the group from those.
  The pad you right-clicked shows **VEL**, **RR**, **RND** or **STK** and the count
  in its corner; the others show **in N** (the pad that plays them). They
  all stay normal pads with their own chop, envelope and effects, and you
  can still play or program them on their own. Program the pattern on the
  first pad and the variations happen by themselves, in the bounce too.
  **Off** undoes it. A pad can only be in one group.
- **Key zones** (right-click > Layers) -- several pads become **one
  instrument across the keyboard**. Each pad holds a note of the
  instrument (a piano's C3, C4, C5...), named in its file name
  ("Piano_C3.wav", "Rhodes F#4.wav"). Load them on pads side by side,
  right-click the first and pick **Key zones > Pads 1-4** (up to 16 pads).
  Then select that first pad and play the keyboard, the KEYS piano roll or
  MIDI channel 2: every note plays the nearest recorded note, tuned from
  there -- so a C sounds like the C sample and an F like the nearest one,
  not one sample stretched across five octaves. The pad shows **KEYS**.
  If a pad's file has no note in its name, it says which.
  - Quickest way in: **Kit... > Import > Folder as one instrument** puts a
    whole folder of named notes onto empty pads and sets this up for you.
  - The INSTRUMENTS tab's **To Pads... > One per octave** makes one too.
  - Notes in names count middle C as **C4** (60). A pack that calls it C3
    just sits an octave higher -- play it an octave down.
  - **Articulations** (right-click the first pad > Layers > Articulations):
    load each articulation of an instrument (sustain, staccato, pizzicato...)
    as its own key zones, then on the first one pick which of them plays on
    keys **C#1**, **D1** and **D#1** (**C1** is itself). Press those keys
    while you play to switch. Or let the playing choose, in the same menu:
    **Legato** (a note played while another is held uses C#1's) or
    **Velocity** (hard notes C#1's, soft ones D1's).
- **Layer the synth under it** (right-click a pad) -- the SYNTH's sound
  goes on an empty pad and is stacked with this one, so every hit plays
  your sample and the synth together. Balance them with the two pads'
  Volume, or put both on one PERFORM macro.
- **Blend the layers (morph)** (right-click > Layers, on a Velocity layers
  or Key zones pad) -- instead of jumping from one layer to the next, the
  layers **crossfade**: in between two of them you hear both, mixed so the
  level stays even. The pad's corner tag gets a **~**. Pick what moves the
  blend:
  - **Blend by velocity** -- how hard you hit sets the mix: soft hits the
    first pad, hard hits the last, and everything in between a smooth mix
    of the two nearest. No more sudden jump at a velocity boundary.
  - **Blend by the mod wheel (CC1)** or **by expression (CC11)** -- the
    mix moves **while the note holds**: push the wheel up and a held
    string or horn note grows from soft to loud. Wheel down plays the
    first pad, up the last; expression starts at full.
  - **Blend by an LFO** -- the mix sweeps back and forth by itself from
    each hit. **Mix / centre** sets where it sweeps around, **LFO rate**
    how fast (0.25-8 Hz) and **LFO depth** how far.
  - **Blend at a fixed mix** -- two sounds stacked at the **Mix** you pick
    (0% the first, 100% the last): a kick with a little of another kick's
    click, two drum-synth pads blended into one.
  - **Switch (no blend)** goes back to plain layers.

  In **key zones**, pads whose files are on the **same note** become that
  note's soft-to-loud layers (load "Strings_C4_soft" and "Strings_C4_loud"
  and give both C4): the blend crossfades between them. A note with just
  one sample gets a level instead -- the wheel takes it from quiet (-18 dB)
  up to full. Export WAV plays the blend as it sounds live (the wheel and
  expression stay where they are when you export). The blend is saved with
  the project and the kit.
- **Favorite** (right-click menu) — protects this pad's step pattern from
  Randomize and Flip the Sample (see [Step
  sequencer](../step-sequencer/step-sequencer-and-roll.md)) — shown with a small gold star.
- **Locked** (right-click menu) — Kit shuffle leaves this pad alone;
  a small padlock shows beside the star.
- **Draw a waveform...** (right-click menu) — draw one cycle of a wave
  with the mouse (or start from Sine, Triangle, Saw, Square or Random;
  **Smooth** rounds it off), then **Put on pad**: it becomes a looping
  sound at C4, in tune from the keys.
- **Sample FM** (right-click menu) — a sine wobbles the sample's speed
  very fast, for metallic, bell-like or growling tones. Pick how much
  (Light to Wild) and the sine's speed against the note (x0.5 to x7);
  it follows the note as you play up the keys. Exports have it too.
- Supported file types: `.wav`, `.aif`/`.aiff`, `.flac`, `.ogg`, `.mp3`,
  `.m4a`/`.aac`, `.wma` — and videos (`.mp4`, `.mov`, `.mkv`, `.avi`,
  `.wmv`, `.webm`, `.m4v`, `.3gp`, `.mpg`), which load their soundtrack.
  See [DISCOVER → using videos](../discover/discover-tab.md#local-files)
  for what Windows can decode and the 20-minute limit.

Pads also respond to MIDI: notes 36–51 (C1 upward) trigger pads 1–16 with
real velocity sensitivity from your MIDI controller/keyboard. Clicking a pad
in the UI always triggers at a fixed velocity.

**Bank A / B / C / D** buttons (right under the grid, next to "Editing pad
N" — also available on the SEQ tab) switch between 4 complete kits — 4
banks x 16 pads = 64 addressable pad slots in total.
Switching banks swaps *everything*: every pad's sample, every DSP setting,
and every pattern, all together, so each bank is a genuinely separate kit
rather than just an alternate pattern for the same 16 samples. A bank
switch is bar-quantized — while the song is playing it takes effect at the
start of the next bar, not the instant you click, so it never chops a
pattern off mid-phrase. While it's stopped, it switches straight away.

**Right-click a bank button** on the SEQ tab to **Copy Into Bank X** (this
bank's pads and pattern over that one's) or **Swap With Bank X** (the two
trade places -- pads, patterns, all 16 pattern slots and grid sizes).
Undo takes a swap back.

```mermaid
flowchart LR
    A["Click Bank B"] --> B["Switch is queued"] --> C["Takes effect at the\nstart of the next bar\n(at once when stopped)"] --> D["Bank B is now live --\nsamples, DSP, and patterns\nall swapped together"]
```

![A bank set to 8x8](../../../../assets/screen-shots/pads-tab-8x8.png)

**Grid size** dropdown (next to the Bank buttons) — each bank can be its
own size: 4x4 (16 pads, the default), 5x5 (25), 6x6 (36), 7x7 (49), or
8x8 (64). Picking a bigger size adds more pads to the grid immediately —
the pads themselves get smaller to fit the same space, the plugin window
doesn't grow. This applies to whichever bank is currently active and
takes effect right away, unlike Bank switching itself (no bar-quantize
wait — there's no audio content to keep in sync, just how many pads are
addressable). Every other bank keeps its own independently-set size, so
Bank A can stay a compact 4x4 while Bank B runs a full 8x8. The
SEQ/KEYS/DISCOVER tabs and MIDI note range all follow whichever size the
active bank is currently set to; see [Output
routing](../dsp-controls/dsp-controls.md) for the one thing that's capped
at 16 regardless of grid size.

**Kit...** (just left of the Grid size dropdown) exports the active bank
as a SoundFont, SFZ, DecentSampler preset, sliced WAV or a whole FL
Studio pack, and imports kits from those formats or a folder of samples.
See [Kit import & export](kit-import-export.md).
**Kit... > Shuffle the unlocked pads** gives each loaded pad in the bank
a new sound like its own, picked from the sounds DISCOVER has analysed
(a kick stays a kick). Lock the pads you want to keep first.

**Kit... > Flip the chops** is the other half of that idea: the same
sounds, a new order. Nothing comes in from the library, so it works on a
record you chopped two minutes ago. Every chop still appears exactly
once, so you can keep pressing it until an order sounds right, and the
locked pads stay where they are -- the same lock the shuffle uses, so a
locked kick holds for both. Empty pads are left alone rather than being
flipped into the middle of your kit. It is one undo step, and it tells
you the seed it used, so a flip you liked can be asked for again.


### Inspecting pitch while chopping

With a sample loaded, open **Slice > More > Pitch view** to see which pitch
classes are present over time. Zoom, trim handles, and pending chop markers
use the same timeline as the waveform. Choose **Pitch view** again to return
to the previous waveform display. Use **Notes** when you want to select and
extract notes.

### Loop export for WAV/MIDI hosts

Right-click a pad and choose **Export loop WAV, slices and MIDI...**.
The same chop family (or a single pad cut at its hits) used by REX export
is written into a new folder: Loop.wav, numbered 24-bit slice WAVs,
Groove.mid, Mapping.txt and Loop.rx2. WAVs keep their channel count and
sample rate. Import the groove MIDI onto a sampler track, then assign the
WAVs to the notes listed in Mapping.txt (normally note 36 upward).
This maps exported slices in record order; the note map is independent of
which pads they currently occupy. Up to 128 unique slices are supported.
The loop WAV can be used on its own when slices are not needed.


### Keep a REX loop on one pad

Right-click any pad and check **Keep REX loops whole on one pad** before
loading the file. This choice applies to future pad loads from file
drops, Load Sample, the sound browser and DISCOVER, and is saved with the
project. The target pad plays the entire loop. No extra pads are filled
and no groove steps are written. Its file BPM and authored slice points
are retained for the chop view, transient-slice controls and REX/WAV-MIDI
export. The existing Fit loops option still applies when enabled.

Uncheck the option to return to a slice per empty pad plus the groove.
Existing projects default to that earlier slice-per-pad behavior; changing
the choice does not alter pads that are already loaded. A whole-loop load
can be undone in one step.


REX imports are limited to 64 MiB encoded data and 256 MiB decoded audio.
High-rate or long loops can reach this limit before the general duration
limit. Invalid or oversized files report a load error; partial decoded audio
is not installed on a pad.
