
![banner-image.png](../assets/banner-image.png)

<hr>

# Usage

The plugin has thirteen tabs, switched via the buttons in the toolbar strip
(top-left, next to the preset controls): **PADS**, **STEMS**, **TURNTABLE**,
**KEYS**, **SEQ**, **DISCOVER**, **ARRANGE**, **BASS**, **SYNTH**,
**MIXER**, **PERFORM**, **LOOPS** and **MY KIT**. The
preset bar and output meter stay visible on every tab, and a **< Back**
button next to them walks back through your last few tab switches. The
banner shows the installed version number directly under the plugin name.
Check it before reporting a bug, since the fix you're looking for might
already be in a newer build.

## Recent improvements

The v1.776.0-v1.806.0 updates add quicker piano-roll editing and selection,
more direct keyboard navigation for MIDI clips, seeded drum-pattern rolls,
and more reliable video trimming in Arrange. They also fix undo-history and
boundary cases in the sequencer and note editors. See the
[full changelog](CHANGELOG.md) for every version and shortcut.

![The PADS tab — the default view](../assets/screen-shots/pads-tab.png)

```mermaid
flowchart TD
    TB["Toolbar (always visible)"]
    TB --> PADS["PADS -- pad grid,\nsample browser, DSP"]
    TB --> SEQ["SEQ -- step sequencer,\ngroove, generators"]
    TB --> KEYS["KEYS -- synth part and\npad melodies, MIDI"]
    TB --> BASS["BASS -- a bass line\nthat slides"]
    TB --> SYNTH["SYNTH -- a synthesiser\nto play"]
    TB --> TURN["TURNTABLE -- two decks,\nDeck Chop, stems"]
    TB --> STEMS["STEMS -- frequency/\nharmonic splitting"]
    TB --> MIX["MIXER -- strips, buses,\nrouting, master rack"]
    TB --> ARR["ARRANGEMENT -- bank\ntimeline"]
    TB --> DISC["DISCOVER -- local crate +\nYouTube Crate"]
    TB --> PERF["PERFORM -- macros\nand an XY pad"]
    TB --> LOOPS["LOOPS -- four tape loops\nlocked to the beat"]
    TB --> MYKIT["MY KIT -- browse, tag and\nbuild sample kits"]
```

This guide is split by feature area — pick where you want to start:

- [The toolbar](usage/modules/toolbar/toolbar-and-presets.md) — presets,
  transport, undo/redo, Pad Quantize, Mono/Limiter, MIDI Out, window sizing,
  metering, tabs
- **PADS tab**
  - [The pad grid & sample browser](usage/modules/pads/pad-grid-and-browser.md)
  - [Sample editor](usage/modules/sample-editor/sample-editor.md) — waveform, zoom, trim, chop
  - [DSP controls & output routing](usage/modules/dsp-controls/dsp-controls.md) — filter,
    envelope, pitch, FX
- [SEQ tab](usage/modules/step-sequencer/step-sequencer-and-roll.md) — the step
  sequencer, drum groove (accent, ratchet, flam, nudge, locks),
  Roll/note-repeat, pattern generators and Export WAV
- [STEMS tab](usage/modules/stems/stems-tab.md) — band/HPSS splitting, pre-mix levels,
  live preview
- [TURNTABLE tab](usage/modules/turntable/turntable-tab.md) — two decks and a
  crossfader, Deck Chop (chop a record straight onto pads), a record's
  stems, Vinyl Sim
- [KEYS tab](usage/modules/keys/keys-tab.md) — the synth part (chords and
  melodies, 1-8 bars) and each pad's melody, MIDI export/import, generators
- [DISCOVER tab](usage/modules/discover/discover-tab.md) — local crate browser + YouTube
  Crate
- [ARRANGEMENT tab](usage/modules/arrangement/arrangement-tab.md) — bank timeline with
  next-action control, a song built from your patterns, and Section FX
- [BASS tab](usage/modules/bass/bass-tab.md) — a bass line with slides
  and accents, played by a bass synth or your own sample
- [INSTRUMENTS tab](usage/modules/synth/synth-tab.md) — a synthesiser to play
- [MIXER tab](usage/modules/mixer/mixer-tab.md) — strips for every sound
  source (the loops too), Duck, buses and a routing matrix, insert effects,
  master rack
- [PERFORM tab](usage/modules/perform/perform-tab.md) — macros and an XY pad
- [LOOPS tab](usage/modules/loops/tape-loops.md) — four tape loops that play
  beside your pads, in time with the song
- [MY KIT tab](usage/modules/my-kit/README.md) — browse, tag, preview and
  organize your own sample library
- [MIDI Learn](usage/modules/midi/midi-learn.md)
- [Using a DJ controller](usage/modules/midi/dj-controller.md)
- [Saving your work & running standalone](usage/saving-and-standalone.md)
- [Languages, and translating the plugin](usage/translating.md)
