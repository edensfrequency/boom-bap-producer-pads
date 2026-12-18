[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# Sample editor

Top-right panel of the PADS tab — shows the waveform of whichever pad is
currently selected.

![The Sample Editor, expanded](../../../../assets/screen-shots/sample-editor-expanded.png)

- **Expand** / **Full Screen** — make the waveform bigger: Expand takes
  over the sound controls' space, Full Screen the whole tab. **E** steps
  through Normal, Expanded and Full Screen; **Escape** goes back to Normal.

- **Trim handles** (the two vertical orange bars) — drag to set the region
  the pad actually plays. Everything outside the region is dimmed.
- The line above the waveform reads **BPM**, **Key** and then **Region** —
  how long the region is in seconds and, when a tempo was detected, the same
  length in bars and beats with where it starts: `Region: 2.61 s / 1 bar
  0.00 beats (from 0.42 s)`. It follows a trim handle as you drag one, so
  you can see a chop land on a bar instead of guessing. The bars and beats
  come from the same tempo the beat grid is drawn from, so the two cannot
  disagree; with no tempo detected you get the seconds on their own.
- **Click inside the waveform** — drops a cyan cut-point marker.
- **Chop** — splits the current region at every cut-point marker you've
  placed, and assigns the resulting slices to this pad and the pads after
  it (up to the last pad of the grid — slices never wrap back around).
- **Clear Cuts** — removes any pending cut-point markers without chopping.

## Slice

The row under Chop cuts the region for you. Pick a **mode**, set its
amount with the slider, and press **Slice**: slice 1 stays on this pad,
the rest go on the pads after it. **Undo** puts it back.

| Mode | The slider sets | What it does |
|---|---|---|
| **Equal** | how many slices (2-64) | Cuts the region into equal pieces. |
| **Transients** | sensitivity | Cuts at every hit. Low sensitivity keeps only the big hits (kick, snare); high catches the quiet ones too (ghost notes, hats). |
| **Beat grid** | slice length: 1 bar, 1/2 bar, 1 beat, 1/8, 1/16 | Cuts on the beat, from the sample's detected tempo, lined up with its first hit. Each line settles onto a hit that's close by, so a played loop still cuts on its real hits. |
| **Find chops** | how many chops (2-32) | Picks strong hits that start a phrase (on the beat, especially the one) and makes a chop from each to the next, at most two bars long. The quick way to pull the best parts out of a loop. |
| **Random** | how many slices | Cuts at random points (nudged onto nearby hits). Press again for a different set. |
| **Split at silence** | how long a gap counts, 20-1000 ms | Cuts where the sound stops instead of on a grid. Each slice is one run of sound, from where it starts to where it ends; the quiet between them belongs to no slice. For a take of separate hits or spoken words, or a sample with space around each phrase. |

- If there are more slices than pads left, the rest are skipped and a
  message by the Slice button says how many. Pick a bigger Grid Size, or
  slice from an earlier pad.
- **Beat grid** needs a tempo. If none was detected in the sample, it
  estimates one from the region, and failing that uses your project's
  tempo (the message says so).
- **Split at silence** is the one mode whose slices do not run into each
  other. If it finds no gap long enough -- a sample with no silence in it,
  or the gap set longer than any gap in it -- it says there is nothing to
  cut rather than handing back one slice of everything. Quiet means under
  about -48 dBFS; a hissy recording may need a longer gap to work with.
- Cuts are placed a hair before each hit so the attack is never shaved
  off, and every slice fades in and out over a millisecond or so at the
  points where it was cut — no clicks, even cutting through a held note.
  A pad playing a whole sample keeps its instant attack.
- To reverse one slice, select its pad and turn on **Reverse** in the
  sound controls — each slice is its own pad.
- **Sample Lab** (beside Slice) has preview and export actions:
  - **Open Sample Lab: preview the selected Slice mode:** previews the mode and amount currently
    selected. The waveform marks each planned region and the destination pads
    show where they will land. Click a destination pad to hear that exact
    region, then press **Apply** beside the Slice controls to commit the same
    plan in one undo step. Random keeps the same cuts between preview and
    apply. Changing the pad, bank, trim, mode or amount clears the preview.
    While a plan is open, drag a boundary to move it between its neighboring
    slices. **Shift-click** inside a slice to split it; **Ctrl-click** near a
    boundary to merge the two slices; **right-click** a slice to keep or skip
    it. Skipped slices are left out when you apply. **Left/Right** auditions
    the previous or next kept slice, and **Space** plays the kept slices in
    order. The waveform labels show source time and, when a tempo is known,
    bar and beat. The **Sample Lab** menu lets you set a fixed slicing tempo and
    preview fade length, normalize kept slices to -1 dBFS, and name applied
    slices from the source name plus a number or source timestamp. The chosen
    attack/release fades are used both in the preview and on the applied pads.
    **Trim the slice you clicked** pulls one slice down on its own, from 0 to
    -24 dB, and **Play this slice backwards** lands that one slice reversed on
    its pad. Both apply to the slice you last clicked or auditioned, and the
    waveform label shows the trim and `rev` so you can see them before you
    apply. A trim follows its slice when you split or merge it; the audition
    still plays forwards, and applying never turns a pad's own reverse off.
    The selected source slice stays highlighted when the same audio is open
    in **Deck Chop** or **Chop Lanes**. Select it by auditioning a preview
    slice, clicking its Deck Chop marker or pad, or painting its Chop Lanes
    column. The selection follows the source and start time, so it is not
    tied to a destination pad number.
  - **Slice plans:** **Export this plan as a cue sheet** writes one line a
    slice - start time, end time, label - which Audacity and most editors read.
    **Import a cue sheet as the plan** reads one back for the selected pad,
    dropping anything outside its region and saying how many. **Save this plan
    under a name** keeps it whole, trims and reverse included, and the saved
    names appear under the same menu to load onto any pad. A cue sheet keeps
    times and names only; a saved plan keeps everything.
  - **Preview Auto Chop** and **Preview Even Chop:** add editable cut markers
    to the waveform. Adjust them by clicking the waveform, audition a slice
    with Alt-click, then use **Chop** to commit.
  - **Pitch view:** shows the pitch analysis on the sample timeline.
  - **Slice into the next empty bank:** the same slices, but onto pads
    1 onward of the next bank that has no sounds and no pattern. The
    plugin switches to that bank, and your current kit isn't touched. While
    the song is playing, the switch (and the slices) happen at the start
    of the next bar. Undo takes the slices back.
  - **Save slices as MIDI...:** saves this pad's slices as a MIDI file that
    plays them in their original order and timing. Drag it into your DAW
    and the loop plays back from the pads, ready to rearrange. Or skip the
    dialog: drag the small dotted grip beside **Sample Lab** straight onto a
    track.
- **Quantize** toggle — when on, placing a cut point or dragging a trim
  handle snaps to the nearest beat-grid line (shown as faint vertical
  lines once a tempo is detected) instead of the exact pixel you clicked.
  With no detected tempo, it snaps to the nearest transient instead.
- **Alt-click** inside the region to **hear the slice** there — from the
  cut point before your click to the one after it (or the region's ends).
  It places no cut, so you can check every slice before you Chop.
- **Spectrum** toggle — shows the sample as a spectrogram: time left to
  right, low frequencies at the bottom, louder brighter. Handy for finding
  where a hat or a vocal sits before you chop. It follows the zoom.
- **Zero X** toggle — when on, cut points and trim handles land on the
  nearest zero crossing (within 5 ms), so a slice's edges don't click.
  With Quantize on too, they snap to the beat or transient first, then to
  the crossing beside it.
- **Process...** — edits for the sound itself. Every one of these says
  what it will do before it does it: it writes a new audio file and puts it on
  the pad, leaving the file you loaded untouched. For **Gain +3 dB** and
  **Gain -3 dB** it offers the pad's own trim instead, which does the same
  thing and can be taken back at any time.
  - **Loop between the hits either side of the region** puts the loop on the
    sample's own hits, and **Move the loop on / back one hit** walks it
    through them with the same number of hits inside it, so a loop keeps its
    length as it moves. If no clear hits are found it says so and leaves the
    pad alone.
  - **Trim silence** trims leading and trailing silence (below roughly
    -48dBFS) from the current region automatically. Only scans within the
    region you've already set, so running it again after a manual trim
    narrows further rather than re-scanning material you already cut away.
  - **Close the silent gaps inside the region** cuts long pauses inside a
    take down to a moment (judged against its own background noise, so a
    hissy recording works too); it makes a new sample like the edits below.
  - **Fade in** (over the region's first tenth, at most a second) and
    **Fade out** (over its last quarter, at most two seconds; silent after
    the region).
  - **Gain +3 dB / -3 dB**, **Remove DC offset**, and **Crop to the
    region** (keeps only what's between the trim handles).
  - **Normalize the region** brings it up to just under full scale. The
    region's own peak sets the gain and the whole sample moves by it, so a
    chop keeps its level against the sound either side of it instead of
    suddenly standing proud of it. If the loudest part of the sample is
    *outside* the region, the whole sample comes up to the ceiling instead
    and the region lands under it -- quieter than you asked for, but never
    pushed into distortion. Crop to the region first if you want the
    region itself at the ceiling. Silence is left as it is.
  - **Loop seam** shows where a looping pad wraps round: the region's
    end on the left, its start on the right, zoomed in (**+** / **-**).
    A clean loop's waveform runs straight across the middle line. Drag
    the left side to move the end, the right side to move the start
    (**Zero X** keeps them on zero crossings), or press **Smooth seam**
    to move the end a little to where it joins up. **Hear** plays the
    region. The Loop page's **X-Fade** smooths whatever's left.
  - **Warp the hits to the grid** lines up a loose loop: each hit is
    pinned to its nearest 1/16 (the region counted as whole bars at the
    song's tempo), and Time-Stretch stretches each part between them on
    its own, so the hits land on the grid and nothing else moves. It turns
    Time-Stretch on. The markers show as lines at the hits, with a tick
    where each now plays. Drag a marker's diamond handle at the bottom of
    the waveform to move its playback time; the hit line stays fixed, and
    the markers cannot cross. One drag is one Undo step. **Alt+Shift-click** the waveform to add a marker
    (on the same grid) or take one away; **Clear the warp markers** takes
    them all off. Use **Move a warp marker** to enter its target time in
    seconds from the region start for precise entry. The markers must stay in order.
    They're saved with the pad.

  Each of these saves the edited sound as a new WAV in the "Boom Bap Pad
  Bounces" folder in your Music folder and puts it on the pad, so your
  project keeps it. The region and the pad's name stay. Undo puts the
  sound from before back.
  **Save processed region as a copy** saves just the selected region in a
  WAV you name, then assigns that copy to the pad. The original file is
  still available.
- **BPM / Key** readout — automatically detected when you load a sample
  (shows `--` for either if nothing could be estimated — a one-shot hit
  with no discernible tempo, for example). **Sync** sets this pad's Speed
  so its detected BPM matches your host's current tempo, one click.
- **Freq** toggle — switches the waveform from the plain gold colour to a
  tint by frequency content (bass-heavy = red, treble-heavy = blue), so
  you can spot where the low end and the brighter transients sit at a
  glance.
- **Zoom slider** — 0 (fully zoomed out) to fully zoomed in.
- **Ctrl+scroll** on the waveform — zooms in/out anchored to wherever your
  cursor is, like a code editor. Plain scroll (no ctrl) pans left/right
  once you're zoomed in.

## Recording into a pad

**Rec** (bottom left of the Sample Editor) records your audio input
straight onto the selected pad: a vocal, a guitar, a record playing on a
real turntable, anything coming into your computer.

1. **Turn the input on** (once):
   - **Standalone:** choose your microphone or audio interface as the
     input in the audio settings. If there's no input yet, Rec offers to
     open them; you can also right-click Rec. The little meter beside Rec
     moves when sound is coming in.
   - **In a DAW:** send a track, or your interface's input, to Boom Bap
     Producer Pads' **sidechain input**. Every DAW does this a little
     differently; look for "sidechain" in the plugin's routing. The input
     stays off until you do, so nothing changes for projects that don't
     use it.
2. **Press Rec.** It says *Waiting for sound...* and starts recording the
   moment sound comes in, keeping a few milliseconds from just before so
   the attack isn't cut off. Right-click Rec and pick **Start straight
   away** to record from the moment you press it instead.
3. **Press Stop** when you're done (or **Cancel** while it's still
   waiting). Recordings stop by themselves after 2 minutes. Or right-click
   Rec and pick **Record 1 / 2 / 4 / 8 bars, then stop**: the take is
   exactly that long at the song's tempo, counted from the first sound
   when it waits for one.
   - **Count-in:** right-click Rec and pick **Count in 1 bar** or **2
     bars**. You hear a click on each beat (high on the one), then it
     records, without waiting for sound. While the song is playing (in
     your DAW, FL Studio included, or here) the take starts exactly on a
     bar line, so it lines up with the grid.
   - **Loop takes:** with a length in bars, tick **Loop takes** in the
     same menu. Rec then keeps going, pass after pass, until you press
     Stop: each pass is its own take, saved and put on the pad as it
     finishes (so you hear the newest), and an unfinished last pass is
     dropped. **Put a take from the last loop on the pad** brings back an
     earlier one. With a count-in, every pass starts on a bar line.

The take is saved as a WAV in your **Music\Boom Bap Recordings** folder
(named after the pad and the time) and loaded onto the pad it was armed
on, so your project, presets and kits keep it like any other sample.
Right-click Rec → **Open the recordings folder** to find them. Right-click Rec → **Grade** prints what Rec and Grab record
through one of the vintage converters (12-bit, 8-bit and so on) as it's
saved, or keeps it **Clean** -- the grit is in the file, so it goes
everywhere the sample does.

Right-click Rec → **Auto-sample an outside synth** plays notes out of
the plugin's MIDI out and records what comes back into its input: **one
note** (C4), **one per octave** (C2 to C6) or **every 4 semitones**. Each
note is held for 1.5 seconds and given 1.5 seconds to ring out; then the
takes are trimmed and put on empty pads side by side as **key zones** --
select the first and play it from the keys. Route the synth first: its
MIDI in from the plugin's MIDI out (MIDI Out on), its sound into the
plugin's input (the Standalone's audio settings, or your DAW's routing). What's
coming in is never played through the plugin, so you won't hear it twice
(or get feedback) while recording.

## Note Map: the notes in a sample

**Notes** (in the editor's tools) turns on the **Note Map**: a grid over
the waveform showing which notes are sounding through the sample, C at
the bottom rising to B at the top -- brighter where a note is stronger.
Use it to find the notes in a loop, then play them back on the pad or
send them to the synth.

- **Pick notes**: click or drag across cells to select them (a drag that
  starts on a selected cell deselects). **Select Above** picks every cell
  over the threshold slider beside it -- higher keeps only the strongest
  note at each moment.
- **Octave** shifts every picked note up or down.
- **Preview** plays the picked notes in order on this pad (at a fixed
  pace, not your tempo); **Loop** repeats them.
- **Commit** writes the picked notes onto this pad's pattern, a melody
  of the pad itself (see the pad melody on the KEYS tab).
- **To synth part** puts the picked notes into the KEYS synth part
  instead -- each held to the next -- so the synth can double or replay
  the sample's melody.
- **Chords** reads the sample's chords (one a beat, across its bar) and
  writes them into the synth part as major and minor triads.
- **To synth part** and **Chords** replace the synth part's notes; Undo on
  the KEYS tab brings them back.

## Grab: the last few seconds, onto a pad

**Grab** (next to Rec) is always listening. Press it and the last 30
seconds -- of whatever the plugin has been playing -- go onto the selected
pad, the quiet bits at either end trimmed off. Nothing to arm, nothing to
miss: play around until something sounds good, then Grab it.

- It's **resampling** in one click: jam a beat, Grab it, chop it on the pad
  or send it to the deck (pad menu), and build on it.
- **Right-click Grab** for the length (the last **10**, **20** or **30**
  seconds, or the last **1**, **2**, **4** or **8 bars** -- cut exactly on
  the bar lines, ready to loop; that needs the song to have played, and
  works after Stop too), what it keeps -- **what's playing** (the default) or **the
  audio input** (set up as for Rec, above) -- and **Open the captures
  folder**.
- Grabs are saved as WAVs in **Music\Boom Bap Captures** and loaded onto
  the pad like any sample, so your project keeps them.
- Switching what it keeps starts the listening afresh.
- **Straight into your DAW:** drag the small dotted grip beside Grab onto
  a track. The last seconds are saved to the captures folder the same way
  and dropped in your DAW, without touching any pad.
