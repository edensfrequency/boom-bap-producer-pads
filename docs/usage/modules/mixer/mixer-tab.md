[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>

# MIXER tab

![The MIXER tab](../../../../assets/screen-shots/mixer-tab.png)

A console-style row of vertical channel strips — one per sound source in
the plugin (every pad in the active bank's [grid
size](../pads/pad-grid-and-browser.md), the bass, the synth and both
turntable decks), plus the **Master** strip and the buses.

Since 1.699.0 the **Master** is pinned at the right edge: it stays on
screen however far you scroll the console. The other strips are grouped
by role -- Buses, Returns, Pads, Instruments, Decks and loops, Audio
tracks -- with the group's name above it and a gap between groups. Click
a strip to select it: the panel under the strips (Dock) is its
inspector, showing its channel strip, its effects and where it goes
("goes to the master" or a bus). Everything here is the same
underlying parameters the PADS/BASS/TURNTABLE tabs already control, just
laid out side by side for a whole-kit view instead of one source at a time.

- **Solo-active banner** (above the strips) — shown whenever anything in
  the kit is soloed, so silence elsewhere in the mix reads as "something's
  soloed," not "broken." Click it to unsolo everything.
- **Signal Flow** — opens a plain explainer of the signal path below.

```mermaid
flowchart LR
    P["Pad"] --> PD["Duck"] --> PI["Insert effects\n(3 slots)"] --> R{"Route"}
    PD -. "reverb send" .-> RV["Shared reverb"] --> M
    S["Bass / Synth / Deck"] --> SD["Duck"] --> R
    R -- "Master" --> M["Master rack\n(3 slots)"]
    R -- "Bus A / Bus B" --> B["Bus\n(5 effects, pan, volume)"] --> M
    M --> V["Master fader"] --> L["Limiter"] --> O["Output"]
```

The **Duck** dips a source each time a pad marked **D** plays (the
sidechain pump); the duck-source pad itself never ducks.

## Every strip

The MIXER looks like a hardware console: each strip is a module, with
wood at the ends. From the top of a strip:

- A **colour bar**, the strip's **name**, and under it what it is -- the
  pad's sample, the synth's sound, the deck's record, Bus, Reverb return.
- **Out** -- where it goes: the master or a bus (a bus goes to the master
  or a later bus). The same routes as **Routing...**.
- A **VU meter** -- the needle shows the strip's level the way an analogue
  console's does; keep the loud parts around 0. Right-click a strip >
  **VU meters** to set where 0 VU sits (-18 dBFS for analogue-style gain
  staging; -12 by default).
- Its **effects**, by name, each with a dot: lit is on, hollow is
  bypassed -- click the dot to switch it. Click a name for its menu (the
  type, **Knobs...**, Bypass, chains). **+ FX** adds an effect in the next
  free slot.
- **HPF**, **EQ** and **COMP** -- the strip's own channel strip, lit when
  on; the thin red bar under them shows how much the compressor is taking
  off. Their knobs are in the dock (select the strip).
- **Pan** -- a knob (double-click: the centre).
- Two **readouts**: the fader's level in dB (double-click it to type one)
  and the loudest peak just now (red if it hit 0 dB; click it to reset).
- The **Volume** fader -- from silence to **+6 dB**, with 0 dB three
  quarters of the way up (the white mark) -- and an **LED meter** for the left and right
  channels (green, amber near the top, red close to 0 dB), with its dB
  scale beside it.
- **M** / **S** — round Mute and Solo buttons that light up, same
  cross-source behavior as elsewhere in
  the plugin (soloing one source silences every other un-soloed source).
  **Ctrl+click S** solos it dry (without the reverb and delay returns).
  Right-click any strip for **Unsolo all**, **Unmute all**, **Dim solo**
  (while something is soloed the rest plays quietly, -15 dB, instead of
  silent) and **Dry solo**.

## Pad strips only

- **5 insert-effect slots** at the top — the same per-pad Insert FX chain
  from [the pad grid](../pads/pad-grid-and-browser.md)'s right-click menu, shown
  here as clickable slots instead. Picking a type here and via right-click
  on the pad are the same setting either way.
- The strip's top accent bar reflects the pad's own color tag (set via
  right-click → Color on the PADS tab) instead of a fixed color, so a
  glance across the console tells you which strips belong to which
  color-grouped pads.
- A reverb send level and a **D** (duck source) control with its own
  amount — sends this pad into a shared reverb bus, or marks it as a
  sidechain-ducking source for other pads to duck against.

## The dock and the effects browser

With the dock open, select **Master** or a bus to see **Mix review**.
It shows the current sample peak, headroom to 0 dBFS, and momentary loudness
in LUFS. The bus reading follows its fader, pan and mute. The existing
Master loudness meters also show true peak, short-term and integrated loudness.

The selected-strip header shows the routing destination, how many insert
slots are active or bypassed, and the EQ/compressor order when the strip
has those controls.

![A bus selected: its effects in the dock, the effects browser on the right](../../../../assets/screen-shots/mixer-dock.png)

- **Click a strip** (on its face, away from the controls) to select it --
  it's outlined. The master is selected at first.
- The dock starts with the strip's **channel strip**: **PRE** -- a
  high-pass filter (HPF, 20-400 Hz) to clear rumble; **EQ** -- Low (a
  shelf at 100 Hz by default), Mid (a bell you sweep with Freq, 200 Hz-6 kHz)
  and High (a shelf at 10 kHz by default), +-12 dB each -- right-click the
  strip and use **EQ bands** to move either shelf (60-320 Hz, 4-14 kHz), to set
  how wide Mid is (a broad tilt through to a surgical notch), and to make Mid

**Sibilance and air** on the same menu: de-essing (where the "s" sits, 4 to 9 kHz, and how far to duck it) and Air, which makes top end from the sound's own harmonics rather than lifting what is already there - so a dull recording gains a sheen instead of only getting hissier.
  **dynamic** so it only works while that band is loud enough; **COMP** -- **Peak red** (turn
  it up for more squeeze), **Gain** (make the level back up) and **FAST**
  for drums, with the gain reduction beside them -- and behind that bar a
  paler trace of the last eight seconds or so of it, newest on the right,
  so you can see whether the compressor has been working all along or only
  caught one hit. Under them: the compressor's
  character -- **OPTO** (smooth), **FET** (fast, with grit) or **VCA** (glue),
  click to change -- **SC** (it doesn't listen to the lows, so a kick or bass
  doesn't pump the rest; right-click the strip and use **Compressor listens
  above** to say where it stops hearing them -- 80, 120, 250 or 400 Hz, 120
  by default, so a kick that sits low and a bass that sits high can both be
  kept out of it; the menu is greyed until SC is on and shows the frequency
  in use) and **AUTO** (make-up gain set for you). Under the high-pass
  **IN**, the **input stage** -- Warm (triode), Bite (pentode), Thick
  (transformer), Push (class A) or Tape, at four drive amounts, level-matched
  so you hear the colour, not just louder. **PROG** beside the EQ's IN makes
  it a passive program EQ: Low boosts a broad 60 Hz shelf, a cut on Mid dips
  just above it (the round bottom), High is a broad bell, a cut on High rolls
  the top off. Beside **PROG**, two more: the **order** button (**EQ>C** or
  **C>EQ**) says whether the EQ sits before the compressor or after it --
  before, the compressor hears the EQ, so a boost drives it harder; after,
  the EQ shapes what the compressor has already evened out. And the **stereo
  mode** button cycles **LINK** (one compressor gain for both sides, so the
  image holds still), **UNLK** (each side works for itself -- a loud left no
  longer pulls the right down with it) and **M/S** (EQ and compress the
  centre and the sides separately; this one works per side too). Older
  projects open on **LINK** and **EQ>C** and sound exactly as they did.
  **IN** switches each
  section on. They come after the strip's effects.
- The **dock** under the strips shows the selected strip's effects side by
  side: each with its on / off switch, **<** and **>** to move it earlier
  or later in the chain, **x** to remove it, its knobs and **Mix** (an EQ
  has **Edit EQ...**). **+ FX** adds one. With the master selected the dock
  shows its **loudness**: the integrated LUFS, how it sits against the
  target, short-term, momentary and true peak; **More...** opens the full
  readings, and **Master FX...** the master rack.
- The **effects browser** on the right lists every effect with what it
  does. **Drag** one onto a strip to add it there, or **double-click** it
  to add it to the selected strip. Type in the search box to find one.
- **Effects** and **Dock** (at the top) show or hide them.

**Mix Prep...** opens one table of every channel: its loudest point, whether that level is clipping, hot, fine, quiet or silent, and the trim that would give it proper headroom. Rows needing attention are highlighted. Click a row to tick it off once you have dealt with it, or right-click to set its trim straight away - the ticks are saved with the project.

**Before / After** switches every channel strip out so you hear the mix untreated, and matches the level between the two sides, so you are judging the processing rather than the loudness it added. The button shows the match it applied. It resets when the project reopens, because it is something you do while listening, not a setting.

## The Bass strip's effects

The **Bass** strip has **five effect slots** too, for whichever bass is
playing, sample or synth. Click one to pick an effect (everything but
EQ: the bass has its own filter on the BASS tab), then **Knobs...** and
**Mix** as on a bus. They come after the strip's fader, so the fader also
sets how hard they're pushed. For a dusty bass, try **Lo-fi Box**, then a
**Saturation**.

## Moving an effect

Effects run top slot first. In a strip's slot menu, **Move earlier in the
chain** / **Move later in the chain** swaps that effect with its
neighbour, settings and all.

## Bypass

Click a strip's effect slot and pick **Bypass** to switch that effect off
without losing its settings: the slot greys out, and exports leave it out
too. Pick it again to switch it back on. The master rack has an **Off**
button beside each slot.

## Insert chains

Click any strip's effect slot (a pad, a bus or the bass) for **Insert
chains**: **Save this strip's chain...** keeps its effects, their
knobs and Mix under a name (a pad has eight slots, a bus or the bass five), and every saved chain is listed to load onto
that strip. They're the same chains as a pad's own menu, so a chain made
on a pad loads on a bus or the master rack, and the other way round. What
a strip can't hold is left out: an EQ loads onto the bass as an empty
slot, and the master rack plays every slot fully wet.

## A strip's channel panel

Click a strip's **name** for its channel panel. On pads and buses:

- **Trim** (+-18 dB) turns the sound up or down *before* its effects. A
  quiet sample can come up here, where the fader only turns down.
- **Drive** pushes it into a console's soft saturation *after* its
  effects: the peaks round off and the body comes up. A little warms it;
  a lot is grit.

On the **Bass** strip it holds **Offset**: the bass up to 10 ms later.
When a kick and a bass that hit together sound thin, slide this until
they sound fullest.

## Gain staging

**Gain staging...** (top of the Mixer, beside Routing) sets every loaded
pad's volume so its loudest hit lands on the same level: **-6 dB** for a
loud kit, **-12 dB** (a good start) or **-18 dB** for lots of headroom.
A pad that's already quieter than that stays at full. It's a level start,
not a mix: balance by ear from there. **Undo** puts every fader back.

## Master strip

Leftmost, always visible, outlined in the accent colour. Volume fader,
the level and peak readouts, and a left / right meter — no
pan/mute/solo, since there's nothing to pan or solo on an already-summed
master bus. Its **FX** button opens the same 3-slot master rack popup as
the toolbar's own [Master FX](../toolbar/toolbar-and-presets.md) button —
one rack, two entry points. At its top, **Preset: Tape & glue** puts a
little console warmth in slot 1 and a gentle compressor in slot 2 (slot 3
stays as it is). Beside it, **Chains** saves the rack's three slots
under a name or loads a saved chain (see below). Under its three slots is **Dust**: one
slider of old record for the whole mix (the top rolls off, it saturates
a little, crackle and hiss come in). Double-click it for off.
Under it, **Speed** is varispeed: everything faster and higher, or
slower and lower, together, like running a tape fast or slow. In the
Standalone the tempo follows; in a DAW it pitches the plugin's sounds
(the decks and tape loops keep their own speed). Double-click for normal.

Under FX:

- **Mono** plays the whole mix in mono while it's lit -- check how it
  holds up on a phone or one club speaker, where anything that cancels
  out in mono disappears. It's only for listening: it isn't saved and
  never reaches an export. **Shift+click** it to hear only the **side**
  (what mono throws away -- reverbs, wide parts); the button reads Side.
- **Low** makes everything under **80**, **120** or **160 Hz** mono
  (pick from its menu; off to start), so kicks and bass sit dead centre
  however wide the rest is. It's saved with the project and applies to
  exports too, after the master fader and before the limiter.

**LUFS** (beside "Master") opens the loudness readings -- how loud the
mix is the way streaming services and broadcasters measure it:

- **Momentary**: the last 0.4 seconds.
- **Short-term**: the last 3 seconds.
- **Integrated**: the whole song since you pressed **Reset** (quiet gaps
  and silence don't drag it down). Press Reset, play the song through
  once, and read it at the end. Streaming services play most music at
  around -14 LUFS, turning louder songs down.
- **Target**: pick what to measure against (streaming -14, Apple Music
  -16, broadcast -23) and the line under Integrated says how many LU over
  or under it you are. Over isn't wrong, it just means the service will
  turn your song down to match.
- **The vectorscope** (the square on the right) draws the stereo picture.
  A thin vertical line is mono; a cloud is wide; something leaning
  toward L or R is louder on that side; a shape lying flat means parts
  are out of phase and will thin out in mono.
- **The spectrum** (along the bottom) shows the whole mix from 20 Hz on
  the left to 20 kHz on the right: a big hump in the lows, a hole in the
  mids, too much fizz up top.
- **Reference track** (the bottom row): **Load...** a finished song you
  want yours to sit next to, then **Hear reference** to switch to it --
  click again for your mix. With **Match level** on, it's turned to your
  mix's loudness when you switch, so you're comparing the sound, not the
  volume. While it plays, every meter here reads the reference. It's
  never in an export, and closing the readings switches back to your mix.
- **True peak (dBTP)**: the highest the waveform has gone since Reset,
  counting between the samples, where a plain peak meter can't see.
  It turns **red above -1**: a song that peaks there can clip once it's
  made into an MP3 or AAC. Lower the master (or the Limiter's ceiling)
  until it stays under.

The thinner, lighter bar inside the master's meter is the **average
level** (RMS), which moves slower and is closer to how loud the mix
feels. The gap between it and the peaks is your punch: a big gap is
dynamic, a small one is squashed.

The master's meter holds its **peak** for a moment (a line that falls
after a second and a half). The small light on top turns **red** if the
output ever reaches 0 dB -- it stays lit until you click the meter, so
you'll see it even if you were looking away. With the toolbar's Limiter
on it shouldn't light at all. Every other strip's meter has the same
peak hold and clip light; a red light there means that one sound is
clipping before it even reaches the master.

Under the fader, **Corr** is the correlation meter: how alike the left
and right sides are. **+1** is mono; most mixes sit between **0** and
**+1**. When the marker goes **red** -- below 0 -- something in the mix
is out of phase and will get quieter or vanish in mono: check it with
**Mono**, then try a pad's **Phase** button or less width.

![The master rack](../../../../assets/screen-shots/master-fx.png)

## Bass, Synth and Turntable strips

At the right end of the console (scroll across to them):

![The last strips: bass, synth and the decks](../../../../assets/screen-shots/mixer-sources.png)

Same Pan/Volume/Mute/Solo/meter as any strip, plus a **Duck** knob: how
far it dips each time a pad marked **D** (duck source, on the pad strips)
plays. Turn it up on the Bass so the 808 makes room for the kick -- the
classic sidechain pump -- or on the Synth for a pumping pad.

### LOOPS

The last strip is the **LOOPS** tab's four [Tape Loops](../loops/tape-loops.md)
together. Its fader, pan, Mute, Solo and meter come after each track's
own Vol and Pan:

- Pull it down to sit the loops under the beat.
- Mute it to drop them all at once.
- Solo it to hear just the loops.

It fades rather than clicks, it follows Solo like any strip (right-click
for **Solo-safe**, a name or a colour), and exports follow it too. It has
no Duck, sends or inserts; each track has its own Reverb and Delay sends
on the LOOPS tab.

### Arrange tracks

After LOOPS, every audio track in ARRANGE has its own strip, named after
the track, as full as the SYNTH strips: fader (with its last 6 dB of
boost), pan, Mute, Solo, a stereo meter, the channel strip (high-pass, EQ,
compressor and character, in the dock when the strip is selected), and an
**Out** choice: the master or one of Buses A-D. Mute and Solo are the same
ones as on the track's header in ARRANGE. Right-click the strip for its
**Sends...** (Reverb 1, Reverb 2 and the delay, taken after the fader), a
link group, **Solo-safe**, the headphone cue, a colour, or **Rename...**,
which renames the track in ARRANGE too.

All of it is heard live and in the song export, and saved with the
project; mixer snapshots keep each track's level, pan, mute, sends and
output. The per-track WAV export stays as recorded, with none of it.

A MIDI track has no strip of its own: it plays through its instrument, so
turn it down on that instrument's strip (SYNTH 1-4, the pads or BASS).
The audio tracks' strips have no insert effects: route a track to a bus
for those.

Right-click a track's strip and pick **Delete track and its clips** to
remove the track. The tracks after it move up one. **Ctrl+Z** in ARRANGE
brings it back.

## Buses A-D

Next to the master: four group buses. Send several sources to one bus and
treat them together -- all the drums through one saturation for glue, the
synth and a deck through a shared delay.

![Routing: every source against Master, Bus A and Bus B](../../../../assets/screen-shots/mixer-routing.png)

- **Routing...** (top left of the MIXER) shows every source -- each pad,
  the Bass, the Synth, both decks -- against **Master**, **Bus A** and
  **Bus B**. Click a cell to send that source there. Everything starts on
  the Master.
- A bus has three **insert slots** (click one for an effect; **Knobs...**
  in the same menu sets its controls), **Pan**, **Volume**, **Mute** and a
  meter. It joins the master before the master rack. Each bus effect's
  **Knobs...** panel ends with a **Mix** slider (how much of the effect
  you hear), and its menu has **Parallel compression (preset)**: send
  your drums to a bus and pick it for thicker drums that still hit. A bus also has a
  **Width** knob (under its name): 0% squeezes everything on it to mono,
  200% spreads it twice as wide; double-click for 100%. The Bass, Synth
  and turntable strips have the same Width knob, beside Duck. **Right-click**
  a Width knob for **Mono below** (off, 80, 120 or 160 Hz): the low end of
  that strip goes mono, so its bass stays centred however wide it is.
- A bus can go into a **later** bus: in **Routing...**, the bus rows at
  the bottom pick the master or a bus after it (Bus A into Bus B, never
  back). Send drums to A and the bass to B, both into C, for one glue
  compressor over the lot.
- A pad sent to its own output in your DAW (multi-out) still goes there,
  not to a bus.

## Returns, sends and ducking

- **Reverb 1, Reverb 2, Delay**: the return strips after the buses. Each
  has a level, a mute and a meter. Click a reverb's name for its
  **Size**, **Damping** and **Width**. Reverb 2 starts as a bigger hall.
  Right-click a return for **Goes to**: the master, as it always has, or
  through Bus A to D, so that bus's effects, fader and pan are on the
  reverb or the delay too -- reverb into a glue bus, or the delay sharing
  a filter with what feeds it. Saved with the project and with a mixer
  snapshot; anything saved before this still goes to the master.
- **Mix Prep** ends with a line for the mix itself: its loudness, and
  whether that is on target, over the target's peak ceiling, or short of
  it. The channels above it are judged on their peaks, because headroom
  is what a channel owes the mix; the mix is judged on loudness, because
  that is what a listener hears. Pick the target in the loudness panel --
  streaming, loud streaming, Apple Music, broadcast, club PA, or tape and
  vinyl -- and each carries its own peak ceiling.

- **Right-click** any pad, the Bass, Synth or a deck, then **Sends...**:
  how much goes to each return. A pad's sends can be **before the fader**,
  so its reverb stays when you pull the pad down.
- **Bounce in place** (right-click a pad or a bus): renders that strip
  with its own effects, puts it on an audio track in ARRANGE, and mutes
  the strip it came from. The sound is committed and the CPU is back.
  Muted, not cleared -- delete the clip and the strip is exactly as it
  was. It needs an arranged song to render and an audio track to land on,
  and it says so when either is missing. The bass, the synth, the returns
  and LOOPS are not offered: each mutes somewhere else, and a bounce that
  could not mute its source would double the sound. An **audio track**
  can be bounced the same way -- its clips, its strip and its effects
  become one clip; if the track you bounce is the last one, the result
  gets a new track of its own rather than landing on top of itself.
  Before it renders, it checks the disk has room and says so, with both
  numbers, instead of leaving half a file behind.

- **Ducking...** (top row): two duck groups. Each **follows** the pads
  marked **D**, the bass, the synth, a deck, or the **sidechain input**
  (route a track to the plugin's sidechain -- in FL Studio, from the
  mixer). **Attack** and **Release** shape the dip; the bar shows how
  far it's dipping now. Right-click a strip, **Ducks with**, to pick its
  group; its **Duck** knob sets how far.

## Snapshots, links and the view

- **Snapshots**: store the mixer in one of eight, and recall it whole or
  **just the mutes** (a mute scene: drop the drums for a bar). The
  **Mixer Snapshot** parameter recalls them from your DAW -- automate it
  in FL Studio to switch mixes through a song. The LOOPS strip is part of
  a snapshot too, so a scene can bring the loops in or drop them out.
  A snapshot keeps faders pushed above 0 dB too (the master's as well).
- Right-click a strip: **Link** (faders in a group move together, mutes
  follow), **Solo-safe** (still heard when you solo something else),
  **Rename...** and **Colour**.
- **Copy this strip's settings**, then right-click another strip and
  **Paste settings**: everything, the EQ, the compressor and de-esser, the
  colour (input, air, mid/side), or the sends. Pasting one part leaves the
  rest of that strip alone -- paste an EQ onto a strip and its own compressor
  stays. One undo step, and you cannot paste a strip onto itself.
- **Zoom** (the slider at the top) makes the strips narrower -- more of
  the mix on screen -- or wider; **Hide unused** hides pads with
  no sample; the bank picker shows another bank's pads (their level, pan
  and mute).
- Every strip shows its level in dB above the fader -- double-click it and
  type one.
  **Undo** takes back a burst of mixer moves in one go.
- **Templates** saves the buses (with their effects), returns and
  ducking, to load into the next beat.
- **Signal Flow** shows how a sound reaches the output; click a step to
  go to it.
- **Export WAV** and **Export Full Song** render the mix the way you
  hear it: each pad's effects, sends and Duck, the buses, the master rack,
  the Master fader and the safety limiter.

## The EQ

Any insert slot -- a pad's, Bus A / B's or the master rack's -- can hold an
**EQ**. Pick it, then choose **Edit EQ...** from the same menu (or click the
slot's button):

- The curve sits over a live picture of the sound. **Before / After** shows
  what goes in or what comes out.
- **Bands 1-4**: drag a round handle sideways for its frequency, up or down
  for boost or cut; the mouse wheel over it makes it wider or narrower;
  double-click puts it back. Each band is a **Bell**, **Low Shelf** or
  **High Shelf**.
- **Low cut / High cut**: the square handles. Turn one on and pick how
  steep it is (12 to 48 dB/oct).
- **Dynamic** on a band: it only moves while its own frequencies are louder
  than the **Threshold**, by up to the **Range** (negative cuts, positive
  boosts) -- tame a boomy note only when it booms.
- **Output** sets the level after the EQ; **Flat** resets everything.

A slot switched to EQ starts flat. The EQ is saved with your project, the
bank, kits and the pad's A/B, and sounds the same in Export WAV.

### Headphone cue

Right-click a strip and choose **Cue in the headphones** to hear it in
your headphones before its fader (a cued strip shows **CUE**; several can
be cued). In the Standalone the cue plays on **outputs 3+4**: turn them on
in Options > Audio/MIDI Settings > Active output channels, and plug the
headphones into those outputs. In a DAW, enable the plugin's **Cue**
output. With nothing cued the headphones get the main mix. **Headphone
cue** in the same menu shows where it's playing, sets its level and
uncues every strip.

### Convolution Reverb and switching inserts

The **Convolution Reverb** insert plays the sound of a space from an
impulse response: **Space** is Room, Plate, Hall or **Your own** (right-click
the slot > **Load your own impulse response...**; one impulse for every
convolution slot, saved with the project), **Pre-delay** holds it back up to
200 ms, **Mix** blends it in.

Right-click any insert slot and choose **Learn MIDI to switch it on and
off**, then press a controller button: each press switches the effect.
In ARRANGE an automation lane can move **Insert on / off** too (above the
middle is on).

### Timing

Right-click a pad's or the bass's strip and choose **Timing** to play its
sequenced notes early (ahead of the beat) or late (behind it), 20 ms to
half a second, or type a time. Pads played live still sound at once.
