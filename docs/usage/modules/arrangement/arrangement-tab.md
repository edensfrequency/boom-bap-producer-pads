[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# ARRANGEMENT tab

![The ARRANGE tab](../../../../assets/screen-shots/arrange-tab.png)

Build a timeline out of your 4 kit banks (see [The pad grid & sample
browser](../pads/pad-grid-and-browser.md) for what a bank is) — sections you can
arrange into a song structure instead of switching banks by hand.

The toolbar is one row: on the left Play (standalone), **Use as DAW** (or
the DAW-timeline switch in a DAW), Follow, the grid, the time display and
where the song is; on the right Undo / Redo, Scenes, Song, Export, the
format switch, zoom and help. Everything that adds something sits next to
the tracks: **+ Add** above the track names, and **+ Automation**,
**+ MIDI track** and **+ Audio track** in the strip under the timeline.

- **+ Add** (above the track names) — adds a new section (4 bars, same
  bank as the last section you added).
- **Double-click** a section, or right-click and choose **Rename...**,
  to give it a name (e.g. "Intro", "Chorus") — leave it blank to fall
  back to showing which bank it plays.
- **Drag a section's right edge** to resize it, in whole bars.
- **Drag a section** to reorder it within the timeline — a gold line
  shows where it'll land.
- **Right-click → Edit Next Action...** to choose what happens when a
  section finishes:
  - **Continue to Next** (default) — play the next section in order.
  - **Jump to Entry...** — jump to a specific other section instead. The
    section shows a curved arrow to its target, plus a small "-> N"
    label.
  - **Hold Forever** — repeat this section indefinitely. Shown with a
    small looping-arrow icon on the section itself.

  ```mermaid
  flowchart TD
      A["A section finishes playing"] --> B{"Its Next Action?"}
      B -- "Continue to Next\n(default)" --> C["Play the next section\nin timeline order"]
      B -- "Jump to Entry..." --> D["Jump to whichever\nsection was chosen"]
      B -- "Hold Forever" --> E["Repeat this same\nsection indefinitely"]
  ```
- **Right-click → Pattern** picks which of the bank's 16 patterns the
  section plays ("Whatever the bank is on" leaves it to the bank). The block
  shows it as "/ P3".
- **Right-click → Key** plays the section's synth part and bass line a few
  semitones up or down (-5 to +6) -- a key change for a chorus or a last
  section. The block shows it as "/ +2".
- **Right-click → Duplicate** adds a copy of a section right after it;
  **Right-click → Delete** removes it.
- Each section's block width is proportional to its length in bars, so
  longer sections are visibly wider.
- **The view:** a ruler with bar numbers along the top and **Zoom in**,
  **Zoom out** and **Fit** (the whole song in view). The button beside
  them switches to the **Compact** view (plain blocks, no ruler) and back. **?** explains the
  tab in a few lines.

**Arrangement Mode** (toolbar toggle, next to Limiter, or the **Turn On**
button in the bar that says it's off) turns the timeline on: while it's on, playback advances through your sections automatically
following each section's Next Action — a gold highlight shows which one
is currently playing — and the SEQ tab's A/B/C/D bank buttons are
disabled, since the timeline is what's driving bank switches now. Turn
it back off to return to switching banks by hand.

## Sections, round two

- **Select** a section by clicking it; **Ctrl**-click adds or removes one,
  **Shift**-click selects a run. Right-click settings apply to all of them
  where that makes sense.
- **Right-click** a section for more:
  - **Type** (Intro, Verse, Hook, Bridge, Break, Drop, Outro) and
    **Colour** -- a type brings its own colour.
  - **Repeats** -- play it up to 8 times before moving on.
  - **Bass** and **Synth** -- leave them as they are, make them silent in
    this section, or switch to one of their 16 slots.
  - **Mute pads...** -- tick the pads that sit this section out.
  - **Tempo...** -- the section's own BPM, and a ramp from the section
    before. The standalone plays it; in a DAW the DAW's tempo leads.
  - **Pickup** -- the drums come in only for the last 1-3 beats of its
    first bar.
  - **Drop-out** -- the drums stop for the last 1-4 beats of its last bar:
    the gap before a hook. An orange mark runs along the end of the block.
  - **Comment...** -- a note on the section (a lyric idea, "add a riser
    here"). The block shows a small note; hover over it to read it.
  - **Mixer snapshot as it starts** -- recall one of the MIXER's snapshots.
  - **FX preset** -- treat the whole mix while this section plays, and
    switch it back off when the section ends. The change fades over a few
    milliseconds, so it never clicks. Section FX are in your exports too,
    but not in stem exports, which leave them out the same way they leave
    out the master rack.

    | Preset | Sound |
    |---|---|
    | **Hi-pass** | The low end drops away, which suits a build into a hook |
    | **Lo-fi** | Dull and crunchy: a lower sample rate and fewer bits |
    | **Telephone** | Thin, mid-only and a little driven |
    | **Room**, **Hall**, **Stadium** | Reverb on everything, from small to huge |
    | **Vinyl** | A narrower, softer record with hiss and the odd crackle |
  - **Play from here**, **Loop this section** (or the selection),
    **Split** before one of its bars, **Merge with the next section**.
  - **Skip this section** -- the song plays straight past it, and the
    section keeps everything you set on it, so you can hear the song
    without its bridge and put the bridge back with one click. A skipped
    section is hatched on the timeline, and it is left out of what you
    export. In a DAW (or with **Use as DAW** on) the bar numbers belong to
    the timeline and cannot move, so the section stays where it is and
    plays silent instead -- your audio clips over those bars keep playing.
    **Play this section again** puts it back in the song.
  - **Length** -- **Half the bars** or **Double the bars**, on everything
    you have selected. Halving stops at one bar, doubling at 64.
  - **Select every Hook** (it names this section's type) -- selects every
    section of that type, so the next setting you pick on this menu applies
    to all of them. Sections with no type pick only themselves.
  - **Duplicate after it** -- the copy lands right after the section you
    copied (**Ctrl+D** does the same), so building verse two out of verse
    one is one click, not a click and a drag.
  - **Insert a section before** / **Insert a section after** -- a new
    section next to this one, starting with its type, length and bank and
    nothing else.
- **Edit Next Action...** also has **Random section** and **Stop (the end
  of the song)**, and a Jump can be taken a set number of times, then the
  song goes on.
- Each block shows a small picture of its pattern; the strip above the
  timeline is the whole song in its colours with an energy line -- click
  it to scroll there.

## The whole song: Song...

**Song...** in the header has everything about the song as a whole.

### Start from a template

**Start from a template** lays out a whole song, with drop-outs leading
into the hooks:

| Template | What you get |
|---|---|
| **Boom bap song** | Intro, verse (16), hook (8), verse (16), hook (8), bridge, hook, outro -- 72 bars |
| **Short song** | Intro, two 8-bar verses and hooks, outro |
| **Hook first** | Opens on the hook: intro, hook, verse, hook, verse, hook, outro |
| **Beat tape** | A short instrumental: intro, the beat, a break, the drop, outro |
| **Long loop** | 32 bars of one beat to write or freestyle over |

Verses play bank A and hooks bank B, so make your hook beat on bank B. A
template replaces the sections there (it asks first); **Undo** brings
them back.

### Build a song from my patterns

**Build a song from my patterns** writes the song for you from what's
already in your project. Pick a length:

| Choice | What you get |
|---|---|
| **Classic** (about 3 minutes) | Intro, verse, hook, verse, hook, bridge, hook, outro |
| **Short loop** (about a minute) | Intro, verse, hook, outro |
| **Extended** (about 4 minutes) | Classic with a longer intro, outro and last hook |

It looks at your patterns rather than filling in a fixed shape:

- **Banks.** Verses use the first bank that has a beat, and hooks use the
  next one. A third bank becomes the bridge. If you've only made one beat,
  the whole song uses it.
- **Intro and outro.** The kick and snare wait while the hats and anything
  else play. If there's a bass line or synth part, the drums wait instead
  and the music plays. If there's both a bass and a synth, the bass comes
  in with the first verse.
- **Into each hook.** If the verse's bank has a second pattern slot with
  hits, a bar of it plays as a fill. Otherwise the drums drop out for the
  last 2 beats.
- **Bridge.** With no third bank, the hook's beat plays with the kick and
  the bass taken out, as a breakdown.
- **One beat only.** The extra percussion (claps, open hats, shakers)
  waits until the hook, so the hook lifts.
- **Section FX.** The intro gets **Lo-fi** when only the music plays, or
  **Hi-pass** when the drums do. Each fill bar gets **Hi-pass**, so it
  builds into the hook. A breakdown gets **Room** and the outro **Vinyl**.
  Untick **With Section FX** at the bottom of the menu for a song without
  them.

If your beat is only a kick and a snare, and there's no bass or synth,
the intro plays them rather than going silent.

It knows which pad is the kick, snare or hat from the pad's name (`Kick`,
`BD`, `hh`...) or from the colour **Name and Colour by Sound** gave it. Run
that first if your pads have plain file names. Every section it makes has
a comment saying what it did, so you can see it and change it. It replaces
the sections there (it asks first); **Undo** brings them back.

### Fit to a length

**Fit to a length...** asks how long the song should be -- type `3:00`.
Sections of 4 bars or more stretch or shrink, 4 bars at a time, until the
song is as close as it gets; short ones (a 2-bar intro) stay as they are.
**Undo** puts it back.

### Beat tape mode

**Beat tape mode** puts a bar (or two) of silence after each section, so
the arrangement plays as a run of separate beats -- the way a beat tape
plays -- instead of one song. Not while **DAW timeline** is on.

### Save and load an arrangement

**Save arrangement...** keeps the sections, the loop, lanes, automation
and markers in a `.bbarrange` file; **Load arrangement...** brings them
into another project, replacing its sections (**Undo** brings them back).
Sections play banks and patterns by number, so they play whatever that
project's banks hold.

## Lanes and automation

Under the sections are your tracks. The pattern sequencer's three parts --
**DRUMS**, **BASS** and **SYNTH** -- have rows of their own, but they are
**off until you ask for them**: most songs here are built from tracks, and
those three rows were being spent on parts that weren't playing. Turn them on
from any track's right-click menu (**Show the DRUMS, BASS and SYNTH rows**) or
from **Ctrl+K**. They also come back on their own if you mute or solo one of
them, so a part never goes quiet with no row to say so. With them hidden your
tracks count from 1, and they leave the **SONG** list and the Inspector's track
menu with the rows.

With the rows showing, each cell says what that section does with the part;
click it to change it. **M** mutes a part for the whole song, **S** solos it.

**A track can be a part.** Right-click a track and pick its instrument --
**Pads**, **Bass** or **Synth 1** to **4** -- and every MIDI clip on that track
plays through it, with its own patch and its own mixer strip. That is where the
three rows' work goes: a drum track, two synth tracks and a bass track, each
with clips you can move, copy and quantise, instead of three fixed rows.

**+ Automation** (in the strip under the timeline) adds a lane for a mixer level (the master, bass, synth,
a deck, a bus, a return, or a pad). Click to add a point, drag to move it,
hold **Alt** and drag across the lane to draw a run of points (one per grid
step), right-click one for **Remove this point** and for the **shape** it uses to
reach the next point: a straight line (as before), **ease** (slow at both
ends), **hold, then move**, **move, then hold**, or **hold, then jump** for a
stepped change. The points themselves stay where they are -- only the path
between them changes. Or turn on **R**, play the song and move that
level in the MIXER -- the lane records it.
After you move a supported MIXER fader, **+ Automation** offers **Last
touched**. Choose it to add a lane for that fader.

Right-click a lane *away from* any point for **Snap the height to**: off (the
default -- the value is wherever the pointer is), **off / on**, or 3, 4, 5, 9
or 13 even steps. With a grid chosen, every point you draw or click lands on
one of those heights, so a staircase comes out as a staircase and an insert's
on / off lane only ever reads on or off. It is a drawing aid: the points are
ordinary points, and nothing about the project changes when you turn it off.

Automation for an insert's **on / off** follows the effect it was drawn for.
Empty that slot and the lane goes with the effect; put a different effect in
the slot and the lane stays, still switching that place in the chain; swap two
slots and their lanes swap too.

### Time signature

The box beside the grid sets the song's time signature -- 4/4, 3/4, 5/4,
6/8 or 7/8. It is the **same** setting as the SEQ tab's **Meter**, so there
is only ever one time signature: sections, bank switches, the count-in and
the exports all land on its bars. Zoom in and the ruler shows the beats
inside each bar.

### Setting a tempo

Wherever Pads asks you for a tempo -- a section's **Tempo...**, a mark on the
tempo lane -- you get the same chooser:

- The **number** is the tempo in BPM. Click it and type.
- **-1** and **+1** nudge it a beat at a time.
- **/2** and **x2** halve and double it -- half time in one click.
- **Tap** takes the tempo from you tapping in time with the music: four taps
  is enough, and leaving a gap of more than three seconds starts the count
  again.
- **Use the project's** (sections only) hands the section back to the
  project's tempo.

Every tempo here runs **40 to 200 BPM** -- the range of the music this plugin
is for. **/2** and **x2** stop at those ends rather than landing somewhere no
song lives. The section inspector's own tempo slider reads **Project** at its
very bottom notch and a real tempo everywhere else; it used to show numbers
under 40 that the plugin then played at 40.

### The tempo lane

The **TEMPO** row sits under the section blocks and holds the song's tempo
changes. Unlike a section's own tempo, a mark can land on any bar.

- **Click an empty bar** to put a tempo change there, and type the BPM.
- **Click a mark** to change it.
- **Right-click a mark** for **Ramp from the mark before** -- a gradual slide
  across the bars between the two instead of a jump -- and **Remove this
  mark**.
- **Right-click anywhere** in the lane for **Half** or **Double the tempo of
  every mark**, and **Clear the tempo lane**.

Marks are diamonds on the tempo line: gold where the tempo steps, red where
it ramps. The line is drawn to the lane's own range, so a song that moves
between 88 and 92 BPM still shows the shape of the change.

A section that has its own tempo keeps using it -- the lane fills in
everywhere else, and the project's tempo plays where the lane says nothing.
In a DAW, the DAW's tempo still leads.

### Getting around

**Zoom to fit** fills the visible width with the bars you have selected --
Shift-drag a stretch on the ruler -- and scrolls to the first of them. With
nothing selected it fits the whole song, as it always has.

**Follow** has three settings, and the button says which one you are on:

- **No follow** leaves the view where you put it.
- **Follow** slides the view along so the playhead stays in sight.
- **Follow by page** turns a whole screen at a time, so the bars hold still
  while you read them.

Pads remembers your choice between sessions.

### Automation lane menu

Right-click an automation lane's row beside the timeline for the whole
lane:

- **Clear this lane** empties its points and keeps the lane, its target and
  its **R** arm.
- **Lane height** draws this lane short, normal or tall. A small move is a
  flat line in a normal lane and easy to read, and to draw, in a tall one.
  It is saved with your song.
- **Clear bars X-Y** empties only the bars you have selected (Shift-drag on
  the ruler selects a stretch).
- **Copy bars X-Y** takes the shape in the selection -- the points and their
  curves, measured from the start of the stretch.
- **Paste ... at bar N** puts that shape down at the selection's start, or at
  the playhead when nothing is selected. It clears the bars it lands on
  first, so pasting twice in the same place is the same as pasting once, and
  it tells you when the shape came from a different target.

## Views

![Clip Launch Arrange](../../../../assets/screen-shots/arrange-view-launch.png)

The **View** dropdown (beside **+ Add**) changes how the tab is laid out. It
is an ordinary dropdown, like **Grid**. Every
view is the same timeline: the song, zoom, scroll, selection and playback do
not change when you switch, and the one you pick is remembered for next time.

- **Classic Song Editor** - the bar ruler, the sections, the part and audio
  tracks with Mute / Solo / Record, coloured clips and the playhead. The
  tracks stretch to use the height, so a short project leaves no empty block.
- **Clip Launch Arrange** - the scenes (click one to cue it at the next bar)
  and LAUNCH (banks, pattern slots, tape loops, Record launches) in a pane
  beside the timeline. Right-click the scenes for when they land. The scene
  list is one column while the sections fit the pane and splits into two when
  they do not, so a long song never hides a section off the bottom.
- **Rack + Timeline** - a pane on the left lined up with the lanes: what each
  part plays in the current section, and for each MIDI / audio track its
  instrument, a level slider, a pan slider and a meter. Click a track to change
  its instrument or colour.

  ![Rack + Timeline](../../../../assets/screen-shots/arrange-view-rack.png)
- **Track Lane Focus** - tall lanes and tall automation lanes for drawing and
  editing, and a larger MIDI clip editor.

  ![Track Lane Focus](../../../../assets/screen-shots/arrange-view-focus.png)
- **Performance Timeline** - the sections as scenes across the top, each as
  wide as its bars, to cue while playing. **+ Intro**, **+ Verse**, **+ Hook**,
  **+ Break** and **+ Outro** add a section of that type at the end of the
  song.

  ![Performance Timeline](../../../../assets/screen-shots/arrange-view-performance.png)

When the window is too narrow for a side pane, the timeline keeps the room and
the pane is left out until the window is wider. **Scenes** in the toolbar still
opens the full-page scene view in any view.

## Playing it

- **Play** / **Stop** (the standalone; Space too). In a DAW, its own
  transport plays it.
- **Click the ruler** to play from that bar; **right-click** it to add a
  **marker**, or to rename or delete one.
- **Follow** keeps the playhead in view. **DAW timeline** makes the DAW's
  bar the song's bar, so moving the DAW's playhead (FL Studio's song
  position too) moves the song.
- **Scenes** shows the sections as big buttons: while playing, click one
  and the song goes there at the next bar. **Right-click the grid** to choose
  when a scene lands - Now, 1, 2 or 4 bars, counted from when playback started
  - so it can arrive on the phrase instead of in the middle of it. The same
  menu can **cue a stop** on that boundary. One bar is the default, as it has
  always been.
- The time label shows where the song is and how long it is; **Bars** /
  **Time** switches the ruler. **Grid** sets what sections and points snap
  to.
- **Tails ring on** when a section changes bank: a long sound still
  playing as the new section starts (a crash, a held chord, an 808)
  carries on with its own sample instead of being cut, for up to 8
  seconds, while the new bank's pads play over it. It goes through the
  pad's current settings (filter, envelope, effects), which now belong
  to the new bank. A time-stretched pad still stops at the change.

### MIDI clip editor shortcuts

Double-click a MIDI clip to open the editor, then click a note to focus
the grid and select it.

- **Left/Right** moves the selected note one sixteenth note. The whole note
  must fit inside the clip.
- **Up/Down** transposes by one semitone. Hold **Shift** to move one octave.
  The editor scrolls vertically to keep the note in view.
- **Alt+Left/Right** shortens or lengthens the selected note by a sixteenth,
  keeping its start in place.
- **Ctrl+D** places a copy immediately after the selected note if the whole
  copy fits. The copy becomes selected.
- **Ctrl+Left/Right** selects the previous or next note by start time.

- **Escape** cancels an active note drag or clears the note selection.
  Press Escape again with no note selected to close the editor.

### Arrangement timeline shortcuts

**Shortcuts:** Space play / stop, Delete, Ctrl+D duplicate, Ctrl+Z /
Ctrl+Y undo / redo, Ctrl+A select all, Left / Right select (Shift extends,
Ctrl moves the section), Enter play from the selection, L loop, F2
rename, + / - zoom. Keys 1-9 and 0 jump to your markers in order;
Home goes to the start, End to the last section.

### Audio clips

Under the part lanes are two **AUDIO** lanes. Drop audio files on them
(WAV, AIFF, FLAC, MP3, OGG, REX) and each plays from the bar you dropped it
on; drop several and they line up one after the other. Drag a clip to move
it, or onto the other lane. Right-click a clip for louder or quieter (3 dB a
step), fades in and out, move to the other lane, duplicate after it,
delete, or ripple delete (later clips on its lane move up to close the gap).
**M** beside a lane mutes it; the mixer's **LOOPS** strip mutes and solos
all the clips. Clips are in the song export and saved with the project, and
play at their own speed (they don't follow tempo changes).

**Hide this track** takes a track off the timeline while it keeps playing,
exporting and mixing exactly as it did -- useful once a song has more tracks
than fit on screen. The same menu has **Hidden tracks**, which lists them by
number and name so you can bring one back, and **Show every track**. The
last visible track cannot be hidden.

**Lock track** protects a track you have finished with. Its clips keep
playing and you can still mute, solo and mix it, but they cannot be
dragged, trimmed, faded, nudged, pasted into or deleted -- so a stray drag
on the drum lane cannot move anything. A padlock shows on the track's row,
right-clicking one of its clips tells you the track is locked and offers
**Unlock the track**, and the lock is saved with the song. Dropping a file on
a locked track is refused too, with a message -- a dropped file leaves nothing
on screen to explain where it went.

**Move track up** and **Move track down** (on a track's right-click menu)
swap it with the track above or below: its clips, name, colour, instrument,
mute, fader, pan and mixer strip all come with it. **Ctrl+Z** puts it back.
It is refused while a take is recording.

Right-click a track's name for its instrument, its colour, or **Delete
track**: the track and its clips go, and the tracks below move up.
**Ctrl+Z** brings it back. Adding a track can be undone the same way.

**Copy this track and its 4 clips** makes a second track with the same name
(plus " copy"), colour, instrument, mute, lock, fader, pan and mixer strip, and
every clip placed again at the same bar with its own trim, gain, fades, tempo
and repeats. Use it to layer a part, or to try a different treatment of it
without losing the first. The copy lands at the bottom of the list -- move it
where you want with **Move track up**. It is refused with all sixteen tracks in
use, or while a take is recording.

**Delete the 3 empty tracks** clears every track with nothing on it at once, so
the leftovers from recording and importing do not pile up. The menu counts them,
it is greyed out when there are none, one track always stays, and **Ctrl+Z**
brings all of them back in one go.

**Repeat** (in a clip's menu) plays the same clip 2, 4, 8 or 16 times in
place, instead of dropping the file over and over. A repeating clip is drawn
with a thin line at each pass and an **x4** in its corner. Its fades still run
once -- in at the very start, out at the very end -- and dragging its edges
still trims one pass, so the whole thing follows. Split is only offered on a
clip that plays once.

**Fades > Shape** sets how both of a clip's fades curve: straight, **ease**
(slow at both ends), **hold, then move**, or **move, then hold** -- the same
four shapes the automation lanes use. A straight crossfade between two held
pads dips in the middle; an ease-shaped one does not. The fade line drawn on
the clip follows the shape, so you can see what you will hear.

**Line up with the grid** moves every picked clip to its nearest grid line
and tells you how many it moved -- for clips that arrived off the grid from
a recording, a paste, or a drop with the grid off. Nothing moves before the
start of the song, and with **Grid: off (free)** there is no line to go to,
so the item is greyed out.

**Reverse** plays an audio clip backwards -- the reversed cymbal into the
hook. Your file is not touched: it is reversed as the clip is made ready,
like the gain and the fades, so the fades still run in at the start of what
you hear and the clip shows `<<` before its name. Repeats play the same
backwards pass each time. It is for audio clips, not MIDI ones.

**Left** and **Right** nudge the picked clips along the timeline: by the
grid, by a whole bar with **Shift**, and by a sixteenth of a bar with the
grid off. They stop at the start of the song, keeping the gaps between the
clips you picked. With no clip picked, the arrows move the section
selection as they always have.

**Colour** gives a clip one of the eight pad colours instead of its track's
-- colour the verse loops one way and the choruses another and the shape of
the song reads straight off the lanes. **Its track's colour** puts it back.
With several clips picked, it colours the lot.

**Rename...** gives a clip your own name - "verse break", "take 3" - so
four placements of the same loop read as four different parts. Leave the
name empty to go back to the file's name. The menu's header and the rename
box still show the file the clip plays.

**Mute** (in a clip's menu) takes the clip out of what plays and what you
export, and leaves everything else about it alone -- its gain, fades, trim
and repeats are all still there when you unmute it. A muted clip is drawn
hollow, with no waveform, so it reads differently from a muted track (which
dims everything on it). With several clips picked, Mute takes the lot.

**Place & trim exactly...** types the numbers instead of dragging them: the
bar the clip starts on (bar 1 is the song's start), how far into the file it
starts, and how long it plays. Leave a field empty to keep what it has. The
file's own length holds the rest in range, so you can't trim past its end.

**Make its own file** writes this clip -- its trim, repeats, tempo-follow,
gain and fades all baked in -- to a new WAV in **Boom Bap Captures** and points
the clip at it. Use it when a placement should stop following the file the
other copies share. The clip keeps its place in the song; everything that was
baked in resets, because the file now holds it.

To make room, right-click bare track and choose **Insert room on this track**
or **on every track**: 1, 2, 4 or 8 bars, with the clips at or after that bar
moving later. (Ripple *delete*, in a clip's own menu, is the opposite.)

**Several clips at once:** **Ctrl-click** adds a clip to the selection and
**Shift-click** takes the run between them, the same way the section blocks
work. Every picked clip is outlined. Copy, paste, duplicate and delete -- from
the menu or with **Ctrl+C**, **Ctrl+V**, **Ctrl+D** and **Delete** -- then act
on all of them, keeping the gaps between the clips and the spacing between
their tracks: a duplicated passage lands immediately after itself, and a paste
lands where you click. Right-click a clip that *isn't* in the selection and
the menu is about that clip alone. **Esc** clears the selection.

### Launching

**Scenes** shows the sections as buttons and, under them, **LAUNCH**:
the banks, the 16 pattern slots and the four Tape Loops. Click one and it
comes in at the next bar (it blinks while it waits); click a playing loop
to stop it at the bar. Turn on **Record launches**, play with Arrangement
Mode off and launch things; when you stop, what you played is added to the
end of the song as sections, each with its bank, pattern and loops. A
section's right-click menu has **Tape loops** to choose which loops it
plays (or leave them as they are); exports follow it.

### Selecting bars

**Shift-drag on the ruler** to select whole bars across every lane: the
sections, automation, markers and audio clips under them. Right-click in
the selection to **Copy**, **Cut** or **Delete** it (the song closes up),
**Duplicate** it after itself, **Paste** copied bars at the bar you clicked,
or **Export** those bars as a WAV. The ruler's right-click menu pastes
anywhere else. Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D and Delete act on the
selection; Escape clears it. Sections are split where the selection cuts
them, and an audio clip goes with the bars it starts in. Each edit is one
undo step.

### Bouncing

Right-click a section, a selection of bars, or the ruler (for the whole
song) and choose **Bounce to a LOOPS track** or **Bounce to a pad**. The
bars are rendered as a seamless loop (tails wrap round to the start) and
loaded there: a LOOPS track plays it in time with the song once you press
its Play; a pad of the bank that's playing gets it to chop. The WAV is
kept in Music > Boom Bap Recordings > Bounces.

### Consolidating

Right-click a bare part of an audio track and choose **Consolidate this
track**: 4, 8, 16 or 32 bars from where you clicked. Everything on that
track over those bars -- trimmed, gained, faded, repeated, each clip at
its own tempo -- is rendered into one file and one clip that sounds the
same and is one thing to move. **Consolidate every track** does the same
span across every audio track that has two or more clips in it; a track
with a single clip is left alone rather than copied. The item stays
greyed until there is something to join, the new file is cut to the bars
the clips actually cover, and the WAV goes to Music > Boom Bap Captures.

### Markers from the sections

Right-click the ruler and choose **Markers from the sections** to get one
marker per section, at its first bar, named for it (or "Section 2" where
a section has no name) -- ready for the number keys. Markers you typed
between sections stay exactly where they are. If any marker of yours sits
on a section's first bar it cannot be told from one this made before, so
you are told how many would be renamed and asked before anything changes.

### Music video

**Export...** > **Music video (MP4)** makes a video of the song with a
visualiser: choose 16:9 (landscape), 9:16 (portrait, for phones) or 1:1
(square), type the title and artist shown in the middle, and choose where
to save it. A progress window shows how far it's got (Cancel stops it).
The video is 1080p at 30 frames a second, made with Windows' own encoders.

### Dragging the loop, and MIDI songs

On the ruler, drag the shaded loop to move it, drag its start or end to
resize it, or **Ctrl-drag** to draw a new one; it snaps to whole sections,
and a plain click still plays from that bar. Set one with the **Loop** button,
by right-clicking a section (**Loop this section**), or with **L** over a
selection.

The song goes round the loop until you turn it off: the sections, the patterns
they play and the audio clips over those bars all loop together, and the seam
keeps time -- the loop never drifts a fraction of a bar later each pass.
Recording into a track is left alone: a take is never cut off by the loop. A
song made only of clips, with no sections, has nothing to loop yet, and a
section in a time signature other than 4/4 can sit out of step with the loop,
because the timeline counts four-beat bars.

**Song...** > **Open a MIDI file as a song** turns a multi-track MIDI file
into patterns (bars that repeat share one) in the bank that's playing,
sections that follow the file, the bass line and the synth part.

**Stretch to** (in a clip's menu) time-stretches a clip to exactly 1, 2, 4 or 8
bars of your song, pitch kept -- the quick way to make a loop of unknown length
fit the bar grid without working out its tempo first. Repeats count: a clip set
to play twice is stretched so that both passes together fill the bars you chose.
Lengths the stretch cannot reach (it goes down to a quarter speed and up to four
times) are greyed out rather than giving you a clip that is nearly right.

**Fades > Crossfade with the clip it overlaps** sets both fades at once where
two clips on a track run over each other: the earlier one fades out and the
later one fades in across exactly the overlap, which the menu shows in seconds.
It is greyed out when the clip overlaps nothing, and it is not offered for a
clip that sits wholly inside another -- fading the outer one out at the inner
one's start would silence the rest of it.

**Quantise notes to** (on a MIDI clip's menu) pulls its notes onto a grid --
1/4, 1/8, 1/8 triplets, 1/16 or 1/16 triplets -- without opening the note
editor. The notes keep their lengths and velocities, only this placement of the
file changes, and the plugin says how many moved (or that they were all on the
grid already).

**Transpose notes** (on the same menu) moves the whole clip's notes by an
octave, a fifth, a tone or a semitone, up or down. Timing and velocity are left
alone. A note that would run off the end of the keyboard stays where it is
rather than piling onto the last key, and the plugin says how many did -- so a
chord never quietly changes shape.

A clip's right-click menu has **Follow the song's tempo**: the clip is
stretched to the song's tempo, pitch kept, and follows when it changes (its
tempo from its file name, or the song's when you switch it on).

To **record into a lane**, right-click an empty place on it: **Record the
input here** or **Record the plugin's own output here**, then **Until I
stop** or 1, 2, 4 or 8 bars. The song plays from a bar before and the
recording starts exactly on the bar you clicked (a red line while it
waits, a red block while it records). The take becomes a clip there,
saved in Music > Boom Bap Recordings. Stop the song, or choose **Stop
recording**, to end an open take (four minutes at most). The input needs
an audio input: the Standalone's audio settings, or a track routed into
the plugin's sidechain input in a DAW.

## Exporting the song

**Export...** in the header: the song as one WAV with a marker at each
section (named by the section), its **stems** (one WAV per sound across
the song), **each section as its own loop**, or **MIDI** with a track per
pad, the bass and the synth, or a **beat tape**: each section, all its
repeats, as a numbered track ("01 Intro.wav") with a playlist. The SEQ
tab's **More... > Export options**
set the bit depth, sample rate, normalise and tails for all of them.


**Export... > Everything for another app, in one folder...** writes a
folder called "Boom Bap Delivery" with the lot in it: `Mix.wav` (the whole
song as one file), a `Stems` folder (one WAV per sound, all the same length
as the mix), `Song.mid` (a track per pad, the bass and the synth),
`Arrangement.png` (the sheet below), a `Samples` folder holding copies of
what your pads are playing, numbered by pad, and `What is in here.txt`
naming the tempo, what was written and what was not. Hand the folder to a
mix engineer, or open it in another app. The samples are copies: your
originals stay where they are, and a pad whose file has moved since you
loaded it is listed in the note rather than silently left out. With no song
arranged yet you still get the samples; with nothing loaded at all the
plugin says so instead of making an empty folder.


**Every save dialog opens where the last export went.** Pick a folder for a
bounce once and the next render, stem folder, MIDI file or kit starts there --
across all the tabs, and across restarts. It is remembered for this computer
only, never inside the project, so a song opened on another machine does not
drag a path that is not there. If that folder has since been deleted or its
drive unplugged, the dialog falls back to where it always used to open.

**When an export finishes, the box offers to show it.** Press **Show it** and
the file or folder opens in Explorer, selected. Press **Close** and nothing
happens. Exports that used to say nothing at all when they worked -- the
pattern WAV, the full-song WAV, the pattern MIDI, the kit and the SFZ kit --
now confirm where they wrote.

Choose **Export... > Printable arrangement sheet (PNG)** to save the song tempo and section order as a printable image. The sheet includes each section's bars, repeats, transpose, FX, notes and lyrics. Open the PNG in an image viewer to print it.

## Scoring to picture

In **ARRANGE**, select **Video...** and open a local video. Drag **Start bar**
to place it in the song, and use the two **Trim** handles to choose the part
that plays. Use **Place...** to enter exact values or select **Use playhead**
to move the video's start to the current song position. **Reset trim** restores
the full file at its current placement. Exact entry uses bar 1 or later,
a nonnegative trim start, and a later trim end. Leave the end blank to play
through the end of the file. With a readable video, the exact trim values
must also fit its duration. Pad projects remember
the video path, start, and trim. The reference clip plays in the Arrange
preview. **Music video (MP4)** exports a visualizer generated from the mix.

To capture a deck performance, right-click an audio lane at the punch-in bar and choose **Record Deck 1 here** or **Record Deck 2 here**. Choose a length and perform while ARRANGE plays. The take includes the crossfader and deck inserts and ends up as a stereo clip.
