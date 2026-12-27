[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# The toolbar

![The banner and both toolbar rows](../../../../assets/screen-shots/toolbar.png)

Two rows below the banner. Row 1 holds the preset bar, the **< Back**
button, and the tab buttons; row 2 holds transport, pattern-editing tools,
and everything that used to spill off a single-row toolbar as the plugin
grew. Both rows are visible on every tab.

## Row 1 — presets, back, tabs

- **PRESET** dropdown — pick a saved preset to load it immediately.
- **Click the PRESET label** to choose what loading takes: **Everything**,
  **Sounds only** (the preset's samples and settings, keeping your
  patterns) or **Patterns only** (its steps, banks, bass line and synth
  part, keeping your sounds). The label then reads PRESET, SOUNDS or
  PATTERNS, and the sound browser loads kits the same way. Undo puts back
  what was there.
- **Preset name** field + **Save** — type a name and click Save to store the
  current full kit as a preset: every pad's sample, all its DSP settings
  (filter, envelope, pitch, bitcrush, mute/solo, choke group, color, rename),
  all 4 banks (samples and patterns together, see [Step
  sequencer](../step-sequencer/step-sequencer-and-roll.md)), swing, and the turntable's own
  settings. Saving over an existing name overwrites it. While a preset
  loads or saves, **Loading preset...** or **Saving preset...** shows over
  the plugin; it goes when it's done (or counts down the samples still
  loading).
- **Browse...** (left of the preset list) — the sound browser: your kits (these presets) and synth
  sounds in one list. **Search** names, categories and tags; narrow it by
  kind, category or tag, or show only your **favourites** (click a star).
  Give the selected sound a **Category** and **Tags** ("dusty, warm,
  vinyl..."), then **Load** it (or double-click); a synth sound can go
  **To Bass** instead. **Undo** puts back what was there. The browser
  keeps its tags in its own file and never changes your preset files, and
  it opens where you left off.
- **Delete** — removes whichever preset is currently selected in the dropdown.
- **< Back** — returns to whichever tab you were on before your last few
  tab switches, walking further back each time you click it again (it
  doesn't create a new "forward" entry of its own, so it can't bounce you
  between the same two tabs).
- **Right-click any tab** to show only the tabs a job needs: Beat making,
  Sampling, Mixing and arranging, Performing and DJing -- or Everything.
  It's remembered.
- **PADS / STEMS / TURNTABLE / KEYS / SEQ / DISCOVER / ARRANGE / BASS /
  SYNTH / MIXER / PERFORM / LOOPS** — switch tabs. The active tab is
  highlighted in orange.
- **Meter** (far right) — live stereo output level. Turns red when clipping.

## Row 2 — transport, editing, tools

- **Play/Stop/REC** — the global transport button. Inside a real DAW this
  just reflects the host's own play/record state (a plugin generally can't
  command its host's transport) — the button text and colour follow along
  but clicking it has no effect there. Running standalone, it's a genuine
  Play/Stop for the whole plugin. Right-click **History** for the project's
  saved versions -- one is kept on every autosave (standalone) and every DAW
  save -- and load one back (what you have now is kept as a version first).
  **Name a version...** in the same menu gives one a name like "before I
  changed the drums"; its date and time stay with it, and a blank name takes
  the name off again. Load an older version and save again and you have made
  a **branch**: the menu indents each version under the one it grew from,
  marks a version that split in two "branches" and the one you are on "you
  are here". Trimming the list keeps the version a branch split from. Right-click it to choose what Stop does: go
  back to the start, or stay where it stopped. **Ctrl+Left / Right** move
  the playhead a beat (**Shift**: a bar). Right-click **Tap** to tap the tempo
  from a MIDI key or the sustain pedal.
- **Record** — arms recording (the same armed state the PADS tab's own
  Record toggle shows); right-click for MIDI Learn like most toggles here.
  A hit goes on the step nearest where you played it. On the PADS tab,
  **Rec...** sets how: **Quantize strength** (100% puts hits right on the
  step; less keeps some of your timing, 0% all of it), **Overdub** (add to
  what's there) or **Replace** (the first hit on a pad clears that pad's
  steps), and a **Count-in when Play starts** (Standalone). Hold **Erase**
  and hit pads to clear their steps as the playhead passes.
- **Loop** — toggles looped playback of whatever's currently previewing
  (the KEYS tab's pattern preview, for example) — not a host parameter,
  just a plain preference.
- **Pad Quantize** — when on, hitting a pad live (MIDI or a click) waits
  for the next beat instead of firing right away. Handy for performing
  along with the sequencer without your hits drifting off the grid.
  Sequencer steps aren't affected — they're already on the grid.
- **Mono** — when on, triggering any pad stops every other currently-sounding
  pad, kit-wide. Different from a pad's own Choke Group (right-click a pad
  to set one): Choke Group only cuts other pads sharing the same numbered
  group, Mono affects every pad at once with no grouping needed. A real
  parameter, so it's automatable and MIDI-learnable like anything else. Off
  by default.
- **Limiter** — a brick-wall limiter on the final master output, to catch
  accidental clipping when several pads, the bass, the synth and the decks
  all peak at once. On by default; it's in Export WAV too. **Right-click**
  it for its **Ceiling** (how loud the output can get: -0.1, -0.3, -1 or
  -2 dB; -0.3 to start) and **Release** (how fast it lets go: Fast 10 ms,
  Medium 50 ms, Slow 200 ms -- slower is smoother, faster is louder).
- **Arrangement Mode** — turns on the [ARRANGEMENT tab](../arrangement/arrangement-tab.md)'s
  section timeline; while it's on, the SEQ tab's own bank buttons are
  disabled since the timeline drives bank switches instead.
- **Undo / Redo** — steps back (and forward) through the edits that
  change a lot at once: chopping and slicing (and moving or deleting a
  chop), Deck Chop, every **Generate...**, Randomize, Humanize, Euclid,
  Ghost notes, Flip, Clear Pattern, Clear Pad, Trim Silence and Import Kit
  — up to 20 levels. (The KEYS tab's synth part has its own undo.) Ctrl+Z / Ctrl+Y
  (Ctrl+Shift+Z also works for Redo) work from any tab. **History** opens a
  popup listing every step in the undo/redo stack by name, so you can see
  what you're about to step through instead of guessing.
- **Tap** — tap along to set the standalone tempo (standalone only; hidden
  inside a real DAW, where the host's own tempo already applies). The **BPM**
  field next to it does the same job by direct entry — type a number or
  drag it. It runs **40 to 200 BPM**, the range of the music this plugin is
  for, so a drag across the field is worth something; type an exact number for
  anything in between.
- **Click** — a metronome, standalone only, same visibility rule as Tap/BPM
  above (a real DAW already has its own click). Right-click it for its
  rate (half notes, every beat, 8ths, 16ths) and how strong the accent on
  beat one is.
- **Master FX** — opens a small popup with 3 effect slots applied to
  your final mix, regardless of which tab is showing. Pick an effect
  type per slot. Reverb, Delay, Saturation, and Formant Shift slots also
  show real knobs (Size/Damping/Mix, Time/Feedback/Mix, Drive, or Shift)
  — adjustable, automatable, and MIDI-learnable like any other knob in
  the plugin. The same popup is also reachable from the [MIXER
  tab](../mixer/mixer-tab.md)'s Master strip, via its own **FX** button.
- **MIDI Map** — opens a popup listing every active MIDI Learn CC mapping
  in the plugin in one place, so you can review or clear a binding without
  hunting down the control it's attached to. See [MIDI Learn](../midi/midi-learn.md). Right-click it for the
  **MIDI monitor**: every MIDI message coming in and where it went.
- **Controller** - opens the DJ controller window: teach the plugin your
  DJ controller's jog wheels, buttons, faders and pads so they play the
  decks and pads, and save it by name. See [Using a DJ controller](../midi/dj-controller.md).
- **About Boom Bap Producer Pads** - at the foot of the **Settings** menu (the
  far-right one, top): which version you are running, whether it is the VST3,
  the CLAP or the Standalone, which DAW loaded it, and the sample rate and
  buffer it is using, with links to the website and the licence. **Copy this**
  puts all of it on the clipboard, so a question about Pads can start with the
  facts rather than a version read off a screen and typed wrong.
- **Panic** — immediately silences every playing pad, the bass and the
  SYNTH. For a stuck note during live use, not something you'd need
  routinely. (The decks keep playing: they aren't notes.)
- **MIDI Out** — on by default. While on, the pattern actually playing on
  the PADS grid and the BASS lane is also sent out as real, sample-accurate
  MIDI note-on/off (not just triggering this plugin's own audio) — useful
  if you want to capture what the plugin is generating as an editable MIDI
  clip. Getting it to actually land in your DAW's own piano roll generally
  needs a virtual MIDI cable (e.g. loopMIDI or MIDI Yoke): route this
  plugin's MIDI output to the virtual port, then set that same port as a
  MIDI input in your DAW and record it — that one-time setup happens in
  your DAW/OS, not in this plugin. If you just want a one-off pattern as a
  file instead, the [SEQ](../step-sequencer/step-sequencer-and-roll.md) and
  [KEYS](../keys/keys-tab.md) tabs both have their own MIDI export/drag
  options that don't need any of this.

  ```mermaid
  flowchart LR
      P["This plugin\n(SEQ + BASS patterns)"] -- "MIDI Out toggle: on" --> V["Virtual MIDI cable\n(loopMIDI / MIDI Yoke)"]
      V -- "set as a MIDI input\nin your DAW" --> D["Your DAW"]
      D -- "record-arm that track" --> R["Recorded as a\nnormal MIDI clip"]
  ```

- **Sync** -- MIDI clock, lit while it's on.
  - **Send MIDI clock**: a clock for whatever's playing (your DAW's
    transport, or the standalone's Play) on the plugin's MIDI output, with
    Start, Stop and the song position, so a drum machine, another app or
    FL Studio can follow.
  - **Follow MIDI clock** (the standalone): the tempo, Play, Stop and
    position follow a clock coming in on any MIDI input you've turned on in
    its audio / MIDI settings. The BPM shows the tempo it hears. As a plugin
    in a DAW it already follows the DAW, so this is greyed there.
  - **Syncing with FL Studio...** shows the setup. You need a MIDI cable
    between the two programs -- a virtual one such as loopMIDI (free) or a
    real interface. For FL Studio to lead, turn on master sync (MIDI clock)
    for that cable's output in FL's MIDI settings, turn the cable on as an
    input here, and choose Follow MIDI clock. For this to lead, pick the cable
    as this standalone's MIDI output, choose Send MIDI clock, and set FL
    Studio to sync to external MIDI clock from that input.
  - Ableton Link isn't built in yet.
- **CPU / voice count** (far right) — a live readout of processor load and
  how many voices are currently sounding.

## Banner strip (top, next to the logo)

- **Theme** — switches the whole plugin between five colour themes: Dark,
  Light, Midnight, Vinyl and High Contrast (Light is easier on the eyes in a
  bright room or in daylight). Every
  open window of the plugin switches at once, and it remembers your
  choice next time. The button shows the theme you'd switch *to*. The
  record on the turntable stays black either way.
![The Language menu](../../../../assets/screen-shots/language-menu.png)

![The PADS tab in Mandarin](../../../../assets/screen-shots/pads-tab-mandarin.png)

- **Language** — the plugin's language. Pick one from the list (it's
  used the next time you open the plugin's window, and remembered), open
  the Languages folder, or make a template for translating it into yours. See
  [Languages, and translating the plugin](../../translating.md).
- **Backup** — saves your setup (preferences, presets, patterns,
  controller maps, mixer templates, insert chains) to one zip, or restores
  one. Close and reopen the plugin after a restore. Its **Collect this project's
  samples into a folder...** copies every sample the project uses into one
  folder and points the project at them (save afterwards).
- **Ctrl+K** — the command palette: type part of an action's name, Enter
  to press that button. With the box empty, the handful of commands you ran
  last come first (kept on this computer, not in your songs); start typing and
  the match takes over. It also reaches the drop-downs, which are not buttons
  and used to be invisible to it: type "view" for the five ARRANGE layouts,
  "grid" for the snap spacing, or "time signature" for the song's meter.
  With the box empty the list is sorted into groups -- what you ran last under
  **RECENT**, the rest under a heading each, and anything the plugin has not
  named under **OTHER** at the end. Typing goes back to one flat list of
  matches, so the best one is never buried under a heading. The **+** and
  **-** of a stepper are no longer listed: they are parts of a control, not
  actions. Where a command has a keyboard shortcut, the keys are shown at the
  right of its row. **Right-click the list** for **Forget what I ran
  recently**, which empties the RECENT group. Type "shortcuts" for a window
  listing every key in the plugin, by area.
- **Smaller / Mid / Bigger / Full Screen** — one-click window sizing, in the
  **View** menu. The plugin opens at **Bigger**, which fits your display with a
  small margin. Full Screen covers the whole display, edge to edge. The window
  is also still freely resizable by dragging any edge or corner, and always
  keeps its proportions while you do. **Ctrl +** / **Ctrl -** step the size by
  5%, **Ctrl+0** goes back to the default.
- **Keyboard** — in the **View** menu: shows or hides the keyboard strip at
  the bottom of the window, for the tab you're on. Each tab remembers its own
  choice (hide it on MIXER and ARRANGE, keep it on KEYS), and a hidden
  keyboard gives its height to the tab. Every tab starts with it shown.
- A small readout next to the size buttons shows **Bank X** at all times,
  and — while Arrangement Mode is on — the current section's name and its
  position in the timeline (e.g. "Bank A - Chorus (2/5)"), so you always
  know where you are without switching to the ARRANGEMENT tab to check.

Scrolling over any knob (DSP panel, Turntable, or this toolbar's own BPM/
Swing/Volume/Pan sliders) nudges its value by a small, precise step — handy
for fine adjustments without needing to drag.

Presets are stored per-user at
`%APPDATA%/Boom Bap Producer Pads/Presets/*.bbpreset` — they're independent
of any DAW project, so they carry across projects and sessions. Saving a
preset also copies every sample it uses (across all 4 banks) into a
`<preset name>_data/` folder alongside it, so the preset keeps working
even if you later delete or move the original sample files — a common
workflow once a one-shot from a "used samples" folder has done its job.

DAW project saves (not named presets) still reference your samples by
their original file path, same as always.
