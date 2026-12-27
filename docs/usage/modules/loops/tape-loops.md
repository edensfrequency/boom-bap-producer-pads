[&larr; Back to LOOPS](README.md) | [All feature guides](../README.md)
<hr>

# Tape Loops

![The LOOPS tab](../../../../assets/screen-shots/loops-tab.png)

Open the **LOOPS** tab (top row, after PERFORM). There are four tracks
side by side.

## Workspace views

![Expand Edit view](../../../../assets/screen-shots/loops-view-expand.png)

The **Workspace** row at the top of the tab changes how the four decks are
laid out. It is the same four decks every time: what is loaded, what is
playing and every knob stay as they are, and the view you pick is remembered.

- **Decks + Mixer** - the four decks side by side, with the studio mixer under
  them.
- **Expand Edit** - one deck large: its waveform with a time ruler, an info
  card, play/record, sync and speed buttons and all five knobs. Pick the deck
  with the **Deck 1-4** buttons, magnify the waveform with **Zoom +** (up to
  16x) and **Zoom -**, and move along it with the mouse wheel. **Collapse**
  goes back to Decks + Mixer. The other three decks are slim rows with an
  **Expand** button. You can also double-click a loaded waveform to expand it.
  Expand Edit also has the deck's **clip edit** row - **Loop**, **Start**,
  **End**, **Fade In**, **Fade Out** and **Gain**. Start and End are the
  waveform's own handles as well: drag them, and what falls outside the region
  is dimmed rather than removed, so dragging back brings it in again. **Loop**
  off plays the region once. All of it is saved with the song.
- **The cue marker.** Right-click the waveform in Expand Edit for **Set the cue
  here**, **Start = cue**, **End = cue** and **Clear the cue**. The cue is a
  teal line with a small flag - a place in the loop worth remembering, such as
  the bar a break starts on. It does not change what plays: it marks the spot,
  and the two snap commands move the region's Start or End onto it. One cue per
  deck, saved with the song.
- **List** - one row per deck and a **Loop detail** panel for the one you
  pick. **Open in Expand Edit** jumps to the large view.
- **Grid** - scenes as rows and the four decks as columns, for performing. See
  [The Grid and scenes](#the-grid-and-scenes) below.

![List view](../../../../assets/screen-shots/loops-view-list.png)

## The Grid and scenes

![Grid view](../../../../assets/screen-shots/loops-view-grid.png)

A **scene** is one row of the Grid: the loop each of the four decks should hold,
or nothing. Launch a scene and the decks change to match it.

- **Add Scene** makes an empty row. **Capture decks** makes a row from the loops
  the four decks hold right now (it says so when no deck holds one).
- **Add Loop...** chooses an audio file for the picked cell. You can also drop
  a file on a cell, or drag one out of the sample browser.
- **Launch** (the button on the row, or **Enter** with the row picked) loads and
  plays the scene's loops. A deck whose cell is empty is stopped. A deck that
  already holds the cell's loop just plays it, so a loop that is going keeps its
  place. If a file has moved or cannot be read, that deck is left as it was and
  the line at the top says so. **Double-click** a cell to launch only that deck.
  **Stop all** stops every deck.
- The deck headers show what each deck holds and **PLAYING**. A cell lights in
  its deck's colour while its loop plays, and a row says **LIVE** while all its
  loops are playing. This is the real deck state: start or stop a deck in any
  other view and the Grid follows.
- The **Scene detail** panel on the right renames the scene, and has **Use deck's
  loop** (put what the picked deck holds into the cell), **Load to deck**,
  **Clear cell** and **Remove scene**.
- **Colour...** gives the picked scene one of eight colours - the same eight you
  tag a pad with. The row is tinted with it and keeps a solid edge of it, so a
  long list of scenes reads at a glance. **No colour** takes it off again. The
  colour is saved with the song.
- **Move up** / **Move down** (or **Ctrl + Up / Down**) move the picked scene
  through the running order; it takes its loops, name, colour and timing with it
  and stays picked, so you can press again.
- **Keys:** arrow keys move the pick, **Enter** launches the row, **Delete**
  empties the cell. The grid scrolls when there are more scenes than fit (up
  to 64).

Scenes are saved with the song, as paths to the loop files: if you move or
delete a loop, its cell turns red and says **FILE MISSING**, and the detail
panel says so too - so you can see the holes in a set before you launch
anything. Pick that cell and press **Relink...** to point it at the file where
it lives now; every other scene that used the same loop is fixed with it, and
the line at the top says how many cells changed.
There are four decks, so the Grid has four columns.

**When a scene starts.** **On the bar** in the button row makes everything the
Grid launches wait for the next bar of the song instead of starting the instant
you press it. One scene can overrule that: pick it, press **Timing...**, and
choose **Follow the Grid**, **Always at once** or **Always on the next bar** -
so the drop can land on the bar while a one-shot still fires immediately. A
scene that is not following the Grid shows **BAR** or **NOW** beside its number
on the row. **Stop all** always follows the Grid's switch.

**What plays next.** Pick a scene and press **Follow...**: choose the scene that
takes over and after how many bars of the song (1, 2, 4, 8, 16 or 32). The
button then reads "After 8 bars: Hook", so the chain can be read off the panel.
Point each scene at the next and a set plays itself while you work the decks;
launching anything by hand cancels the hand-over, because you have just said
what you want instead. It is counted in bars of the song, so it stays with the
music through a stop, a scrub or a loop, and nothing happens while the song is
not playing. Off for every scene until you ask for it, and saved with the song.
**Bars, or times round.** The same menu's **Counting** section chooses what the
number means: **Bars of the song**, as above, or **Times round the loop**. They
are not the same number - four bars is two times round a two-bar loop and one
and a third times round a three-bar one - and a loop is usually what you are
thinking in. A scene counts the times round of its longest loaded deck, the one
the whole scene fits inside; the shorter decks go round more often within it. A
times-round hand-over does not need your DAW to be playing, because the decks go
round anyway, and a scene with no loop in it simply waits. The button says which
it is: "After 2 times round: Hook".

**How far through.** A cell that is playing draws a line along its foot showing
where in the loop that deck is, so you can see the hand-over coming.
Remove or move a scene and the follows pointing at it come along; a follow whose
scene is deleted goes back to nothing rather than pointing at whatever took its
place.

## The loop library

![List view with the loop library](../../../../assets/screen-shots/loops-view-list.png)

In **List**, press **Folder...** and pick a folder of loops. Every audio file in
it, sub-folders included (up to 20,000), appears with its **length**, **BPM** and
**key**. Those are read in the background, so the list is usable straight away
and the numbers fill in; a dash means the plugin could not tell. The key is a
tonal estimate and means little for a drum hit.

- Type in the search box to narrow the list: every word must be in the name, key
  or BPM (try `minor 90`).
- **Name**, **BPM** and **Length** sort the list.
- Pick a row, then press **1** to **4** under **Send to deck** to load it on
  that deck, or double-click the row to load it on the deck you have picked.
- **Star the ones worth keeping**: click the mark at the left of a row. Press
  **Stars** to show only those, and press it again for the whole list. The stars
  live on this computer, not in the song, so they are the same in every project,
  and they survive re-reading the folder or clearing the cache. Rename a loop
  from DISCOVER and its star follows the new name.
- The folder is remembered for next time, and so is what was read: a big folder
  is only read once, and again only for files you change. While it reads, a line
  under the list shows how far it is.

## The studio mixer

Under the decks, each deck has a fader, a level meter, **M** (mute) and **S**
(solo); the **LOOPS** strip at the right is the whole group, the same level as
LOOPS in the MIXER tab. A muted deck keeps its place in the loop and just goes
quiet. Solo a deck to hear only the soloed ones; a deck that is both muted and
soloed stays silent. Mute and solo are saved with the song.

## Loading a loop

Drop an audio file (WAV, AIFF, FLAC, OGG or MP3) onto a track's
waveform box, or click the box or **Load...** and pick one. The track
shows the file's name and length. **Clear** takes it off.

The sample browser sits on the left of the LOOPS tab too: drag a sound
from it onto a track. Or right-click a file there and choose **Load into
Tape Loop**, then pick the track.

## Playing

Each track's header says what it is doing: **EMPTY**, **STOPPED**,
**PLAYING**, **WAITING TO RECORD** or **RECORDING** (since 1.701.0). The
controls line up across the four tracks: transport, then Sync with its
length (**/2**, the beats, **x2**), then speed, then Reverse and Seam.

Press **PLAY** on a track; press it again (**STOP**) to stop. Loops fade
in and out over a few milliseconds, so they never click.

You can also start and stop each track from a MIDI controller. In the
Controller setup, learn **Tape Loop 1 Play** (up to 4) on any button or
pad. The button lights while its track plays. Learn **Tape Loop 1 volume**
on a knob or fader to ride each track's level. See
[Using a DJ controller](../midi/dj-controller.md).

## Sync

With **Sync** on (the default), the loop is fitted to the beat the way a
tape machine would: sped up or slowed down so it lasts a whole number of
beats at the tempo. That means the **pitch follows the tempo** -- a loop
made at 90 BPM played at 96 BPM sounds a little higher. While your DAW
(or the Standalone's own Play) is running, the loop stays in time with
the song; start it at any moment and it comes in on the beat.

Turn Sync off and the loop plays at its own speed and pitch, free of the
tempo.

### Beats

When you load a loop, the plugin works out how many beats it lasts:
from the tempo in the file name if it has one (`dusty-keys_90bpm.wav`),
otherwise from its length at the current tempo. If a synced loop plays
twice as fast or slow as it should, use **/2** or **x2** beside the
beat count.

## Half, Norm, Double

**Half** plays the loop an octave down over twice as many beats;
**Double** an octave up over half. Both stay in sync.

## Reverse

Plays the loop backwards (still in sync).

## Seam

If a loop clicks or bumps where it goes round (it doesn't end where it
starts), turn on **Seam**. The last 20 ms of the loop fade into the first,
so the join is smooth. The loop gets that little bit shorter, which you
won't hear in Sync. Leave it off for loops that were cut cleanly.

## The knobs

**Vol** and **Pan** are always there. **Wear**, **Reverb** and **Delay**
open with **Tone controls** at the top right, for all four tracks at once;
closing them keeps their settings.

| Knob | What it does |
|---|---|
| Vol | The loop's volume (double-click: back to the default) |
| Pan | Left / right |
| Wear | Old tape: slow wow and fast flutter, a duller top end, saturation and a little hiss |
| Reverb | How much goes to the shared reverb (the same one the pads send to) |
| Delay | How much goes to the shared delay |

## Good to know

- Your loops, and every setting on the tracks, are saved with your project.
  The audio files themselves stay where they are -- if you move or delete a
  file, that track comes back empty.
- Tape Loops play on the main mix. Every audio export includes the tracks
  that are playing when you export. They start on the export's first beat
  at the export's tempo, so a synced loop lines up with the music. Stem
  exports give them a file called **Tape Loops**. A track that's stopped
  isn't exported.
- On the MIXER, the **LOOPS** strip (the last one) is all four tracks
  together: a fader, pan, Mute, Solo and a meter after each track's own Vol.
- Loops up to 10 minutes long can be loaded.

## Recording loops and layers

**REC** on a track records the input or the plugin's own output for 1, 2, 4
or 8 bars from the next bar; then it plays on as the track's loop, in time
(kept in Music > Boom Bap Recordings > Loops). With a loop there, **Add a
layer** records one more pass on top, up to eight. Each layer can be
switched off, turned down, panned, transposed, reversed or learned to a
controller button; **Flatten the layers** mixes them into the loop.
