![banner-image.png](../assets/banner-image.png)

<hr>

# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/), versioning
follows [Semantic Versioning](https://semver.org/).


## [1.1055.0] — 2026-12-29

### Added
- **16 random chops.** Every place that chopped a record at random offered
  eight; eight cuts over a few bars leaves pieces too long to play. DISCOVER's
  right-click recipes and the TURNTABLE deck's Auto menu now offer **16 random
  slices** and **16 random chops** next to the eight.
- **A Random button on the YouTube audition lane.** Mark a range off a video
  and press **Random**: it cuts it into up to sixteen pieces, nudged onto the
  hits nearby so a cut lands on a sound. Press it again for a different set,
  and keep pressing until one of them sounds like something.

## [1.1054.0] — 2026-12-28

### Changed
- Internal: the tool that fills the bundled translations had been refusing
  every language, so no translation work could start. It runs again. Nothing
  in the plugin changes; the ten languages are still behind, and untranslated
  text still falls back to English.

## [1.1053.0] — 2026-12-28

### Fixed
- After you press Stop in the YouTube Crate's sampling lane, the line at the
  foot of the DISCOVER panel no longer keeps saying the video is being
  recorded. It now tells you how much was captured - or says nothing was
  captured, if the video was not playing when you pressed Hear This.

## [1.1052.0] — 2026-12-27

### Fixed
- The audition lane under a YouTube video now appears as soon as a video
  starts playing, instead of waiting for the next time the panel moved.
- The sixteen pads in the lane are big enough to read: they show the pad
  number, and the bank is in the heading above them.
- The line beside Hear This now tells you what to do next - stop, mark a
  range, or send it - instead of always saying "Press Hear This".
- Changing the view size no longer leaves the video sitting on top of the
  lane's buttons. At the smallest view size the video still draws over what
  is below it - an older limitation of the embedded player, not of the
  lane.

## [1.1051.0] — 2026-12-27

### Changed
- **The YouTube Crate gives the video more room.** The Up Next queue has moved
  to the left, next to the crate's buttons, and it is now as tall as the panel
  allows - so you can see more of what you queued up. The strip that used to
  sit on the right is gone and the video has that width. Nothing was taken
  away; the buttons just sit two to a row.

## [1.1050.0] — 2026-12-27

### Added
- **Chop what you are watching.** DISCOVER > YouTube Crate now has an audition
  lane under the video. Press **Hear This** and the plugin records what the
  player is sounding, draws it as a waveform, and you mark a range by dragging
  across it - snapped to your tempo if you want. **Detect Transients** or a
  slice grid cuts it up, **Preview Selection** plays it back, and then it goes
  onto a pad, or across pads as chops. The audio is saved as WAV files in
  Music > Boom Bap Recordings > Stream Chops - nothing is downloaded from
  YouTube, but what you hear is recorded to your machine while it plays.

## [1.1049.0] — 2026-12-27

### Added
- **About** - in the **Settings** menu, top right. Which version you are
  running, whether it is the VST3, the CLAP or the Standalone, which DAW loaded
  it, and the sample rate and buffer it is using. **Copy this** puts all of it
  on the clipboard, so a question about Pads can start with the facts.

## [1.1048.0] — 2026-12-27

### Changed
- Internal: the release preflight now also checks the backlog and prints what
  looks out of date, without ever blocking a release.


## [1.1047.0] — 2026-12-27

### Added
- **A scene can hand over after so many times round the loop**, not only after
  so many bars of the song. Right-click Follow on the LOOPS Grid and choose
  what it counts. Four bars is two times round a two-bar loop and one and a
  third times round a three-bar one -- now you can say which you meant. A
  times-round follow works with your DAW stopped, too.
- **Each playing cell shows how far through its loop it is**, as a line along
  the bottom of the cell.


## [1.1046.0] — 2026-12-27

### Added
- **Where is this used?** Right-click a clip in DISCOVER and see every pad,
  loop deck, scene cell and ARRANGE clip pointing at it -- click a row to go
  there. Nothing is changed; it is a look, not an edit. The answer you want
  before deleting a sample.


## [1.1045.0] — 2026-12-27

### Added
- **Star a loop in the LOOP LIBRARY** -- click the mark at the left of a row --
  and press **Stars** to show only those. Kept per machine, so it survives
  re-scanning the folder, and a renamed loop keeps its star.


## [1.1044.0] — 2026-12-27

### Added
- **Open a recent project** in the Project menu: the last eight portable
  projects by name. One that has been moved or deleted is still listed, greyed,
  saying so, so you know it was you who moved it.


## [1.1043.0] — 2026-12-27

### Added
- **Name a pattern, and give it a colour.** Right-click a pattern slot on SEQ:
  **Name this pattern...** and **Colour**. The slot then shows its name instead
  of its number, and a section in ARRANGE reads "Verse beat" rather than "P3" --
  in the Pattern menu as well. Saved with your song. The pattern that is
  playing keeps its own highlight, so you can still see what is on at a glance.


## [1.1042.0] — 2026-12-27

### Added
- **A keyboard-shortcut list in the plugin.** Press **Ctrl+K** and type
  "shortcuts". Every key, by area, in one scrollable window -- they were only
  ever written in the manual before.


## [1.1041.0] — 2026-12-27

### Added
- **Ctrl+K shows the key beside a command**, where it has one, so the palette
  teaches you the shortcut while you use it.


## [1.1040.0] — 2026-12-27

### Added
- **Forget what I ran recently** -- right-click the Ctrl+K list. An afternoon
  of exporting no longer leaves Export at the top for a week.


## [1.1039.0] — 2026-12-27

### Changed
- Internal: the rules behind Ctrl+K's "what you ran last comes first" are now
  covered by the engine test suite.


## [1.1038.0] — 2026-12-27

### Changed
- **Ctrl+K is sorted into groups.** With nothing typed, what you ran last is
  at the top under RECENT and the rest sits under headings. Start typing and
  it goes back to one flat list of matches.


## [1.1037.0] — 2026-12-27

### Fixed
- **Ctrl+K no longer lists a "+" and a "-" for every stepper on screen.**


## [1.1036.0] — 2026-12-27

### Added
- **Copy a mixer strip onto another.** Right-click a strip, **Copy this
  strip's settings**, then right-click another and paste everything, the EQ,
  the compressor and de-esser, the colour, or the sends. One undo step.


## [1.1035.0] — 2026-12-27

### Fixed
- **A locked track accepted a dropped file.** Everything else was refused on a
  locked track; a drop was not. It now says the track is locked instead of
  quietly taking the file.


## [1.1034.0] — 2026-12-27

### Added
- **Transpose a MIDI clip** from its right-click menu -- an octave, a fifth, a
  tone or a semitone, up or down, over the whole clip. Notes that would run
  off the end of the keyboard stay where they are, and it tells you how many.


## [1.1033.0] — 2026-12-27

### Fixed
- **DRUMS, BASS and SYNTH were still in the SONG list and the Inspector's
  track menu** after their rows were hidden. They now come and go with the
  rows.

## [1.1032.0] — 2026-12-27

### Changed
- **ARRANGE opens with your tracks, not with DRUMS / BASS / SYNTH.** Those three
  rows belong to the pattern sequencer, and if you build songs from tracks you
  were giving up three rows to parts that weren't playing. They come back from
  a track's right-click menu (**Show the DRUMS, BASS and SYNTH rows**) or from
  Ctrl+K, and they come back by themselves if you mute or solo one of them, so
  nothing goes quiet with no row to show it. Your tracks now count from 1.
- **Any track can be the drums, the bass or a synth.** Right-click a track and
  pick its instrument -- Pads, Bass, or Synth 1 to 4 -- and every MIDI clip on
  that track plays through it. This has been there since v1.684.0; it is where
  the three rows' work goes now.

## [1.1031.0] — 2026-12-27

### Fixed
- **The loop in ARRANGE now loops.** Loop a section (or a few) and the song goes
  round them - the sections, their patterns and the audio clips over those bars
  together. It had been doing nothing at all while the plugin played the song
  from its own timeline, which is how it normally runs. Recording into a track
  is left alone: a take is never cut off by the loop.

## [1.1030.0] — 2026-12-27

### Changed
- **Tempo runs 40 to 200 BPM.** That is the music this plugin is for, so a drag
  across the BPM field is worth something and **x2** stops somewhere a song
  lives. Type an exact number for anything in between. Your saved songs keep the
  tempo they had.
- **A section's tempo slider says what it plays.** Its bottom notch reads
  **Project**; above that every notch is a tempo you can actually hear. It used
  to show numbers like "7 BPM" and play the section at 40.

## [1.1029.0] — 2026-12-27

### Added
- **The Rack shows the bass and synth levels too.** In ARRANGE's Rack + Timeline
  view, those two rows now carry the same level slider the track rows have, and
  it is the MIXER's own fader -- move it in either place. The drums have no
  single level (every pad has its own), so that row shows none.

## [1.1028.0] — 2026-12-27

### Added
- **A scene can hand over to the next one.** In LOOPS > Grid, pick a scene and
  press **Follow...**: choose what plays after it and after how many bars of the
  song (1 to 32). Chain scenes and a set plays itself; launching anything by hand
  cancels the hand-over. Off by default, and saved with the song.

## [1.1027.0] — 2026-12-27

### Added
- **Ctrl+K opens on what you use.** With the search box empty, the last few
  commands you ran come first. Kept on this computer, not in your songs.

## [1.1026.0] — 2026-12-27

### Added
- **Ctrl+K can change the ARRANGE view, the grid and the time signature.** Those
  are drop-downs, and the command palette could not see them at all. Type
  "grid", "view" or "time signature" and press Enter.

## [1.1025.0] — 2026-12-27

### Added
- **Delete the empty tracks in one go.** Right-click a track header: "Delete the
  3 empty tracks" clears every track with nothing on it, one Ctrl+Z to undo. One
  track always stays.

## [1.1024.0] — 2026-12-27

### Added
- **Copy a track and its clips.** Right-click a track header and choose "Copy
  this track and its 4 clips". The copy lands at the bottom with the same name
  plus " copy", the same colour, instrument, mute, fader, pan and mixer strip,
  and every clip at the same bar. Move it up with "Move track up".

## [1.1023.0] — 2026-12-27

### Added
- **Quantise an arrangement MIDI clip without opening the roll.** Right-click it
  and choose "Quantise notes to" 1/4, 1/8, 1/8 triplets, 1/16 or 1/16 triplets.
  The notes keep their lengths and velocities, only this placement changes, and
  it tells you how many moved.

## [1.1022.0] — 2026-12-27

### Added
- **Crossfade two clips that overlap, in one go.** Right-click the clip,
  **Fades > Crossfade with the clip it overlaps**: the earlier one fades out and
  the later one fades in across exactly the overlap, which the menu shows in
  seconds.

## [1.1021.0] — 2026-12-27

### Added
- **Stretch a clip to 1, 2, 4 or 8 bars.** Right-click a clip, **Stretch to**,
  and it is time-stretched (pitch kept) to exactly that many bars of your song.
  Lengths the stretch cannot reach are greyed out instead of giving you a clip
  that is nearly right.

## [1.1020.0] — 2026-12-27

### Added
- **When an export finishes, it offers to show it.** Press **Show it** and the
  file or folder opens in your file browser, selected. Exports that used to
  finish silently - the pattern WAV, the full song WAV, the pattern MIDI, the
  kit - now say where they wrote.

### Fixed
- **Export SFZ said nothing at all**, whether it worked or not. It reports now.

## [1.1019.0] — 2026-12-27

### Added
- **Every save dialog opens where your last export went.** Pick a folder for a
  bounce once and the next render, stem folder, MIDI file or kit starts there,
  across all the tabs and across restarts. It is remembered for this computer
  only, never inside the project, so a song opened on another machine does not
  drag a path that is not there; a folder that has since gone falls back to
  where the dialog always used to open.

## [1.1018.0] — 2026-12-27

### Changed
- Internal: a new tool reads the backlog and points out the rows the code has
  already overtaken, so the plan stops describing work that is done.


## [1.1017.0] — 2026-12-27

### Changed
- Internal: the check that keeps text in the plugin to plain characters is now
  run automatically. A stray accented character used to show as mojibake in FL
  Studio; it can no longer reach a build unnoticed.


## [1.1016.0] — 2026-12-27

### Changed
- Internal: the index of design decisions is checked for duplicate and dangling
  entries before every release. One duplicate was found and removed.


## [1.1015.0] — 2026-12-26

### Changed
- **All 44 screenshots retaken** on v1.1013.0, so the guides and the website
  show the plugin as it is now rather than as it was in v1.974.0.

### Fixed
- Internal: the screenshot tour no longer photographs a personal folder path -
  it makes and uses a shared one for the run.


## [1.1014.0] — 2026-12-26

### Fixed
- Internal: publishing a release no longer reports its own uploads as missing.
  GitHub renames files with spaces in them, and the read-back did not know it.


## [1.1013.0] — 2026-12-26

### Added
- **The time signature is in ARRANGE now.** A box beside the grid sets 4/4,
  3/4, 5/4, 6/8 or 7/8 without going to the SEQ tab for it -- it is the same
  setting, so there is only ever one time signature. The ruler draws the beats
  of your meter inside each bar when you are zoomed in enough to see them.

## [1.1012.0] — 2026-12-26

### Changed
- **Setting a tempo is easier.** The slider is gone. A section's **Tempo...**
  and the tempo lane's marks now show the tempo as a number you can type, with
  **-1** and **+1** beside it and **/2**, **x2** and **Tap** underneath -- so
  half time is one click, and you can tap the tempo in by feel. A section can
  still be handed back to the project's tempo with **Use the project's**, and
  the inspector's tempo field says **Project** instead of 0.

## [1.1011.0] — 2026-12-26

### Added
- **A tempo lane.** The **TEMPO** row under the section blocks takes a tempo
  change at any bar, not only where a section starts - so a song can slow down
  for eight bars in the middle of a chorus without cutting the chorus in two.
  Click an empty bar to put a change there, click a mark to change it, or
  right-click for **Ramp from the mark before** (a gradual slide instead of a
  jump), **Remove this mark**, half or double every mark, and **Clear the
  tempo lane**. A section that has its own tempo still uses it; the lane fills
  in everywhere else. It is saved with your song and undoes with everything
  else in ARRANGE.

## [1.1010.0] — 2026-12-26

### Changed
- **Follow has three settings now.** The button cycles **No follow**, **Follow**
  and **Follow by page**. Page turns a whole screen at a time, so the bars stay
  still while you read them instead of sliding along under the playhead. Pads
  remembers which you chose.

## [1.1009.0] — 2026-12-26

### Changed
- **Zoom to fit fits what you selected.** Shift-drag a stretch of bars on the
  ruler and the zoom-fit button fills the screen with those bars and scrolls to
  them. With nothing selected it fits the whole song, as it always did.

## [1.1008.0] — 2026-12-26

### Added
- **Taller automation lanes.** **Lane height** on an automation lane's menu
  sets it short, normal or tall, one lane at a time, and it is saved with your
  song. A small move - a send from 0.10 to 0.18 - is a flat line in a normal
  lane and plain to see, and to draw, in a tall one.

## [1.1007.0] — 2026-12-26

### Added
- **Automation lanes have their own menu.** Right-click an automation lane's
  row beside the timeline: **Clear this lane**, or - with bars selected -
  **Clear bars X-Y**, **Copy bars X-Y** and **Paste at bar N**. So the filter
  sweep you drew for the second chorus can be dropped onto the third instead of
  drawn again. The lane keeps its target and its record arm.

## [1.1006.0] — 2026-12-26

### Added
- **Hide a track.** **Hide this track** on a track's right-click menu takes it
  off the timeline while it keeps playing, exporting and mixing exactly as it
  did - so a 16-track song can show you only the two tracks you are working on.
  The same menu lists your hidden tracks to bring one back, and has **Show
  every track**.

## [1.1005.0] — 2026-12-26

### Added
- **Lock a track.** **Lock track** on a track's right-click menu protects a
  finished track: its clips still play, and you can still mute, solo and mix
  it, but they cannot be dragged, trimmed, nudged, pasted into or deleted. A
  padlock shows on the track's row, and the lock is saved with your song.

## [1.1004.0] — 2026-12-26

### Added
- **Reorder your audio tracks.** **Move track up** and **Move track down** on a
  track's right-click menu swap it with its neighbour, clips and all - its
  name, colour, instrument, mute, fader, pan and mixer strip come along. A drum
  track recorded last no longer has to live under the vocals.

## [1.1003.0] — 2026-12-26

### Added
- **Fade shapes.** A clip's **Fades** menu now has **Shape**: straight, ease
  (slow at both ends), hold-then-move, or move-then-hold. It applies to both
  of that clip's fades, and the fade line drawn on the clip follows the shape -
  so a crossfade between two held pads can stop dipping in the middle.

## [1.1002.0] — 2026-12-26

### Added
- **Line up with the grid.** On a clip's right-click menu: every clip you have
  picked jumps to its nearest grid line, and Pads tells you how many it moved.
  Handy after recording, pasting, or dropping clips with the grid off.

## [1.1001.0] — 2026-12-26

### Added
- **Reverse an audio clip.** **Reverse** on a clip's right-click menu plays it
  backwards - the reversed cymbal into the hook, without leaving the song. Your
  file is not touched, the fades still run the right way round, and clicking it
  again puts the clip back.

## [1.1000.0] — 2026-12-26

### Added
- **Nudge clips with the arrow keys.** With a clip (or several) picked,
  **Left** and **Right** move them by the grid, **Shift** by a whole bar, and
  with the grid off by a sixteenth - so you can sit a clip just behind the beat
  without fighting a drag. They stop at the start of the song and keep the gaps
  between them.

## [1.999.0] — 2026-12-26

### Added
- **Colour a clip.** A **Colour** submenu on a clip's right-click menu, with
  the same eight colours the pads use, plus **Its track's colour** to put it
  back. Colour your verse loops one way and your choruses another and the
  shape of the song reads off the lanes.

## [1.998.0] — 2026-12-26

### Added
- **Name a clip.** **Rename...** on a clip's right-click menu gives it your
  own name - "verse break", "take 3" - instead of its file's. Four placements
  of one loop can now read as four different parts. Leave the name empty to go
  back to the file's name.

## [1.997.0] — 2026-12-26

### Added
- **Mute a clip.** Right-click a clip (or a few picked clips) and mute it: it
  stops playing and stays out of your exports, but keeps its gain, fades, trim
  and repeats, so unmuting puts it back exactly as it was. A muted clip is
  drawn hollow on its lane.

## [1.996.0] — 2026-12-26

### Added
- **Length > Half the bars** and **Double the bars** on a section's
  right-click menu. An 8-bar verse becomes a 16-bar one in two clicks, and it
  works on everything you have selected - so a song's verses halve together.

## [1.995.0] — 2026-12-26

### Added
- **Select every Hook** (or Verse, or Bridge) on a section's right-click
  menu. It selects every section of that type, and the next setting you pick
  applies to all of them - so giving every hook the same FX preset is two
  clicks instead of Ctrl-clicking your way down the song.

## [1.994.0] — 2026-12-26

### Changed
- **Duplicate now puts the copy right after the section you copied**, not at
  the end of the song - on the right-click menu and on **Ctrl+D**. Copying a
  verse to build verse two takes one click again.

### Added
- **Insert a section before** and **Insert a section after** on a section's
  right-click menu. The new section starts with that section's type, length
  and bank, and nothing else - a fresh verse next to a verse.

## [1.993.0] — 2026-12-26

### Added
- **Skip a section.** Right-click a section on ARRANGE and choose **Skip this
  section**: the song plays straight past it, and the section keeps everything
  you set on it, so you can hear the song without its bridge and put the bridge
  back with one click. A skipped section is hatched on the timeline, and it is
  left out of what you export. In a DAW (or with **Use as DAW** on), the bar
  numbers belong to the timeline and cannot move, so the section stays where it
  is and plays silent instead - your audio clips over those bars keep playing.

## [1.990.0] — 2026-12-26

### Fixed
- The ARRANGE guide now shows the **Track Lane Focus** view. The other four
  views each had their picture; this one's was missing.

## [1.981.0] — 2026-12-26

### Fixed
- **Clip Launch shows every section.** With more sections than fitted the side
  pane, the rest were drawn off the bottom where they could not be clicked. The
  list now splits into two columns instead.

## [1.980.0] — 2026-12-26

### Added
- **Mark a place in a loop.** Right-click the big waveform in Expand Edit and
  choose Set the cue here - a teal marker stays there, and Start = cue /
  End = cue snap the region to it. Saved with the song.

## [1.979.0] — 2026-12-26

### Added
- **Reorder scenes in the Grid.** Move up and Move down in the scene detail
  panel, or Ctrl + Up / Down on the grid itself, move a scene through the
  running order with everything it holds.

## [1.978.0] — 2026-12-26

### Added
- **Each scene can say when it starts.** Timing in the scene detail panel: follow
  the Grid's On the bar switch, always start at once, or always wait for the next
  bar. A scene that does not follow the Grid shows BAR or NOW on its row.

## [1.977.0] — 2026-12-26

### Added
- **Relink a moved loop in the Grid.** Pick the red cell, press Relink..., and
  point at the file where it lives now - every scene that used that loop is
  fixed at the same time.

## [1.976.0] — 2026-12-26

### Changed
- **The Grid shows a missing loop before you launch it.** If a scene's loop was
  moved or deleted, its cell is now red and says FILE MISSING - you no longer
  find out from the status line after the launch.

## [1.975.0] — 2026-12-26

### Added
- **Colour a scene in the LOOPS Grid.** Pick a scene, press Colour, and its row
  takes one of the same eight colours you tag a pad with - so a long scene list
  reads at a glance. Saved with the song.

## [1.974.0] — 2026-12-25

### Fixed
- **A new internal check** catches controls that could be left on screen in the
  wrong place after switching pages.

## [1.973.0] — 2026-12-25

### Changed
- **Clips on the ARRANGE page are named for what they play** - "Fmaj7", "A1
  walk" - instead of the slot number they came from.

## [1.972.0] — 2026-12-25

### Added
- **See your versions as a tree.** Right-click History and pick Show the
  version tree to see where each branch left the line, and load, name, keep or
  delete any version from there.
- **Keep a version for good.** A kept version is never cleared out, however old.
- **Delete a single version**, without losing anything that grew from it.
- **Know what you are loading.** Going back to an older version now tells you
  which build saved it and what it has nothing saved for.

## [1.971.0] — 2026-12-25

### Added
- **More of an SFZ instrument plays as its author wrote it.** Release sounds
  now fade with how long you held the key, and articulations that depend on a
  key being held down (or not) play correctly.

## [1.970.0] — 2026-12-25

### Added
- **Scenes can wait for the bar.** Turn On the bar on and a scene starts in
  time with the song instead of the instant you press Launch.
- **Move a loop from one scene to another.** Copy, Cut and Paste a cell
  (Ctrl+C, Ctrl+X, Ctrl+V), or Duplicate scene (Ctrl+D) for a copy of all four.

## [1.969.0] — 2026-12-25

### Added
- **Clean up the loop library's memory.** Cache... tells you how many files the
  library remembers, drops the ones whose file is gone, or forgets all of them.
  They are simply read again next time you browse.

## [1.968.0] — 2026-12-25

### Added
- **Trim, fade and shape a loop in the Expand view.** Drag the handles on the
  waveform to set where the loop starts and ends, fade either end in, set the
  clip's own level, or switch Loop off so it plays once and stops. The audio
  file is never changed and the edit is saved with your song.

## [1.967.0] — 2026-12-25

### Added
- Bass and synth clips in ARRANGE show their notes, like the drum clips do.
  You can see a line's shape without opening it.
- The overview strip shows which parts play in each section.

### Changed
- Sections wear their colour across the whole tab, and the track you pick
  is lit right across the song.
- The song browser's section colours match the sections themselves.

## [1.966.0] — 2026-12-25

### Changed
- Afrikaans, Deutsch, French and Portugues each learned 135 phrases the
  plugin had never had translated. Anything still untranslated shows in
  English, as before.

## [1.965.0] — 2026-12-25

### Fixed
- **The chassis is wearing its real material at last.** The brushed coat,
  the worn frame, the lenses, the fader cap and the knob body have shipped
  in the plugin since v1.953.0 and none of them has ever been drawn: the
  code asked for them by a name that does not exist, so every surface
  quietly fell back to the generated texture. They load now, on every page.
- The worn frame around the window is drawn at the thickness the layout
  expects. At full size it would have covered the BOOM BAP title, the
  PRESET label, the keyboard's octave numbers and the right-hand column of
  every page.

## [1.964.0] — 2026-12-24

### Added
- **A song browser down the left of ARRANGE**, where the reference puts its
  library, folding away with Song - beside Song extras.
  - **Sections**, each with its length and how many times it repeats.
    Clicking one scrolls the timeline to it and opens it in the inspector.
  - **Markers**, each with its bar. Clicking one scrolls there.
  - **Tracks**, each with what it plays. Clicking one selects it, so the
    rail lights and the dock follows.
  - A box at the top filters all three at once.
  - It lists what the song has, not a tree of files: nothing can be dragged
    from a list onto this timeline, so a sample browser would be a promise
    the page could not keep.

## [1.963.0] — 2026-12-24

### Added
- **ARRANGE's own hardware.** The brushed steel from its art pack lies under
  the song tools, the overview and the dock at a tenth of its strength, with
  a screw in each corner of those panels, and a lamp on the dock that lights
  while the song is playing. Nothing behind the timeline, the clips or any
  text is touched: the grid and the waveforms stay as crisp as they were.
  Everything that moves or shows a level is still drawn in code, so a clip,
  a meter or a note never becomes a picture of itself.

### Fixed
- The track rail no longer reports itself as unreachable when the song has
  more tracks than fit on screen. It scrolls with the timeline, which is not
  a defect; the bounds check now knows the difference.

## [1.962.0] — 2026-12-24

### Added
- **A dock across the foot of ARRANGE, with three tabs.** It folds to its
  own bar when the timeline needs the height.
  - **Devices** shows the selected track's effects: five slots, the chosen
    slot's knobs with the names and ranges the effect itself declares, and
    its wet / dry. The bass has its own five. Anything that goes through a
    bus shows that bus's five, and a Goes to beside the tabs moves it. A
    track with no rack of its own says where its sound is shaped instead -
    the drums are the pads, each with its own effects and routing, and an
    audio track plays through the mixer's LOOPS strip. No empty rack is
    drawn for a track that does not have one.
  - **Pattern** shows the selected section's bank, drum pattern, bass line
    and synth part - the same four the section's right-click menu sets.
  - **Clip** opens the clip editor on the clip you have picked.
- **Clicking a track in the rail picks it.** The row lights, and the dock
  follows. The right-click menu it always had is unchanged.
- **A zoom slider** between the - and + in the song tools, moving the same
  bar width those buttons move.

## [1.961.0] — 2026-12-24

### Changed
- **ARRANGE's track rail is a track list, the way the arrange page of a DAW
  has one.** Each row carries the track's colour, its number, an icon for
  what it is, its name with what it plays underneath, its mute and solo (and
  arm, on an audio track), a level and a meter, and the level in dB. The
  rail is wide enough to read - 232 pixels, where it was 128 - and the rows
  are taller, which gives the clips beside them the same height.
- **The master closes the list**, docked at its foot so it stays in view
  while the tracks scroll. Its level is the mixer's master level: move one
  and the other moves.
- **The song's sections are a slim strip** rather than a row of tall cards -
  60 pixels where they were 96 - and the height goes to the tracks.

### Note on the levels
A fader appears where the engine has a level to move: the bass, each audio
track, and the master. The drums lane plays the pads, which have no one
level between them, and the synth has no volume of its own, so those two
rows show their meter and the level they are playing at, and keep their
mute and solo. Nothing here is a control that does not do anything.

## [1.960.0] — 2026-12-24

### Added
- **The inspector has three tabs: Section, Clip and Track.**
  - **Clip** is new. Click a clip on an audio track and the panel shows its
    file, which track it is on, which bar it starts at, its gain in dB, its
    fade in and out in seconds, how far into the file it starts, how long it
    plays, how many times it repeats, and whether it follows the song's
    tempo. The right-click menu offers Louder and Quieter in 3 dB steps and
    five fixed fade times; this is the same settings as numbers you can
    land on exactly.
  - **Track** shows the picked track's name, what it plays, its colour, its
    level, its pan, and its mute and solo. The three instrument lanes have
    no name or level of their own, so those rows appear for an audio track
    and the lane keeps its mute and solo.
- **Loop and + Marker on the toolbar.** Loop puts the loop around the
  selected sections and clears it when you press it again, which until now
  only the L key did. + Marker drops a marker where the song is playing, or
  at the start when it is stopped - previously a right-click on the ruler.
- **Grid: off (free).** Clips and automation points can be put anywhere
  instead of only on the grid. The snapping code always understood a grid
  of zero; the list never offered it.

### Changed
- **The position readout counts in bars and beats** - "Bar 9|3" - instead
  of a bar with a decimal after it.

## [1.959.0] — 2026-12-24

### Changed
- **The timeline has a grid again.** Bar lines run through every lane and
  every audio track, heavier every fourth bar, and an empty audio track
  carries its own colour instead of reading as a grey hole the width of
  the song. Automation is filled under its curve, so the shape of a move
  can be read at a glance. The section the song is in carries a play
  chevron.

### Added
- **The section inspector is a panel, not a stub.** It opens on a picture
  of the pattern the section plays, then its name, type and colour,
  PLAYBACK (bars, repeats, what happens next, and - only when Next is
  Jump - the target and how many times), SOUND (transpose, its own tempo,
  and the ramp into it) and FEEL (pickup beats, drop beats, Section FX and
  the section's note). It scrolls, because that is more than fits. With
  nothing selected it opens on the first section rather than a sentence
  about how to select one.

## [1.958.0] — 2026-12-24

### Changed
- **ARRANGE reads as a workspace rather than a spreadsheet.** Sections are
  tabs with their colour down the left edge and across the top, lit amber
  while one is playing. The lanes take the *track's* colour instead of the
  section's - the whole page used to come out one shade of whatever the
  sections were, so no row could be picked out by eye - and each cell is a
  card with its name at the top left and the pattern it plays drawn inside
  it on the drums lane. The track rail is a numbered list with a colour
  chip and a hairline per row. The song's overview strip is graphite with
  a colour cap per section, not one solid bar of colour.
- **The song tools sit on bolted panels**, as every other page's have since
  v1.951.0, divided into the three groups they already formed: transport,
  what the ruler shows, and the song-wide tools. No control moved.
- **The loop shows where it starts and ends** - brackets, not only a wash -
  and the playhead has a head on the ruler.

### Added
- **A section inspector beside the timeline.** Name, type, bars, repeats,
  what happens next and colour, for whichever section is selected. Every
  one is a field the right-click menu already set, written back the same
  way, so undo and playback are unchanged. It gives the room back when the
  window is too narrow for the timeline's minimum, as the launch and rack
  panes do.
- **The clip editor folds to its own bar** and hands back the half of the
  height it was taking; opening a clip opens it again.
- **The reference-audio and video rows fold away together** behind a Song
  extras toggle that sits where they are. Both start open.

### Fixed
- **Three ARRANGE controls were laid out at zero size.** Clear, Place...
  and the video's name had bounds only once a video was loaded, so until
  then they were visible, enabled and unreachable - the command palette was
  the only way to them. They now appear with the video, as reference
  audio's Clear already did. `--dump-bounds` reports ARRANGE clean.

## [1.957.0] — 2026-12-24

### Fixed
- **The website told search engines the wrong version.** The structured
  data's `softwareVersion` still said 1.936.0 - twenty releases behind -
  because nothing ever checked it while the visible version text was kept
  up by hand. `Tools/CheckWebsite.ps1` now checks it too, so it fails a
  release instead of drifting again.
- **The organ and Samples pictures showed the synth instead.** Both shots
  were taken before the picture view had replaced the knobs, so
  `synth-organ.png` came out byte-identical to `synth-tab.png` and shipped
  that way. A screenshot step can now wait for the view it is meant to
  photograph, not just a fixed delay.
- **The Steps editor's picture had been missing since 2026-11-05.** The
  tour skipped it with one line - "nothing open" - which said the picture
  was missing but nothing about why. It is taken again, and a skipped
  pop-up shot now also records what the desktop held instead, so the next
  one is diagnosable rather than silent.

## [1.956.0] — 2026-12-24

### Fixed
- **The transport row sat off the toolbar's panel.** The bolted panel
  behind the toolbar was sized from the tab row and the gap alone, so it
  started at the headings and ran out before the second row - Play,
  Record, Loop, Arrange Mode and the rest were left on bare background
  below the metal they belong on. The panel is now built from every term
  of the layout's own arithmetic, so both rows sit on one surface.

## [1.955.0] — 2026-12-24

### Changed
- **The MIXER opens with the dock and the effects browser closed.** Both
  used to start open, so the page you landed on was two panels of chrome
  and a squeezed strip area every time, whether or not you were going near
  an effect. Both buttons work exactly as before; they just start off.

### Fixed
- The guided tour opens the dock before taking the screenshot that is of
  the dock. Without that the shot would have shipped to the website and
  the manual showing an empty strip area.

## [1.954.0] — 2026-12-24

### Changed
- **LOOPS gets the chassis treatment.** It was the one page the chrome
  pass never reached: it paints its own deck cards rather than leaning on
  the shared panel background, so the flat rounded rectangles survived
  everywhere else changing. Each deck is now a bolted-in panel, the studio
  mixer under them is one piece of hardware, and its meters sit in wells.
  The selected deck keeps its gold outline exactly as before.

## [1.953.0] — 2026-12-24

### Changed
- **Real material under the chrome.** Nine textures (assets/textures) now
  carry the surfaces the generated ones were standing in for: the worn
  steel frame around the window, the bezel on a bolted panel, the bolt
  heads themselves, the glass lens on every toggle lamp, the ridged skirt
  on every knob, and the moulded cap on a slider. The frames are drawn as
  nine-slices, so their corners keep their profile at any panel size
  instead of being stretched into ellipses.
- The two metal tiles are converted to signed overlays when they load -
  transparent white above mid-grey, transparent black below - rather than
  tiled as grey images. A grey tile would wash every theme towards grey;
  an overlay lets the theme's own colour through and only shapes the light
  on it (ADR-0716).
- The lens and the knob carry no state: the lens ships neutral white and
  is tinted per lamp (amber armed, red recording), and the pointer and
  value arc are still drawn over the knob, because they move.

### Notes
- Every surface keeps its generated fallback, so a missing or unreadable
  file degrades to the previous look instead of leaving anything unpainted.
  ADR-0852 still holds: the images are held through SharedResourcePointer,
  never in a static juce::Image.
- Two of the eleven delivered files were left out, with the reasoning in
  CMakeLists.txt: rust.png does not tile (its opposite edges differ four
  times as much as its interior, so it draws a grid across the window) and
  its oxide is already baked into the window frame's corners; scuff.png
  came back effectively blank. Leaving both out also keeps 400 KB out of
  the binary.

## [1.952.0] — 2026-12-24

### Fixed
- **TURNTABLE: the two decks were not the same size.** The split took half
  the area for deck 1 and then the gutter out of what was left, so deck 2
  was a gutter (plus any odd pixel) narrower - and because a deck is
  width-bound, that drew a smaller platter and a tighter rail on the right
  hand side. The gutter now comes out first and both decks measure the
  same to the pixel.
- **LOOPS: the decks and the mixer were on different grids.** The decks
  divided the full width by four while the mixer divided width-minus-master
  by four, so deck 3 sat over the gap between channels 3 and 4. Both halves
  now share the mixer's channel block - deck N over fader N over meter N -
  and the tone button moves down over the master column, where the deck row
  stops.
- **DISCOVER: the video was stretched to its box.** The preview now reads
  the clip's real size from Windows' media engine, letterboxes the picture
  to it, and re-lays out as soon as that size is known. The seekbar,
  transport and chop rows follow the picture's own column, so a vertical
  phone clip no longer leaves its controls stranded out to either side;
  below 420px of picture width they go back to the full width, which the
  transport row needs.

### Changed
- **MIXER: idle, signal and clipping each read differently.** Unlit meter
  segments were a tenth-strength tint of the colour they would be when lit,
  which left an idle meter showing a ghost of its own red top; they are one
  neutral grey now, so colour in the bar means signal. Anything over -3 dB
  lights at full strength with a bloom behind it, and the clip light is a
  lens with a rim and a halo rather than a flat bar going black to red.
- **BASS: the rows are grouped.** The sound, knob, timing and edit rows sit
  inside one bolted panel and the note grid with its controller lanes sits
  in a recessed work surface. No control moved and no lane was removed -
  this draws the grouping the rows already had.

## [1.951.0] — 2026-12-24

### Changed
- **The whole plugin is built like hardware now, not drawn flat.** Phase 79
  had left every button as a single flat fill. Buttons are raised caps:
  lighter at the crown than the base, a lit edge along the top and a dark
  one along the bottom, and pressing one inverts that shading the way a
  real key travels. A button that carries its own colour - a transport
  button, Panic, a lit step - is backlit rather than filled flat, with the
  colour spilling at its rim. Toggle indicators are lamps sunk into their
  chips, lit with a halo instead of a painted square. Selectors are
  recessed, because a readout belongs in a cut rather than on a cap.
- **Panels are bolted into a chassis.** A new frame treatment draws coated
  metal, a dark seam just inside the rim, and a small bolt at each corner;
  the toolbar is the first panel to use it. The bolts are deliberately
  small - a bolt big enough to count the slots in is what makes a plugin
  look like a toy.
- **The window has a worn metal edge.** A generated oxide texture, smoothed
  into cloud-shaped blotches rather than per-pixel noise, drawn as a band
  around the outside of the window only. The middle of the window stays
  clean work surface: rust under a waveform is dirt, not character.

### Notes
- Both textures are generated from fixed seeds at runtime, so nothing was
  added to the binary and every theme gets the same treatment in its own
  colours.

## [1.950.0] — 2026-12-24

### Changed
- **The pads look like matte rubber, set into the panel.** The faces are
  warmer and a shade darker, with the dusty, slightly metallic sparkle taken
  out of the texture, and the pale rim along the bottom of each pad is gone -
  the edge stays dark and the shadow under it is tight, so a pad sits in the
  tray instead of on top of it.
- **The M and S badges are quieter.** Smaller and softer against the pad face,
  so the sample name reads first. They still light up in their own colours
  when a pad is muted or soloed.
- The amber outline on the selected pad and the colour strip along the bottom
  are unchanged.

## [1.949.0] — 2026-12-24

### Changed
- **The KEYS piano roll is easier to read.** The panel around the roll is now
  coated metal with its own bevel, and the timeline sits in a recess - but
  the note grid itself stays plain and high contrast, which is what you
  actually work on. Every C now draws a brighter line straight across,
  including over the keyboard, so you can find an octave at a glance, and
  bar lines are picked out in amber every four beats. Nothing moved: the
  keyboard, the controller lane and all the controls are where they were.

## [1.948.0] — 2026-12-24

### Changed
- **The STEMS page looks like hardware.** Each stem now sits on a strip of
  coated metal with its own bevel: the colour down its left edge lights up
  when that stem holds audio, the level meter is a column of LED segments
  that turn red at the top, S and M are moulded backlit keys, and the
  waveform sits in a recess cut into the panel rather than on a dark
  rectangle. Nothing moved - every control is where it was.

## [1.947.0] — 2026-12-24

### Changed
- **The pads are real rubber now.** Each pad is a photograph of a moulded rubber
  cap - soft corners, a highlight across the top left, deeper shade to the
  bottom right and a close shadow where it meets the panel - fitted to the pad
  so its shape and shadow stay true instead of being stretched to fill the
  space. The cap takes its colour from the theme you are on, so the pads belong
  to the window in Dark, Light, Midnight, Vinyl, Contrast and Rubber alike.
- **The small pad badges sit better.** The two corner icons are placed against
  the pad's face rather than the grid cell, so they no longer look pushed up
  against the edge.

## [1.946.0] — 2026-12-24

### Changed
- **New kits start colourful.** Each pad now comes with one of the eight pad
  colours already set, cycling across the grid, instead of all sixteen starting
  with no colour. It still shows as the thin strip along the bottom of the pad,
  and you can change it or clear it per pad as before. Songs you have already
  saved keep the colours you gave them.

## [1.945.0] — 2026-12-24

### Changed
- **The space behind the pads matches them.** The tray the pad grid sits in now
  carries the same fine rubber grain as the pads, so they look set into the
  panel instead of floating on it. Every theme gets it, not just Rubber.

## [1.944.0] — 2026-12-24

### Added
- **New Rubber theme.** A sixth look for the plugin, taken from the colour of
  the pads themselves - warm charcoal with an amber accent - so the window reads
  as one piece of hardware instead of pads on a grey panel. It sits with Dark,
  Light, Midnight, Vinyl and Contrast wherever you pick a theme.

## [1.943.0] — 2026-12-20

### Added
- **LOOPS Grid view.** The fourth view in the Workspace row is now available:
  scenes as rows, the four decks as columns. **Add Scene**, **Capture decks**
  (a scene from the loops on the decks now) and **Add Loop...** build it; a
  row's **Launch** button, or **Enter**, loads and plays that scene's loops on
  the decks, an empty cell stops its deck, and a loop already on its deck keeps
  its place. A scene detail panel renames, loads, clears and removes. The Grid
  shows what the decks really do, so changes made in any other view appear in
  it, and it scrolls up to 64 scenes. Scenes are saved with the song.
- Drop a loop file, or drag one from the sample browser, onto a Grid cell.

### Known limits
- There are still four decks, so no Add Track; the Grid launches at once rather
  than on the next bar; a scene remembers file paths, so a moved loop shows as
  missing.

## [1.942.0] — 2026-12-20

### Changed
- **The SYNTH tab is now INSTRUMENTS, and opens on a grid.** The tab always held
  more than a synth (Samples, Electric Piano, Organ, String Machine, FM Keys,
  Plucked Strings, Electric Bass, Bell and Mallet, Granular, Upright Bass), but
  you had to know to open the Instrument menu to find them. Now it shows every
  instrument as a tile with its picture and a line about it; click one to play it, and use
  **All instruments** at the top right to come back to the grid.

## [1.941.0] — 2026-12-20

### Fixed
- **My Kit / crates showed no samples on a big library.** While My Kit was
  catching up with a large library (hundreds of thousands of files) its folder
  clean-up read the whole catalogue for every folder it removed, which held up
  everything else, so the tab sat empty for a minute or more. It now looks the
  folder up directly: opening a folder took 90 ms instead of 61 s in our check.
  Updating the My Kit component (the installer) is what puts the fix on a
  machine.

## [1.940.0] — 2026-12-20

### Changed
- **The loop library remembers what it read.** The length, BPM and key of each
  loop are kept between runs, so a big folder is only read the first time (and
  again for any file you change). A progress line shows while it is reading.
- **Bigger folders.** The library now lists up to 20,000 loops (it was 500), and
  stays responsive while it reads.

## [1.939.0] — 2026-12-20

### Added
- **Loop library in LOOPS.** The **List** view now starts with a library: pick
  a folder with **Folder...** and every loop in it (sub-folders too) is listed
  with its length, BPM and key, which fill in as they are read. Search by name,
  key or BPM, sort by name, BPM or length, and send the picked loop to deck 1 to
  4 with the **Send to deck** buttons, or double-click it for the deck you have
  picked. The folder is remembered. Nothing is downloaded; BPM and key show a
  dash when they cannot be told.

## [1.938.0] — 2026-12-20

### Added
- **LOOPS workspace.** A **Workspace** row at the top of LOOPS picks how the
  four decks are shown: **Decks + Mixer** (the four decks over a new studio
  mixer), **Expand Edit** (one deck with a large waveform, a time ruler and
  zoom, the others as slim rows), **List** (a row per deck and a detail
  panel). **Grid** is listed but not available yet. Your loops, play state and
  settings do not change when you switch, and the choice is remembered.
- **Studio mixer for the loops.** A fader, level meter, **M**ute and **S**olo
  for every deck, and one for the whole LOOPS group. Mute and solo are saved
  with the song.
- **Zoom on a loop.** In Expand Edit, **Zoom +** and **Zoom -** magnify the
  waveform up to 16 times; scroll the mouse wheel over it to move along.

### Changed
- **Double-click a loop's waveform to expand it.** A single click picks the
  deck; an empty deck still opens the file chooser. The heading and hint text
  above the decks were removed to give the decks the room.

## [1.937.0] — 2026-12-20

### Added
- **Five ways to lay out ARRANGE.** A **View** dropdown beside + Add picks
  **Classic Song Editor**, **Clip Launch Arrange** (the scenes and the LAUNCH
  banks, patterns and loops beside the timeline), **Rack + Timeline** (every
  track's instrument, level, pan and meter beside its lane), **Track Lane
  Focus** (tall lanes, tall automation lanes, a larger clip editor) and
  **Performance Timeline** (the sections as scenes across the top, with
  + Intro, + Verse, + Hook, + Break and + Outro to plan the structure). It is
  the same timeline in every view, so your song, zoom, scroll and selection do
  not change when you switch, and the choice is remembered.

### Changed
- **No more empty block under the tracks.** The lanes now grow to use the
  height there is, instead of leaving a blank area below a short project.
- On a narrow window a side pane is left out rather than squeezing the
  timeline.

## [1.936.0] — 2026-12-20

### Added
- **SFZ keyswitches play.** Instruments that pick an articulation with a
  low key (sustain, staccato, pizzicato) now do: the switch key chooses which
  samples answer and makes no sound itself. `sw_default` sets the starting
  switch. Before, every articulation sounded at once.
- **Saved versions branch.** Load an older version, change something and
  save, and the new version is shown under the one it grew from. Right-click
  **History**: versions that grew from another are indented, a version that
  split into two is marked "branches", and the one you are on says "you are
  here". Trimming keeps the version a branch split from. Older History folders
  read as a plain list, as before.

### Fixed
- **DISCOVER's other sub-tabs are clean again.** The audition and send
  headings, seek bar, transport buttons, Tap chop, chop lane and its pad grid
  stayed drawn over the YouTube Crate and Convert sub-tabs. They now hide
  there and come back on Local Files.

## [1.935.0] — 2026-12-19

### Fixed
- **The chop lane in DISCOVER now actually draws.** It was mounted but never
  ticked, so it sat on the deck's own "load a record" message and never
  showed a waveform. It is also open by default and follows whatever you are
  previewing - the button hides it instead of opening it.

### Added
- **Drag a chop out.** Drag a pad in the DISCOVER grid out of the window and
  that chop lands as a WAV wherever you drop it - a DAW track, a folder,
  Explorer. Right-click a pad for **Send this chop to pad N** when you want
  one chop rather than the set.
- **The right-hand panel reads as two jobs**, AUDITION and SEND, with the
  volume slider finally showing its value.

## [1.934.0] — 2026-12-19

### Added
- **A chop lane under the video in DISCOVER.** The same waveform strip the
  deck has, with numbered chops you can drag, and the same mini pad grid
  beside it showing where they would land. Press **Chop this** to open it -
  a video works like any sample, no converting first.
- **Chops go where you say.** **Send chops** asks for a destination: the
  bank's empty pads, pads from the selected one, or the deck. Nothing is
  overwritten until you choose and press.

## [1.933.0] — 2026-12-19

### Added
- **Random, on the deck's chop bar.** One press chops the record a different
  way every time - the recipe is rolled too, not just where the cuts land -
  and it tells you what it rolled. Right-click to hear it before it lands.

## [1.932.0] — 2026-12-19

### Fixed
- **Videos play in DISCOVER again.** A clip opened since v1.920.0 could come
  up with no picture and no sound: indexing a video's soundtrack started
  Windows' media stack in a cut-down mode, and the preview needs all of it.

## [1.931.0] — 2026-12-19

### Changed
- **The deck looks like a real record.** Grooves you can see, the wider gaps
  between tracks, a machined rim with two rows of strobe dots, and a
  highlight that stays where the light is while the disc turns under it.

## [1.930.0] — 2026-12-18

### Added
- **MIDI for your chops.** A **MIDI** button on the chop bar, in Discover and
  on the deck -- drag it into your DAW and it plays the chops in order, on
  the pads they landed on.

### Fixed
- **Dragged-out MIDI keeps its dynamics.** Exported parts came out with every
  note the same volume and dead on the grid; they now carry the accents and
  the feel you hear in Pads.

## [1.929.0] — 2026-12-18

### Added
- **Melodies over more than one bar.** Pick **Bars** in the melody generator
  and you get a phrase -- call, answer, call again, turnaround -- instead of
  the same bar repeated.

## [1.928.0] — 2026-12-18

### Changed
- **Melodies sound like phrases now.** Notes fall where a player would put
  them and notes outside the chord resolve into it. Both can be switched off
  in the melody generator (**Phrase it**, **Resolve notes outside the
  chord**).

## [1.927.0] — 2026-12-18

### Added
- **Chord rhythms.** Chords no longer always land on the four beats: choose
  **pushed**, **stabs**, **two chords held** or **charleston** in the chord
  generator.

## [1.926.0] — 2026-12-18

### Changed
- **Generated melodies and chords now sound played.** Accents on the strong
  beats, ghost notes between, and a touch behind the beat instead of every
  note at the same volume. The melody generator has a **Feel** slider for how
  much of that you want, and a seed box so a line you liked comes back.

## [1.925.0] — 2026-12-18

### Added
- **Chop to pads.** In DISCOVER's chop bar, **Chop to pads** puts the chops
  you just heard onto the empty pads without touching the deck. **On the
  deck** does it the old way when you want the record there too.

## [1.924.0] — 2026-12-18

### Added
- **Hear the chops first, on the deck too.** DECK CHOP > **Auto... > Hear the
  chops first**: listen to the chops on the deck before they go onto pads.

## [1.923.0] — 2026-12-18

### Changed
- **Auto-chop now keeps the best chops**, spread across the whole clip,
  instead of whichever came first. Hover **Chop it** to see what it kept.

## [1.922.0] — 2026-12-18

### Added
- **Tap chop.** In DISCOVER, press **Tap chop**, play the clip, and tap on
  each cut you want. Press it again to turn your taps into chops you can
  hear before applying. Works on a video as well as a sample.

## [1.921.0] — 2026-12-18

### Added
- **Hear the chops first.** Right-click a clip in DISCOVER > **Hear the chops
  first**, pick a recipe, and listen to the chops one by one before anything
  is chopped. **Chop it** when you like them, **Discard** when you do not.

## [1.920.0] — 2026-12-18

### Fixed
- **Videos now get a waveform, a tempo and a key** like any other file in
  DISCOVER, so search by sound, Similar, the chop recipes and Fit to song all
  work on a clip without converting it first.

## [1.919.0] — 2026-12-18

### Added
- **Held parts.** Tick Kick (or any role) on the drum generator and Generate
  leaves that pattern alone while the rest are written again.

## [1.918.0] — 2026-12-18

### Added
- **This bar is...** on the drum generator: main groove, intro, build or
  turnaround. It sets the knobs for you and shows you what it set.

## [1.917.0] — 2026-12-18

### Added
- **Match key.** On the deck: pitches the loop to your song's key in one
  press, by the shortest move. Hover it to see what the move will be.

## [1.916.0] — 2026-12-18

### Added
- **Flip the chops.** Kit menu: same sounds, new order, one press. Lock the
  pads you want to keep first.

## [1.915.0] — 2026-12-18

### Added
- **Drag the loop to your DAW.** From the strip under the deck's pitch fader,
  straight into your arrangement - tempo and key in the file name.

## [1.914.0] — 2026-12-18

### Added
- **Half and 2x on the deck.** One press each, at the end of the pitch fader.
  Press again to come back. With Key Lock on they change tempo without pitch.

## [1.913.0] — 2026-12-18

### Added
- **Show the tour again.** In the project menu, whenever you want it - it
  starts at the beginning and ends with the first-beat checklist.

## [1.912.0] — 2026-12-18

### Added
- **Sounds on the pads in one press.** The checklist's first step can load the
  sixteen drums that ship with the plugin - just the sounds, not the demo beat.

## [1.911.0] — 2026-12-18

### Added
- **New song, show me how.** On the start screen, next to New song: the same
  empty project, with the five-step checklist already open.

## [1.910.0] — 2026-12-18

### Changed
- **Templates explain themselves.** Pick one on the start screen and a line
  under it says what the arrangement actually is.

## [1.909.0] — 2026-12-18

### Added
- **The checklist takes you there.** The step you are on has a button that
  opens the right tab, and the list moves to the corner so you can still read
  it while you work.

## [1.908.0] — 2026-12-18

### Added
- **Your first beat.** Five steps to a beat, ticked off as you do them - not as
  you click Next. Shown after the tour, and in the project menu whenever you
  want it back.

## [1.907.0] — 2026-12-18

### Fixed
- RENDER: **a bounce says when the disk is too full, before it starts**
  (ADR-1007). Bouncing a strip or consolidating a track used to write the file
  and fail part way through on a full disk, leaving an unfinished file and a
  message that looked like a fault in the plugin. Now it works out roughly what
  the render needs, compares it with what the disk has, and tells you both
  numbers instead of starting. A disk that cannot be asked never blocks a
  render. (v1.907.0)
## [1.906.0] — 2026-12-18

### Added
- ARRANGE: **markers from the sections** (ADR-1006). Right-click the ruler and
  pick "Markers from the sections" to get one marker per section, at its first
  bar, named for it - ready for the number keys. Markers you typed between
  sections are left exactly where they are, and if any of yours sit on a
  section start you are told how many before anything is rebuilt. (v1.906.0)
## [1.905.0] — 2026-12-18

### Added
- MIXER: **Mix Prep ends with the mix** (ADR-1005). Under the channel rows,
  one more line: the whole mix's loudness and whether it is on target, over the
  target's peak ceiling, or short of it. Channels are judged on peak, because
  that is the headroom they owe the mix; the mix is judged on loudness, because
  that is what the listener hears. (v1.905.0)
## [1.904.0] — 2026-12-18

### Added
- MIXER: **an audio track can be bounced in place too** (ADR-1004). The bounce
  from the last release took pads and buses; now a whole audio track - its
  clips, its channel strip, its effects - renders to a single clip, and the
  track it came from is muted rather than cleared. Bouncing the last track puts
  the result on a new track instead of on top of itself. (v1.904.0)
## [1.903.0] — 2026-12-18

### Added
- ARRANGE: **consolidate every track at once** (ADR-1003). The same 4, 8, 16 or
  32 bars as "Consolidate this track", but across every audio track that has
  two or more clips over those bars. Tracks with a single clip are left exactly
  as they are rather than rendered into a copy of themselves. (v1.903.0)
## [1.902.0] — 2026-12-18

### Added
- PROJECT: **captures this project does not use** (ADR-1002). The captures
  folder fills up with recordings, deck grabs and bounces that nothing points
  at any more. The project menu now lists them - how many, how big - and, if
  you say yes, sends them to the recycle bin. Nothing is deleted without
  asking, nothing outside the captures folder is touched, and the dialog says
  plainly that a capture another project uses will look spare here, because a
  project only knows its own files. (v1.902.0)
## [1.901.0] — 2026-12-18

### Added
- CONTROLLER: **the returns can be mapped too** (ADR-1001). Reverb 1, Reverb 2
  and the Delay each get a level and a mute a control layer can learn, next to
  the four buses from the last release - so a surface can ride the reverb, not
  just the channels going into it. Soft takeover and fine (14-bit) control work
  as they do on a bus fader. (v1.901.0)
## [1.900.0] — 2026-12-18

### Added
- MIXER: **the loudness target now says what it means** (ADR-1000). Under the
  integrated reading, a line in words: on target, louder or quieter by so much,
  or over that target's true-peak ceiling. Each target carries its own ceiling
  instead of one line for all of them, and three more targets join the list -
  loud streaming (-9), club PA (-8) and tape or vinyl (-18). It measures and
  says; it never moves your master for you. (v1.900.0)
## [1.899.0] — 2026-12-18

### Added
- PROJECT: **a project made by another version says what could not be read**
  (ADR-0999). Projects now record which version saved them. Open one made by a
  newer version and anything it carries that this version does not understand
  is named, with a warning that saving over the file would drop those parts and
  a suggestion to save under a new name instead. Projects from older versions
  open quietly, as before. (v1.899.0)
## [1.898.0] — 2026-12-18

### Added
- ARRANGE: **several clips rendered into one** (ADR-0998). Right-click a bare
  part of an audio track and pick "Consolidate this track": 4, 8, 16 or 32 bars
  from there. Everything on that track over those bars - trimmed, gained,
  faded, repeated, each at its own tempo - becomes one file and one clip that
  sounds the same and is one thing to move. The file is cut to the bars the
  clips actually cover, and the item stays greyed until there are at least two
  clips to join. (v1.898.0)
## [1.897.0] — 2026-12-18

### Added
- MIXER: **a return can go through a bus** (ADR-0996). Reverb 1, Reverb 2 and
  the Delay went straight to the master and nowhere else. Right-click a return
  strip and send it through Bus A to D instead, so the bus's effects, fader and
  pan are on the reverb too - reverb into the glue bus, or the delay sharing a
  filter with what feeds it. Saved with the project and with a mixer snapshot;
  anything saved before this still goes to the master.

## [1.896.0] — 2026-12-18

### Added
- CONTROLLER: **learn says which port it heard** (ADR-0995). A binding learned
  in the Standalone records the port it came from and the mapping list shows
  it, so two surfaces are visibly two surfaces. Where two controls on different
  ports send one message, the list says so and says why a DAW cannot tell them
  apart - the host merges MIDI before the plugin sees it. Nothing is filtered:
  a mapping answers exactly what it answered before.

## [1.895.0] — 2026-12-18

### Added
- CONTROLLER: **a control layer can reach the mixer** (ADR-0994). The four
  buses now have a fader and a mute a profile can learn, on any layer, so a
  layer can be a mixer page instead of only decks and pads. The master is not
  among them on purpose - its level is a host parameter, and the controller
  reads on the audio thread.

## [1.894.0] — 2026-12-18

### Added
- CONTROLLER: **a mapping that belongs to the project** (ADR-0993). Every
  project uses the same controller mapping, as before - unless you turn this
  on, and then the project remembers which profile it was built around and asks
  for it again when it is opened. A project that wants a profile this machine
  does not have says so and leaves the mapping in use alone.

## [1.893.0] — 2026-12-18

### Fixed
- EXPORT: **the same media is copied once** (ADR-0992). A portable project
  copied a file again for every way its path was spelled - `C:\Kits\Kick.wav`
  and `c:/kits/kick.wav` are one file - and again for the same recording under
  a second name, so a delivery folder carried `Kick.wav` and `Kick (1).wav`
  with one pad pointing at each. One copy now, with every reference resolved
  to it.

## [1.892.0] — 2026-12-18

### Added
- MIXER: **bounce a strip in place** (ADR-0991). A pad or a bus can be
  rendered with its own effects and dropped onto an audio track, and the strip
  it came from is muted - the sound committed, the CPU back. Muted, not
  cleared: delete the clip and the strip is exactly as it was. A live freeze is
  still a separate piece of work.

## [1.891.0] — 2026-12-17

### Added
- ARRANGE: **automation that still points at something real** (ADR-0990).
  Emptying an insert slot left behind a lane that switched nothing, and
  swapping two slots left each lane switching the other effect - neither said
  so. An emptied slot's lane is now removed with the effect, a slot given a
  different effect keeps its lane (on and off still mean on and off there), and
  two slots that trade places take their automation with them.

## [1.890.0] — 2026-12-17

### Added
- ARRANGE: **automation drawn in steps** (ADR-0989). Alt-drag draws a run of
  points at the pointer's height, which suits a ramp and not a staircase. The
  height can now snap to a grid of its own - off / on, or 3, 4, 5, 9 or 13
  even steps - picked by right-clicking bare lane, which did nothing before.
  Off is the default and nothing changes with it off. It applies to the drawn
  run and to a single clicked point alike.

## [1.889.0] — 2026-12-17

### Added
- ARRANGE: **Make its own file** (ADR-0988). A clip menu item that bounces that
  placement - trim, repeats, tempo-follow, gain and fades baked in - to a file
  of its own in Boom Bap Captures and points the clip at it, so it stops
  following the original.
- ARRANGE: **Insert room** (ADR-0988). Right-click bare track: 1, 2, 4 or 8
  bars of room made at that bar, on that track or on every track, moving the
  clips at or after it later. Ripple delete has been there since the audio
  lanes arrived; making room has not.

## [1.888.0] — 2026-12-17

### Added
- ARRANGE: **several clips at once** (ADR-0987). Ctrl-click adds a clip to the
  selection and shift-click takes the run, exactly as the section blocks have
  always worked. Copy, paste, duplicate and delete - from the menu or with
  Ctrl+C / Ctrl+V / Ctrl+D and Delete - act on the whole picked passage,
  keeping the gaps between its clips and the spacing between its tracks. A
  right-click on a clip outside the selection still acts on that clip alone.

## [1.887.0] — 2026-12-17

### Added
- ARRANGE: **Place & trim exactly...** (ADR-0986). Type a clip's bar, where in
  the file it starts and how long it plays, instead of only dragging its edges.
  An empty field keeps what the clip has; the file's own length holds the rest
  in range. The video lane has had this since v1.639.0.

## [1.886.0] — 2026-12-17

### Added
- ARRANGE: **a clip that repeats** (ADR-0985). A clip's menu can set it to play
  2, 4, 8 or 16 times instead of placing the same file over and over. The
  repeats are drawn with a divider at each pass and an "x4", the fades still
  run once over the whole thing, and trimming still works on one pass.

## [1.885.0] — 2026-12-17

### Added
- ARRANGE: **choose when a scene lands, and cue a stop.** Scenes used to switch
  on the next bar whatever you were playing; now you can ask for Now, 1, 2 or
  4 bars, counted from when playback started - so a scene can land on the
  phrase instead of in the middle of it. You can also cue a **stop** on the
  same boundary. Right-click the Scenes grid. One bar is still the default, so
  nothing changes unless you ask for it.

## [1.884.0] — 2026-12-17

### Added
- PADS: **loop between the hits.** In the Process menu, snap the loop to the
  hits either side of your region - then move it on, or back, one hit at a time
  with the same number of hits inside it. Walk a loop through a break without
  it changing length. If there are no clear hits, it says so and leaves the pad
  alone.

## [1.883.0] — 2026-12-17

### Added
- SEQUENCER: **a seed, so you can get a pattern back.** Generate, Continue and
  Humanize used to make something different every time with no way back to the
  one you liked. Each generation now shows its seed; type that seed in and you
  get that exact pattern again. Leave the box empty and it picks one for you,
  as before.

## [1.882.0] — 2026-12-17

### Added
- PADS: **Grain** - set the vintage stretch's cycle length and overlap
  yourself, from the Stretch Mode menu. Tight, Loose and Buzz are now starting
  points rather than the only three options: short cycles buzz, long ones
  warble, and everything between is yours. Leave it at 0 and the mode decides,
  exactly as before.

## [1.881.0] — 2026-12-17

### Added
- PADS: **move a run of warp markers together.** Shift several markers at once
  and the timing between them stays exactly as it was - which is the whole
  point of a groove. The run stops when it reaches the next marker, and
  everything in it stops together.

## [1.880.0] — 2026-12-17

### Changed
- PADS: **the Process menu now tells you what it is about to do** - that it
  writes a new audio file and puts it on the pad, and that the file you loaded
  is not changed. For Gain +3 dB and Gain -3 dB it offers the pad's own trim
  instead, which does the same thing and can be taken back at any time.

### Fixed
- DISCOVER: **relinking no longer picks the wrong file.** If the same file name
  existed in more than one folder, relink used whichever it happened to find
  first and told you it had worked. Now it leaves those alone and says so - you
  get three numbers: how many were relinked, how many it could not choose
  between, and how many it could not find.

## [1.878.0] — 2026-12-17

### Fixed
- PADS: **swapping a sound inside an instrument stays in tune.** Replacing one
  sample of a multi-sampled instrument left the old sample's pitch behind, so
  the new sound played at the wrong pitch across its keys. It is now measured
  from the new sound - and when there is no pitch to measure, like a drum, the
  instrument's tuning is left exactly as it was.

## [1.877.0] — 2026-12-17

### Added
- MIXER: **Before / After**. One button switches every channel strip out so you
  hear the mix untreated - and it **matches the level** between the two, so you
  are judging the processing rather than the loudness it added. The button
  shows the match it applied. It resets when you reopen the project, because
  it is a thing you do while listening, not a setting.

## [1.876.0] — 2026-12-17

### Added
- MIXER: **Mix Prep** - one table showing every channel's loudest point,
  whether that level is clipping, hot, fine, quiet or silent, and the trim
  that would give it proper headroom. Rows that need attention are highlighted.
  Click a row to tick it off once you have dealt with it, or right-click to set
  its trim straight away. The ticks are saved with the project.

## [1.875.0] — 2026-12-17

### Added
- New insert effect: **Early / Late Reverb**. Every reverb until now was a tail
  only. This one also gives you the *first bounces off the near walls* - the
  part that tells your ear how big the room is - and a Balance control between
  them. Turn Balance down for a tight room with a clear front, up for a wash
  with no front, or leave it in the middle, which is what a real room sounds
  like. Size moves those first reflections further out as the room grows.

## [1.874.0] — 2026-12-17

### Added
- MIXER: **Air** on the channel strip, under "Sibilance and air". Unlike a
  treble control, which can only lift top end that is already there, this
  **makes** it from the harmonics of the sound itself - so a dull or dark
  recording gains a sheen instead of just getting hissier. Pick where it starts
  (5 to 14 kHz) and how much.

## [1.873.0] — 2026-12-17

### Added
- MIXER: **de-essing on the channel strip**. Right-click a strip and look under
  "Sibilance" - pick where the "s" sits (4 to 9 kHz) and how far to duck it (up
  to 18 dB). It listens only to that band, so a harsh vocal calms down while
  the body of the sound is left alone, and it no longer costs you an insert
  slot to do it.

## [1.872.0] — 2026-12-17

### Fixed
- Switching an insert effect off used to cut its sound dead - a reverb or delay
  still ringing stopped mid-tail. Now the tail **rings out** and fades the way
  it would have, while the dry sound carries on untouched. Effects with nothing
  to ring, like an EQ or a compressor, still switch off instantly.

## [1.871.0] — 2026-12-17

### Added
- ARRANGE: hold **Alt** and drag across an automation lane to **draw** a run of
  points instead of clicking them in one at a time. Clicking and dragging work
  exactly as before.

## [1.870.0] — 2026-12-17

### Fixed
- Changing the tempo while a tempo-synced delay (**Multi-Tap**,
  **Bucket-Brigade Delay**) was ringing used to click, because the echoes jumped
  to their new spacing mid-tail. Now the delay slides to the new tempo over
  about a second, the way tape does, so a tempo ramp sounds like a tempo ramp.

## [1.869.0] — 2026-12-17

### Changed
- If you close the app part-way through the welcome tour, it picks up at the
  step you were on next time instead of starting over.

## [1.868.0] — 2026-12-17

### Added
- PADS: if a pad's effects hold the sound back - **Noise Reduction** and the
  **True Peak Limiter** both do, by design - its right-click menu now tells
  you how late it plays, so a part that sounds slightly behind has an answer
  instead of a mystery. Move the part a touch earlier to line it up.

## [1.867.0] — 2026-12-17

### Added
- ARRANGE: right-click an automation point and pick the **shape** it uses to
  reach the next one - a straight line as before, **ease** (slow at both ends),
  **hold, then move**, **move, then hold**, or **hold, then jump** for a stepped
  change. The points themselves never move, only the path between them.

### Changed
- ARRANGE: right-clicking an automation point now opens a small menu -
  **Remove this point** is the first item, the shapes are under it.

## [1.866.0] — 2026-12-17

### Added
- PADS: in a pad's **Insert FX** menu, **Hear only this one** switches the
  other effects off so you can tell what that one is doing - handy now that a
  pad holds eight. Pick it again and they all come back on (note: it turns
  every loaded slot on, so a slot you had bypassed yourself comes back too).

## [1.865.0] — 2026-12-17

### Changed
- PADS: a pad now holds **eight** insert effects instead of five. Right-click a
  pad and open its FX menu to reach slots 6-8; the MIXER strip still shows the
  first five buttons, and saved kits, chains and projects open exactly as they
  were.

## [1.864.0] — 2026-12-17

### Added
- KEYS: in the piano roll's note menu - **Velocity: 10% louder**, **10% softer**
  and **Velocity: scale by...** Unlike "all 100", these keep the performance's
  shape: everything moves together, loud notes stay the loud ones.

## [1.863.0] — 2026-12-17

### Added
- Right-click the undo-history button and pick **Name a version...** to give a
  saved version a name like "before I changed the drums". The date and time stay
  with it, and a blank name takes the name off again.

## [1.862.0] — 2026-12-17

### Added
- MIXER: right-click a strip > **EQ bands** to move the low shelf (60-320 Hz)
  and the high shelf (4-14 kHz), and to set how wide the Mid band is - from a
  broad tilt to a surgical notch. Everything starts where it always sat, so
  nothing you have already mixed changes.
- MIXER: **Mid acts only above a level (dynamic)** makes the Mid band work like
  a dynamic EQ - it only moves while that band is loud enough, so you can tame
  a resonance on the loud notes without dulling the quiet ones. Pick the level
  it starts at under **Dynamic mid above**.

## [1.861.0] — 2026-12-17

### Added
- KEYS: **Show the other synth tracks behind these notes** on the Notes menu -
  the clip's other tracks appear faint grey behind the one you are editing, so
  you can write a part against the others without switching back and forth.

## [1.860.0] — 2026-12-17

### Added
- KEYS: **Copy**, **Cut** and **Paste** notes on the Notes menu. Copy a phrase
  in one clip or track and paste it into another - it lands at the playhead, or
  at the clip's start when the transport is stopped. Anything that would fall
  past the end of the clip is left out, and it tells you when nothing fits.

## [1.859.0] — 2026-12-17

### Added
- Pads now remembers where to look for missing samples. Pick a search folder
  once and it is kept (up to 12, newest first); after that **Search remembered
  folders to relink media** checks all of them at once with no folder picker.
  **Remembered search folders...** lists them, adds another, or forgets one.
  A drive that is not plugged in is skipped quietly.

## [1.858.0] — 2026-12-17

### Added
- Sample Lab: slice plans can now leave and come back. Under **Slice plans**,
  export the open plan as a cue sheet (a plain text list of start and end times
  other editors read), import a cue sheet as this pad's plan, or save the plan
  under a name and recall it on any pad later. A cue sheet keeps the times and
  names; a saved plan also keeps each slice's trim and reverse. Imported slices
  outside the pad's region are dropped, and it tells you how many.

## [1.857.0] — 2026-12-17

### Added
- Sample Lab: each slice in a preview can now be set up before you apply it.
  Click a slice, then use "Trim the slice you clicked" to pull a loud one down
  (up to -24 dB), or "Play this slice backwards" for a reversed hit or tail.
  The waveform shows the trim and "rev" on the slice, and Apply puts both on
  the pad that slice lands on. Trims follow a slice when you split or merge it.

## [1.856.0] — 2026-12-17

### Added
- KEYS: Capture no longer always stops at the last phrase. Under Notes... >
  Capture takes, pick the last phrase (what it always did), the last few bars,
  or everything it still remembers, and set how many bars each of those means.
  Useful when you played straight through with no gap for it to find. Your
  choice is saved with the project.

## [1.855.0] — 2026-12-17

### Added
- DISCOVER: Right-click a clip in the crate and choose "Swap onto the selected
  pad, keeping its settings" to change what that pad plays without disturbing
  its name, trim, level or effects. Note that the clip's own In and Out points
  are not used here -- the pad keeps its own trim. Load the clip the ordinary
  way if you want its In and Out instead.

## [1.854.0] — 2026-12-17

### Added
- PADS: Right-click a pad and choose "Swap the sound, keep the settings..." to
  put a different sample under a pad you have already set up. Its name, trim
  and level stay as they were; only the sound changes. If the new sound is
  shorter than your trim, the trim shrinks to fit, and if it cannot fit at all
  the pad plays the whole new sound rather than nothing.

## [1.853.0] — 2026-12-14

### Improved
- PADS: Document cross-selection and add tests for path, timing and invalid identities.
## [1.852.0] — 2026-12-14

### Improved
- PADS: Keep slices from different source files from sharing a selection highlight.
## [1.851.0] — 2026-12-14

### Improved
- PADS: Refresh an open Chop Lanes window when another panel changes selection.
## [1.850.0] — 2026-12-14

### Improved
- PADS: Outline the matching Chop Lanes column across all lane views.
## [1.849.0] — 2026-12-14

### Improved
- PADS: Select a chop from its Chop Lanes column as it is painted.
## [1.848.0] — 2026-12-14

### Improved
- PADS: Clear selection when its Deck Chop is removed.
## [1.847.0] — 2026-12-14

### Improved
- PADS: Update the selected slice identity after a keyboard nudge.
## [1.846.0] — 2026-12-14

### Improved
- PADS: Publish the updated slice identity after a marker drag is committed.
## [1.845.0] — 2026-12-14

### Improved
- PADS: Map external selection back to its matching Deck Chop marker and pad.
## [1.844.0] — 2026-12-14

### Added
- PADS: Select a Deck Chop from the mini pad grid.
## [1.843.0] — 2026-12-14

### Added
- PADS: Select a Deck Chop from its waveform marker.
## [1.842.0] — 2026-12-14

### Improved
- PADS: Clear the shared selection when every preview region is skipped.
## [1.841.0] — 2026-12-14

### Improved
- PADS: Move selection to a kept slice when the current region is skipped.
## [1.840.0] — 2026-12-14

### Improved
- PADS: Keep slice selection stable when adjacent planned regions are merged.
## [1.839.0] — 2026-12-14

### Improved
- PADS: Keep slice selection stable when a planned region is split.
## [1.838.0] — 2026-12-14

### Improved
- PADS: Preserve the selected slice identity while moving a preview boundary.
## [1.837.0] — 2026-12-14

### Improved
- PADS: Refresh selection while a preview plan is open, including external changes.
## [1.836.0] — 2026-12-14

### Improved
- PADS: Highlight the matching slice inside the cached preview plan.
## [1.835.0] — 2026-12-14

### Improved
- PADS: Highlight the selected source region on the Sample Editor waveform.
## [1.834.0] — 2026-12-14

### Improved
- PADS: Keep selection in sync while the full slice sequence auditions.
## [1.833.0] — 2026-12-14

### Improved
- PADS: Publish selection when a preview slice is auditioned by mouse or keyboard.
## [1.832.0] — 2026-12-14

### Improved
- PADS: Select the first planned slice when a Sample Lab preview opens.
## [1.831.0] — 2026-12-14

### Improved
- PADS: Expose shared selection through Sample Editor, Deck Chop and Chop Lanes engine ports.
## [1.830.0] — 2026-12-14

### Improved
- PADS: Keep one session selection in the processor for all three editing surfaces.
## [1.829.0] — 2026-12-14

### Improved
- PADS: Reject missing sources, non-finite positions and empty time ranges.
## [1.828.0] — 2026-12-14

### Improved
- PADS: Quantize source positions to microseconds for stable cross-panel matching.
## [1.827.0] — 2026-12-14

### Improved
- PADS: Normalize source paths so case and slash differences still refer to the same file.
## [1.826.0] — 2026-12-14

### Improved
- PADS: Identify a slice by its source file and start time, independently of its pad number.
## [1.825.0] — 2026-12-14

### Added
- PADS: Open the selected Slice mode preview directly from Sample Lab.
## [1.824.0] — 2026-12-14

### Added
- PADS: Show Sample Lab as a direct button beside Slice in the Sample Editor.

## [1.823.0] — 2026-12-14

### Added
- PADS: Preview options can name each applied slice with its source name and slice number or timestamp.

## [1.822.0] — 2026-12-14

### Added
- PADS: Normalize kept preview slices independently to a shared -1 dBFS peak target.

## [1.821.0] — 2026-12-14

### Added
- PADS: Set slice attack and release fades; audition preview slices with those fades before applying.

## [1.820.0] — 2026-12-14

### Added
- PADS: Lock Beat Grid slicing to an entered tempo and show the chosen tempo in the preview.

## [1.819.0] — 2026-12-14

### Improved
- PADS: Preview boundaries show source time and bar/beat position when tempo is available.

## [1.818.0] — 2026-12-14

### Added
- PADS: Split a preview with Shift-click or merge the nearest boundary with Ctrl-click; Apply remains one undo step.

## [1.817.0] — 2026-12-14

### Added
- PADS: Right-click preview regions to keep or skip them before applying.

## [1.816.0] — 2026-12-14

### Improved
- PADS: Drag preview boundaries to refine two adjacent slices before applying.

## [1.815.0] — 2026-12-14

### Added
- PADS: Step through preview slices with Left/Right and audition the full plan in order with Space.

## [1.814.0] — 2026-12-14

### Added
- PADS: Audition every planned slice in order from the Sample Editor preview menu.

## [1.813.0] — 2026-12-14

### Improved
- PADS: Drag the playback handles on warp markers directly in the waveform. Marker order and source hits stay fixed; each drag commits as one undo step.

## [1.812.0] — 2026-12-14

### Improved
- DISCOVER: Auto Chop offers phrase, transient, beat-grid, even, random and silence-split recipes, using the clip's marked range.

## [1.811.0] — 2026-12-14

### Added
- DISCOVER: Send a local clip to deck 1 and chop its marked range onto empty pads with a phrase, transient or beat recipe.

## [1.810.0] — 2026-12-14

### Improved
- PADS: Preview any slicing mode using the exact regions Apply will commit. Audition destinations, inspect capacity and apply the cached plan in one undo step.

## [1.809.0] — 2026-12-14

### Improved
- PADS: Audition manual chops from their highlighted destination pads. Cut markers respect available pads, stay ordered and follow trim edits.

## [1.808.0] — 2026-12-14

### Added
- PADS: Use `[` and `]` to move through the active bank's computer-key pad window; each bank remembers its window for the editor session.

## [1.807.0] — 2026-12-14

### Added
- PADS: Key Pads displays the computer-key mapping on each reachable pad.

## [1.806.0] — 2026-12-13

### Fixed
- SEQ: A seeded roll that reproduces the current hits preserves undo and redo history.

## [1.805.0] — 2026-12-13

### Fixed
- SEQ: Ordinary Randomize ignores hits beyond the active pattern length when estimating density.

## [1.804.0] — 2026-12-13

### Added
- SEQ: Velocity shortcuts adjust all lit steps in the selected range while leaving unlit steps unchanged.

## [1.803.0] — 2026-12-13

### Added
- SEQ: Escape clears the selected step range without moving the cursor.

## [1.802.0] — 2026-12-13

### Added
- SEQ: Page Up and Page Down switch sequencer pages from the grid. The cursor keeps its column wherever possible.

## [1.801.0] — 2026-12-13

### Added
- SEQ: Home and End move the step cursor to the pattern boundaries. Shift extends the selected range.

## [1.800.0] — 2026-12-13

### Fixed
- ARRANGE: Exact video trim limits are checked against the decoded file duration when available.

## [1.799.0] — 2026-12-13

### Fixed
- ARRANGE: Scrubbing or stopping the transport past the trimmed range parks the preview at the chosen trim end.

## [1.798.0] — 2026-12-13

### Fixed
- ARRANGE: The trim slider keeps an open-ended trim when the right handle is at the end of the video.

## [1.797.0] — 2026-12-13

### Fixed
- ARRANGE: Exact video placement rejects invalid numbers and empty or reversed trim ranges without applying partial edits.

## [1.796.0] — 2026-12-13

### Added
- ARRANGE: Reset reference video trim to the full file while retaining its start bar.

## [1.795.0] — 2026-12-13

### Added
- ARRANGE: Place a reference video at the playhead from the Place dialog.

## [1.794.0] — 2026-12-13

### Added
- ARRANGE: Escape cancels an active MIDI note drag or clears the selected note before closing the editor.

## [1.793.0] — 2026-12-13

### Added
- ARRANGE: Ctrl+Left/Right navigates between MIDI clip notes in time order.

## [1.792.0] — 2026-12-13

### Added
- ARRANGE: Ctrl+D duplicates the selected MIDI note directly after itself when the full copy fits.

## [1.791.0] — 2026-12-13

### Added
- ARRANGE: Alt+Left/Right changes a MIDI clip note length without moving its start.

## [1.790.0] — 2026-12-13

### Added
- ARRANGE: Up and Down transpose a MIDI clip note by a semitone, or an octave with Shift.

## [1.789.0] — 2026-12-13

### Added
- ARRANGE: Left and Right move the selected MIDI clip note by one sixteenth while preserving its duration.

## [1.788.0] — 2026-12-13

### Fixed
- KEYS: Humanize keeps Synth note lengths intact at clip boundaries while still varying velocity.

## [1.787.0] — 2026-12-13

### Fixed
- KEYS: Quantize previews and applies only targets that fit the full note. Applying an unchanged result preserves history.

## [1.786.0] — 2026-12-13

### Fixed
- KEYS: Deleting an empty selection or clearing an empty Synth track leaves the undo and redo history intact.

## [1.785.0] — 2026-12-13

### Fixed
- KEYS: Undo and Redo refresh the Synth grid immediately so a following edit uses the restored notes.

## [1.784.0] — 2026-12-13

### Added
- KEYS: Ctrl+Shift+I extends the selection to all Synth notes that share a selected start tick.

## [1.783.0] — 2026-12-13

### Added
- KEYS: Ctrl+I inverts the Synth piano-roll selection within the current track.

## [1.782.0] — 2026-12-13

### Fixed
- KEYS: Changing the Note inspector value moves the whole Synth selection by a shared interval, limited by the highest and lowest selected pitches.

## [1.781.0] — 2026-12-13

### Fixed
- KEYS: Right-arrow nudges check the entire selected note lengths against the Synth clip end.

## [1.780.0] — 2026-12-13

### Fixed
- KEYS: Ctrl+D preserves complete Synth note copies and only duplicates when the whole selection fits in the clip.

## [1.779.0] — 2026-12-13

### Added
- KEYS: Ctrl+Shift+Z redoes a Synth piano-roll edit alongside Ctrl+Y.

## [1.778.0] — 2026-12-13

### Added
- KEYS: Ctrl+Shift+A extends the Synth selection to every note on the current track that matches a selected pitch.

## [1.777.0] — 2026-12-13

### Added
- KEYS: Alt+Up/Down adjusts selected Synth note velocities relative to their current values. Hold Shift for increments of 10.

## [1.776.0] — 2026-12-13

### Added
- KEYS: Resize selected Synth notes one grid step at a time with Alt+Left/Right. Note starts stay in place and the edit can be undone.

## [1.775.0] — 2026-12-13

### Added
- ARRANGE: Add a lane for the last supported mixer fader you moved.

## [1.774.0] — 2026-12-13

### Added
- ARRANGE: Drag the video lane start and trim handles, or enter exact values in the Place dialog.

## [1.773.0] — 2026-12-13

### Added
- KEYS: Choose whether the piano roll shows melody, bass, both or neither as read-only ghost notes.

## [1.772.0] — 2026-12-13

### Added
- SEQ: Randomize pad hits with a reusable seed and density, or reroll for a variation.

## [1.771.0] — 2026-12-13

### Added
- PADS: Move an existing warp marker to an exact time from the Process menu, with Undo.

## [1.770.0] — 2026-12-13

### Added
- PADS: Save the processed region to a new WAV of your choice and assign that copy to the pad.

## [1.769.0] — 2026-12-13

### Added
- PADS: Audition nearby files in a waveform preview and replace a pad sample while retaining its sound settings.

## [1.768.0] — 2026-12-13

### Added
- ARRANGE: Delivery folders can include a portable Pads project and its collected media.

## [1.767.0] — 2026-12-13

### Added
- PROJECT: Search a folder and preview filename matches before relinking missing media as one undoable edit.

## [1.766.0] — 2026-12-12

### Added
- PROJECT: Missing media lists unavailable files by source, with their original paths.

## [1.765.0] — 2026-12-12

### Added
- PADS: Kit macros exposes Volume, Pan, Tune and Decay using the existing host-automatable parameters.

## [1.764.0] — 2026-12-12

### Added
- MY KIT: Queue, audition and prepare library sounds from a session rack. Confirm the paired Pads destination before sending a rendered kit.

## [1.763.0] — 2026-12-12

### Added
- MIXER: The selected-strip inspector shows routing, insert bypass counts and EQ/compressor order.

## [1.762.0] — 2026-12-12

### Added
- MIXER: Mix Review shows sample peak, headroom and momentary loudness for the Master and buses.

## [1.761.0] — 2026-12-12

### Added
- PADS: Preview and audition a sample assignment with its exact destination before replacing a sound.

## [1.760.0] — 2026-12-12

### Added
- SEQ: Preview each timing and velocity change before applying a groove.

## [1.759.0] — 2026-12-12

### Added
- PADS: Slice > More adds a read-only Pitch view on the sample timeline.
  It shares zoom, trim and pending chop markers with the waveform.

## [1.758.0] — 2026-12-12

### Fixed
- TIME-STRETCH now preserves the audio after leading silence in a sample
  region. Previously, stretching those regions could silence the entire pad.

## [1.757.0] — 2026-12-12

### Added
- PADS: a third stretch character, Steady -- stretches in longer frames, so a
  held note or a pad wobbles much less when stretched a long way.

## [1.756.0] — 2026-12-12

### Added
- KEYS: Mirror, under Transform. Turn the selected notes upside down (around
  the first note or around the middle of them), or play them back to front.
  Lengths are kept and nothing outside the selection moves.

## [1.755.0] — 2026-12-12

### Added
- INSERTS: Split Decay Reverb. A hall where the low tail and the high tail
  ring for different lengths -- lows ringing on under a top that dies back,
  or the reverse. Decay, Bass and Mix.

## [1.754.0] — 2026-12-12

### Added
- MIXER: the strip's EQ can sit after the compressor instead of before it.
  Before, the compressor hears the EQ, so a boost drives it harder; after,
  the EQ shapes what the compressor has already evened out. The button on the
  EQ row says which (EQ>C or C>EQ).

## [1.753.0] — 2026-12-12

### Added
- MIXER: the strip compressor's stereo mode, on one button -- LINK (one gain
  for both sides, so the image holds still), UNLK (each side works for
  itself) or M/S. Older projects stay on LINK and sound exactly as before.

### Fixed
- MIXER: M/S on a strip said it compressed the centre and the sides
  separately; it did not, it still used one shared gain for both. It does
  now.

## [1.752.0] — 2026-12-12

### Added
- INSERTS: Shimmer Reverb. A room whose tail climbs an octave every time
  round, so a held chord turns into a choir above itself. Decay sets the
  room, Shimmer how much climbs.

## [1.751.0] — 2026-12-12

### Added
- INSERTS: True Peak Limiter. A ceiling that holds between the samples as
  well as on them -- which is where a file that measured fine still clips
  once it is encoded. Lookahead, so nothing gets through before the gain is
  down. Ceiling, Release and Drive.

## [1.750.0] — 2026-12-12

### Added
- INSERTS: Diffusion. A hit smeared out into a wash, with no tail added
  behind it -- a reverb puts a room behind the sound, this spreads the sound
  itself. Size, Amount and Mix.

## [1.749.0] — 2026-12-12

### Added
- INSERTS: Resonator. A tuned body the sound rings through: noise comes out
  as a pitch, a drum comes out with something behind it. Note sets the
  pitch, Decay how long it rings.

## [1.748.0] — 2026-12-12

### Added
- INSERTS: Band Delay. Three bands echoing at their own times, so the lows
  can answer late while the highs answer early (or the other way round).
  Time sets the middle, Tilt spreads the three apart.

## [1.747.0] — 2026-12-12

### Fixed
- INSERTS: Spectral Freeze no longer holds the first fraction of a second
  after it loads. Turning Hold up straight away used to keep a quarter of
  a window -- mush at the wrong pitch, held for good. It now waits until it
  has heard a whole window, whatever Hold says.

## [1.746.0] — 2026-12-12

### Fixed
- INSERTS: Spectral Freeze froze the left side only. The right channel
  never measured its own sound and held silence, so a frozen stereo sample
  collapsed to one side.

## [1.745.0] — 2026-12-12

### Fixed
- INSERTS: Spectral Freeze was holding a quarter of a window with the audio
  under the window's own fade, which is why it came out about 58 dB down.
  It now keeps the last full window of sound, in order.

## [1.744.0] — 2026-12-12

### Changed
- Internal: the engine tests can now put a signal through an insert effect
  and measure what comes back -- a ramp, a burst, two tones at once -- and
  there are checks for the five effects added in v1.733.0 to v1.737.0, plus
  one across every insert type that catches a new one going wrong without
  anybody remembering to add a case. `--suite inserts` runs them on their
  own in seconds instead of the whole suite's ten minutes.

## [1.743.0] — 2026-12-12

### Fixed
- INSERTS: Spectral Freeze turned every frequency by the same amount each
  frame, which made the overlapping frames cancel each other out instead of
  adding up. A held note stays at its own pitch and its own level now.
  (At Smear 0 a note that falls between two analysis points still wavers
  about 23 times a second -- see the notes for what that is.)

## [1.742.0] — 2026-12-12

### Fixed
- INSERTS: loading Spectral Freeze silenced the pad until Hold was turned
  up. Mix is the frozen sound's blend, not a mute: while nothing is frozen,
  the sound passes through.

## [1.741.0] — 2026-12-11

### Added
- MIXER: the compressor's gain reduction now leaves a trace -- the last
  little while of it drawn behind the live bar, so you can see whether it
  has been working all along or only caught one hit.

## [1.740.0] — 2026-12-11

### Added
- MIXER: "Compressor listens above" in a strip's right-click menu -- 80,
  120, 250 or 400 Hz. With SC on, this is where the compressor stops
  hearing the lows, so a kick that sits low or a bass that sits high can
  both be kept out of it. It was fixed at 120 Hz before, which is still the
  default.

## [1.739.0] — 2026-12-11

### Added
- ARRANGE: "Everything for another app, in one folder..." in the export
  menu. One folder with the mix, the stems, the MIDI, the arrangement to
  look at, copies of the samples your pads are playing, and a plain note
  saying what is in it and what is not. The samples are copies -- your
  originals stay where they are.

## [1.738.0] — 2026-12-11

### Added
- SAMPLE EDITOR: the region's length is now shown in seconds and, when a
  tempo was detected, in bars and beats, with where it starts. It follows a
  trim handle as you drag it.

## [1.737.0] — 2026-12-11

### Added
- INSERTS: Spectral Freeze. Hold catches the sound and keeps it: the
  moment you pressed it, sounded over and over as a drone you can play
  over. Smear moves it from a still chord towards a cloud.

## [1.736.0] — 2026-12-11

### Added
- INSERTS: Pitch Delay. Every repeat lands a few semitones from the one
  before it, so a single hit climbs or falls as it fades. Pitch goes an
  octave either way.

## [1.735.0] — 2026-12-11

### Added
- INSERTS: Reverse Delay. The sound is taken in blocks and each one comes
  back the other way round, with Feedback flipping it again every pass.

## [1.734.0] — 2026-12-11

### Added
- INSERTS: Multiband Dynamics. Three bands compressed on their own (split
  at 200 Hz and 2 kHz), so a loud kick cannot duck the hats and the vocal
  with it the way one wideband compressor does.

## [1.733.0] — 2026-12-11

### Added
- INSERTS: Expander -- the gate's opposite number. Instead of shutting the
  quiet parts off at a line, it leans on them by a ratio, so a loop keeps
  breathing while the room noise between hits drops away.

## [1.732.0] — 2026-12-11

### Changed
- Internal: the five new inserts below are registered the same way every
  insert is, appended to the type list, so every saved project's insert
  choices still point at what they always did.

## [1.731.0] — 2026-12-11

### Added
- SAMPLE EDITOR: Normalize the region, in the Process menu. The region's own
  peak sets the gain and the whole sample moves by it, so a chop keeps its
  level against the sound either side of it. If the loudest part of the sample
  is outside the region, the whole sample comes up to the ceiling instead and
  the region stays under it -- nothing is ever pushed into distortion.
  Silence is left alone.

## [1.730.0] — 2026-12-11

### Added
- CHOP: Split at silence, a new slice mode. Each slice is one run of sound,
  from where it starts to where it stops; the quiet between phrases belongs
  to no slice. The slider sets how long a gap has to be to separate two
  slices. On the deck, the Auto menu's "Where it goes quiet" does the same.

## [1.729.0] — 2026-12-11

### Fixed
- WEBSITE: the demo kit, the latest-release lookup and the radio catalogue
  each give up after 8 seconds instead of leaving the page saying it is still
  loading, and the radio no longer tries to read an error page as a
  catalogue.

## [1.728.0] — 2026-12-11

### Changed
- Internal: the engine tests now write a fixture for every audio format the
  plugin registers, read it back and print what each one actually does, so
  format support is measured by the build rather than described. Formats that
  only decode (MP3, MP4, WMA) are reported as untested rather than passed.

## [1.727.0] — 2026-12-11

### Added
- CONTROLLER: "Follow the built-in". Change one control of a built-in
  controller and only that change is saved -- every other control still comes
  from the built-in, so a later fix to it reaches you. Switch it off for a
  controller that should stand on its own. (A control you CLEAR comes back
  from the built-in; switch Follow off to drop one for good.)

## [1.726.0] — 2026-12-11

### Added
- CONTROLLER: two buttons for the pad banks. Learn Next pad bank and
  Previous pad bank and the controller steps through the four banks, wrapping
  around, switching at the next bar like any other bank change.

## [1.725.0] — 2026-12-11

### Added
- CONTROLLER: control layers. Each mapping can belong to every layer (as
  before) or to one of four, and a Layer button -- or Next layer -- on the
  controller chooses which is live, so the same knob can do four jobs. Two
  layers may share a MIDI message without it counting as a clash; the setup
  window names the layer on each row and shows which layer is live.

## [1.724.0] — 2026-12-11

### Changed
- MIDI: a MIDI Learn link you made by hand now wins over the automatically
  matched controller profile on the same CC. The profile is a guess about
  your hardware; the link is an instruction.

## [1.723.0] — 2026-12-11

### Added
- MIDI: an endless encoder can drive any MIDI-learned control. Pick how the
  encoder counts for that CC in the MIDI Map window and it nudges the
  parameter from where it is instead of jumping to its counter. Mod and Grain
  knobs, insert power and loop layers stay absolute-only.

## [1.722.0] — 2026-12-11

### Added
- MIDI: a MIDI Learn mapping can answer one MIDI channel instead of all 16.
  Switch on "Remember the channel" in the MIDI Map window before you learn,
  or set the channel on a row afterwards. Off by default, and mappings you
  already made keep answering every channel.

## [1.721.0] — 2026-12-11

### Added
- A sample with the wrong extension, or no extension at all, can now be
  dropped onto a pad, a deck, the sample editor or the bass lane: the drop is
  taken on what the file actually is. Sample-folder browsing still goes by
  extension, which is what keeps scanning a big library fast.

## [1.720.0] — 2026-12-11

### Added
- Loading a file now falls back to its content when its name does not help:
  a file with no extension, an extension nothing claims, or a WAV holding a
  codec that the WAV reader cannot decode. Files that were already loading are
  unaffected, and a file that is not audio is still refused.

## [1.719.0] — 2026-12-11

### Added
- CONTROLLER: Reload, for a profile file you edited by hand. If the file is
  missing or broken it says so and keeps the controller that is live, rather
  than leaving you with no mapping mid-session.

## [1.718.0] — 2026-12-11

### Added
- CONTROLLER: the MIDI device a profile belongs to is now shown and editable,
  and may be a pattern - "MIDI34*" takes any port whose name starts that way,
  and a term starting with ! leaves one out, as in "MIDI34*;!*Through*". A
  controller whose port is renamed on another machine, another USB socket or
  behind a hub is picked up again. Plain names behave exactly as before.

## [1.717.0] — 2026-12-11

### Added
- CONTROLLER: Export and Import, for carrying a controller you learned to
  another machine or sending it to someone with the same hardware. An imported
  file that clashes with a controller you already have is brought in under
  "(imported)" rather than replacing yours, and a file that is not a profile
  is refused with the reason.

## [1.716.0] — 2026-12-11

### Added
- CONTROLLER: the mapping list now has three columns - the control, the MIDI
  message it answers, and what the mapping does to the values ("inverted,
  Logarithmic, 10-60%, dead 8%, 35 ms"). Two controls learned onto the same
  message show that message in red, marked "(clash)", on both rows.

## [1.715.0] — 2026-12-11

### Added
- CONTROLLER: with Soft takeover on, the setup window says what it is doing
  to the selected knob or fader: waiting for it to reach the value on screen,
  through and following, or nothing heard from it yet. A held-back knob used
  to look like a broken mapping.

## [1.714.0] — 2026-12-11

### Added
- CONTROLLER: Smoothing, per knob or fader, up to 200 ms. A 7-bit knob over a
  wide range steps audibly and cheap faders jitter while held still; a few
  milliseconds of ramp hides both. The control still lands exactly on each
  end of its range.

## [1.713.0] — 2026-12-11

### Added
- CONTROLLER: a dead zone per knob or fader, up to 40% of the travel, taken
  off both ends. A fader that stops at 3 and 124 instead of 0 and 127 can
  reach both ends of its parameter again.

## [1.712.0] — 2026-12-11

### Added
- CONTROLLER: a response curve per knob or fader - Linear, Logarithmic (fine
  control at the bottom, the way a volume fader works), Exponential (fine at
  the top) or Switch (a knob acting as an on/off). The curve lands inside the
  minimum and maximum already set for that control.

## [1.711.0] — 2026-12-11

### Added
- Kit-wide macros: Kit Volume, Kit Pan, Kit Tune and Kit Decay move every
  pad at once. They offset what the pads play at rather than rewriting each
  pad's own settings, so putting a macro back to the middle restores the kit
  exactly. Automate them from your DAW or assign them with MIDI learn; they
  do not have their own knobs in the plugin yet.

## [1.710.0] — 2026-12-11

### Added
- STEMS: pick which local model the AI split runs. Drop another
  HT-Demucs-shaped `.onnx` into the AI folder beside the downloaded one and
  a picker appears above the split buttons; with only the downloaded model
  there, nothing changes. Each model's stems are cached separately, so
  switching re-separates instead of handing back the other model's work.

## [1.709.0] — 2026-12-11

- CLAP: fixed the plugin breaking a CLAP rule when a program change, a mapped MIDI control or SHIFT+SYNC moved a parameter while audio was running. Nothing changes in how any of them behave.

## [1.708.0] — 2026-12-11

- STEMS: until you pick a pad that has a sample on it, the panel on the right just tells you to pick one, instead of showing split and export controls that cannot do anything yet.

## [1.707.0] — 2026-12-11

- PADS: the pad bank uses the full width of its column again. The change in v1.706.0 left empty space on either side of the pads.

## [1.706.0] — 2026-12-11

- PADS: the pad bank is now square and centred, so pads stay square instead of stretching wide when the window is wide or the sample browser is closed.

## [1.705.0] — 2026-12-11

- BASS: the title strip above the note lane is gone, so the lane itself is taller, and the Octave buttons now sit next to Sound instead of a row away.

## [1.704.0] — 2026-12-11

- TURNTABLE: the record's waveform now sits right under the platter instead of in the panel on the right, and your hot cues are drawn on it, so you can see where every cue sits in the track.

## [1.703.0] — 2026-12-11

- MY KIT: if a different copy of My Kit is already running on your computer, the tab now tells you which folder it came from instead of quietly showing that copy's library and settings.

## [1.702.0] — 2026-12-10

- DISCOVER: one Send to box picks where the previewed sound goes (selected pad, next empty pad or the turntable deck), then Send.

## [1.701.0] — 2026-12-10

- LOOPS: each track says whether it is empty, stopped, playing or recording; the rows line up across the four tracks; Wear, Reverb and Delay open with Tone controls.

## [1.700.0] — 2026-12-10

- PERFORM: each macro says what it moves; an armed macro (Assign on) is outlined and says so; a held effect says HELD until you let go.

## [1.699.0] — 2026-12-10

- MIXER: the Master stays pinned on the right while you scroll; the strips are grouped (Buses, Returns, Pads, Instruments, Decks and loops, Audio tracks); the panel under the strips says where the selected strip goes.

## [1.698.0] — 2026-12-10

- SYNTH: the oscillators, filter and envelopes stay on top; the rest (modulation, inserts, character, engine, LFOs) is one tab away below them. Every setting is kept when you switch tabs.

## [1.697.0] — 2026-12-10

- KEYS: the note tools (Quantize, Humanize, Notes, Voicing, Stamp, Note FX) are in one Transform menu, and Import / Export MIDI in one MIDI menu, so the part, tools and scale stand out.

## [1.696.0] — 2026-12-10

- ARRANGE: one toolbar row instead of two, so the tracks get more room. + Add now sits right above the track names, and + Automation sits with + MIDI track and + Audio track under the timeline.

## [1.695.0] — 2026-12-10

- SEQ: tidier. Bank, pattern and edit mode sit right above the steps; the selected pad's Nudge, Shift and swing (or a step's locks) sit under them; generating, pattern options and exporting are three menus in the top row. Nothing was removed -- everything is still in Ctrl+K.

## [1.694.0] — 2026-12-10

- ARRANGE: the picture above the header is gone, so the tracks get its height.

## [1.693.0] — 2026-12-10

- TURNTABLE: above the chop lane's mini pads, "Next chop: Bank A pad 5" says where the next chop lands, or "Bank A is full" when no pad is free.

## [1.692.0] — 2026-12-10

- Start screen: carry on where you left off is the big amber button. New song, the demo song and song templates sit together below it, and the dated versions are behind Earlier versions, asking before one opens.

## [1.691.0] — 2026-12-10

- View > Keyboard shows or hides the keyboard strip on the tab you're on; each tab remembers its own choice, and a hidden keyboard gives its height to the tab.

## [1.690.0] — 2026-12-09

- MIXER: every Arrange audio track's strip is now a full strip, like the SYNTH strips: the channel strip (high-pass, EQ, compressor, character), fader boost, Reverb 1, Reverb 2 and delay sends, an output to the master or a bus, headphone cue, link groups, solo-safe, colour and a stereo meter. Heard live and in the song export, and saved with the project. Your existing projects sound the same.
- ARRANGE: the MIDI editor's Octave - button shows its label properly.

## [1.689.0] — 2026-12-09

- Installer: before installing, you read and accept the license terms. This also shows when you update by running the installer.
- Updates: the update screen asks you to accept the license terms before Update now. Read the license opens it.

## [1.688.0] — 2026-12-09

- ARRANGE: an audio track's M, S and R buttons read in full instead of "..".
- MIXER: an Arrange audio track's strip is called AUDIO 1, AUDIO 2 and so on, as in ARRANGE (LOOPS keeps TRACK 1-4).
- The update screen shows the release notes as plain text.

## [1.687.0] — 2026-12-09

- Updates: the standalone app checks GitHub for a newer version each time it opens, downloads it in the background, and offers Update now or Later. Update now saves your session, installs the update and opens the app again.
- Installer: installing over an older version says it's an update. Uninstalling asks whether to keep your settings, presets and library index (kept by default). Your recordings, kits and projects are never removed.

## [1.686.0] — 2026-12-09

- ARRANGE and MIXER: delete a track. Right-click a track's header in ARRANGE, or its strip in MIXER, and pick Delete track. Its clips go with it and the tracks below move up. Ctrl+Z in ARRANGE brings it back, and adding a track can now be undone too.

## [1.685.0] — 2026-12-09

- MIXER: every Arrange audio track has its own strip, after LOOPS, named after the track: fader, pan, mute, solo and meter. The fader and pan are heard live and in the song export, and saved with the project. MIDI tracks play through their instrument's strip.

## [1.684.0] — 2026-12-09

- ARRANGE (Standalone): Use as DAW. The song timeline plays everything: sections play where they sit, straight through; audio and MIDI clips play on after the last section; the song stops at the end of everything. Click the ruler anywhere to play from there. Pads remembers the choice and opens on ARRANGE.

## [1.683.0] — 2026-12-09

- ARRANGE: each MIDI track can have a synth sound of its own. + MIDI track > New synth takes the next free SYNTH track (up to four, each with its own patch and mixer strip); Share a synth puts a track on one already in use. Edit a track's sound on the SYNTH tab.

## [1.682.0] — 2026-12-09

- ARRANGE: + MIDI track adds a track with its own instrument (Synth, Pads or Bass); right-click a track's header to change it. Right-click an empty spot and choose New MIDI clip to draw a part from scratch in the docked piano roll. Every MIDI clip on an instrument track plays through that instrument.

## [1.681.0] — 2026-12-09

- MY KIT shows the Boom Bap Producer Crates artwork on its start page.

## [1.680.0] — 2026-12-09

- Double-click a MIDI clip in Arrange to open a docked piano roll. Note edits are saved per placement and included in MIDI export.

## [1.679.0] — 2026-12-09

- Export aligned WAVs from Arrange audio tracks and export placed MIDI clips by track.

## [1.678.0] — 2026-12-09

- Arrange tracks have saved names and colours, record controls, and keyboard shortcuts for selected clips.

## [1.677.0] — 2026-12-09

- Place MIDI files, current drum patterns and Keys phrases as independent Arrange clips. MIDI clips can be moved, copied and played through the synth or pads.

## [1.676.0] — 2026-12-09

- Export edited Arrange clips as WAVs or Alt-drag them to another application. Exports include the clip's trims, fades, gain and tempo stretch.

## [1.675.0] — 2026-12-09

- Solo individual Arrange audio tracks from their headers.

## [1.674.0] — 2026-12-09

- Arrange audio plays without Sections. The Standalone ruler sets the start position, and the VST3 follows the host transport.

## [1.673.0] — 2026-12-08

- Arrange audio clips can be copied, pasted at the grid position, and moved to a chosen audio track. The grid includes eighth- and sixteenth-bar divisions.

## [1.672.0] — 2026-12-08

- Arrange starts with two audio tracks and can add up to sixteen, with the track count and mute states saved in the project.

## [1.671.0] — 2026-12-08

- Discover displays an animated record during audio-only preview, driven by the playback position.

## [1.670.0] — 2026-12-08

- Arrange audio clips can be split at the pointer, trimmed by dragging either edge, and faded by Shift-dragging an edge.

## [1.669.0] — 2026-12-08

- Turntable decks have an Eject button that stops playback and unloads the deck sample.

## [1.668.0] — 2026-12-08

- Arrange can place a copy of a pad's selected sample region onto an audio lane from the lane context menu.

## [1.667.0] — 2026-12-08

- Mixer channel processing and cue now reach pads on the dry playback path.

## [1.666.0] — 2026-12-08

- Stems shows loaded pads on demand and guides users to load a sample when needed.

## [1.665.0] — 2026-12-08

- Turntable deck shortcuts jump straight to playback, scratch, cues and loops, stems, and vinyl controls.

## [1.664.0] — 2026-12-08

- Discover frees up room for preview, adds previous and next controls, and can jump to a random point or pick a random chop range.

## [1.663.0] — 2026-12-07

- Browse, Save, Delete and Back share a row with the workspace tabs. Section headings sit above their tabs.
- Both decks keep automatic cuts on the detected starts. With Gate on, each chop stops at the next start. Auto Chop has three transient sensitivity levels.
- Pads can preview Auto and Even Chop, then audition regions from the waveform or destination pad numbers before applying. Synth Morph offers eight selectable blends.
- Bigger remains the startup size. In FL Studio, choose View > Mid if the bottom of the editor opens off-screen.

## [1.662.0] — 2026-12-06

- **Windows beta.** The toolbar and workspace tabs are grouped by task. Keys and Bass put their most-used editing tools next to the roll, and Mid is available under View.
- **FL Studio sizing.** If the editor opens partly below the screen, choose **View > Mid** to fit the controls on screen.
- **Tested hosts.** The beta loaded in FL Studio 26.1.1 and Ableton Live 12.4.7. Project recall, automation and closing during playback are still being tested.

## [1.661.0] — 2026-12-03

- **Fix: FL Studio froze when you removed the plugin.** Deleting Boom Bap Producer Pads from a project - and then trying to close FL - could lock FL up completely, with no error and nothing to do but end the process. The cause was found properly this time, from a capture of FL while it was frozen: a single pad texture was being released at the wrong moment during shutdown, which left FL waiting on the graphics driver forever. It is released at the right time now. If you have been avoiding deleting the plugin mid-session, you no longer need to.

## [1.660.0] — 2026-12-03

- **Fix: picking the wrong Python during installation.** If you pointed the installer's Python box at a version other than 3.10, My Kit's setup used it anyway and then failed partway through installing its packages, with a message that never mentioned the version. It now checks the Python you picked, uses your installed 3.10 instead if you have one, and - if you do not - tells you which Python it turned down and why, instead of asking you to install one you may already have.

## [1.659.0] — 2026-12-03

- **Security fix in Send to Pads.** Three weaknesses in the local bridge that receives kits from My Kit: a kit could name its samples in a way that wrote files outside the folder Pads keeps them in, and the 6-digit pairing code could be guessed by repeated tries. Sample names are now checked before anything is written, and wrong codes are slowed down and switch the receiver off after ten - turn it on again for a new code and port. A wrong code also used to go unanswered now and then, leaving My Kit showing nothing at all instead of saying the code was wrong; it now always says so. All of them needed Send to Pads to be switched on and something already running on your computer, so this was not a way in from the internet. Nothing about using Send to Pads changes, and My Kit does not need updating.

## [1.658.0] — 2026-12-02

- **Fix: the installer showed the wrong release notes.** The "what's new" page in the v1.644.0, v1.656.0 and v1.657.0 installers showed changes from v1.642.0 instead of the version you were installing. Only that page was wrong - those installers install exactly the version they say on the title bar, and nothing about the plugin was affected.

## [1.657.0] — 2026-12-02

- **Cancelling a stem separation on a turntable deck now stops sooner.** Switching records, closing the window or deleting the plugin while a deck was separating already stopped the separation itself, but the last few seconds of conversion work carried on in the background. It stops too now. Nothing about separating, caching or the progress readout changes.

## [1.656.0] — 2026-12-02

- **Fix: closing or deleting the plugin can no longer freeze or crash your DAW.** Three paths behind the MY KIT tab and Send to Pads could hold the host up, or reach into a plugin that was already gone: closing the tab waited up to seventeen seconds for My Kit's start-up to finish, a Send to Pads import waited thirty seconds for an answer that could never arrive once the plugin was going away, and a kit still being read could finish reading after the plugin had been deleted. None of them wait, and none of them call back into a plugin that is gone.
- **MY KIT and Send to Pads themselves are unchanged** - the tab, the pairing dialog under Kit..., and the setting that is saved with your project all work as before. Only what happens when you close them is different.
- Together with the deck stems fix below, this closes the "stopped responding" freeze some users hit in FL Studio when deleting a plugin instance.

## [1.649.0] — 2026-12-02

- **Fix: the deck stems feature could freeze the whole program.** Loading a record, switching records, deleting a plugin instance or closing the window could stall for up to twenty seconds while a stem separation finished a chunk - in a DAW that is the DAW freezing, which Windows then reports as "stopped responding". Nothing waits on the separator any more: cancelling is immediate, a new record starts its lookup straight away, and a separation still running when you close is dropped. Separating, caching and the progress readout work exactly as before.
- **Note:** this had been in the plugin far longer than the freeze reports, and is a separate cause from the MY KIT fixes above.

## [1.645.0] — 2026-12-01

- **Send to Pads.** My Kit can send a prepared kit straight to the plugin's active bank. Turn the receiver on in the plugin and pair it with the code it shows; then press Send to Pads in My Kit.
- **MY KIT: Show in plugin.** The tab offers Open in browser and Show in plugin. The embedded view is only created when you ask for it; Back returns to the buttons.
- **Fix: a saved kit stays open.** Opening a kit in the editor no longer closes it when the library selection refreshes.
- **Fix: My Kit indexing.** Restarting My Kit no longer re-reads the whole library. Only folders that changed are checked, and idle CPU is far lower.
- **Fix: closing the plugin with MY KIT open** tears the embedded view down without blocking the host.
- **Fix: MY KIT no longer reads the plugin's config incorrectly** when the file was saved by Windows PowerShell (byte-order mark).

## [1.644.0] — 2026-11-30

- **MY KIT tab.** The sample library is built into Pads. Open **MY KIT** to browse, preview, organize and prepare sounds without leaving the plugin. If My Kit is already running (for example the standalone app), the tab uses that copy instead of starting a second one.
- **Installer: My Kit component** (ticked by default). Setup finds Python 3.10 on your computer, sets up the libraries My Kit needs, and lets you choose the My Kit folder and, if you want, a specific python.exe. Uninstall removes My Kit's Python environment and leaves your library and settings alone.
- **My Kit Settings:** change the data folder (settings, library index and kit files) and the Python My Kit runs with. Your settings are copied, and your media never moves. Restart My Kit to use the new choice.
- My Kit uses the Boom Bap Producer Pads icon, and its default name is BBPP Crates. The folder layout is unchanged: Drums, Instruments, Sound Effects, Turntablism and Vocals. (Vox is now Vocals; existing Vox folders still work.)
- Controller setup shows problems with a profile (out-of-range channel or number, two controls on one message, a control bound twice) and says "Profile OK" when it is clean.
- The plugin's tab bar is two rows, so all tabs fit a normal window.
- Third-party notices for My Kit (PyAV, FFmpeg, x264, x265, NumPy) are in the My Kit folder.

## [1.643.0] — 2026-11-29

- Controller profiles can enable **Soft takeover**: absolute knobs/faders wait until
  they reach the current on-screen value, avoiding jumps. Moving the control by mouse
  or automation re-arms pickup. The choice is saved with the controller profile;
  existing profiles keep immediate response. Relative jogs/buttons and ordinary
  MIDI Learn are unchanged.
- Added the reference-derived expansion roadmap (L01-L82), with existing coverage,
  licensing/architecture gates and a clear distinction between planned and shipped.


## [1.642.0] — 2026-11-26

### Added

- MIXER: the 3-band EQ on each channel strip now draws a curve showing
  where Low/Mid/High are currently pointed, above the knobs -- the
  compressor already had its own live meter, the EQ didn't.

## [1.641.0] — 2026-11-20

### Fixed

- DISCOVER: watching a pasted YouTube URL now actually keeps it in your
  crate, instead of only "Add to Crate..." doing that. Pasting and
  watching several videos in a row no longer makes the earlier ones
  disappear.

## [1.640.0] — 2026-11-19

### Added

- STEMS: the AI drum stem can now be split further, into Kick, Snare and Hat files.
- Instruments loaded from SFZ files that use a pitch-bend range now actually bend when you move the pitch wheel.
- STEMS: a quick preview (vocals vs. everything else) before committing to the full split -- faster on longer files.

## [1.639.0] — 2026-11-19

### Added

- Bass: two new articulations -- Harmonics (Electric and Upright Bass) and Muted Upright.
- Mixer: a new M/S mode on every channel strip -- EQ the centre and the sides of the stereo image separately.
- Mixer: a new Transient Shaper insert effect -- punch up or soften the attack and the sustain, independently.
- TURNTABLE: each deck now shows its own waveform, with a line following playback.
- ARRANGE: the reference video can now start at any point in the song and play any trimmed section of the file, not just the whole thing from the beginning.
- STEMS: masking (two sounds fighting for the same space) is now checked between pads too, not just within one pad's own split stems.
- Room Upright (a free, CC0 acoustic piano) now installs with the plugin.

## [1.638.0] — 2026-11-19

### Changed

- The installer's welcome page banner now blends in instead of sitting in a dark box.

## [1.637.0] — 2026-11-18

### Added

- New "Melody to SEQ" button in STEMS: turns a pad's AI vocals stem into actual playable notes on that pad's steps.

## [1.636.0] — 2026-11-18

### Changed

- "Full Screen" is back to always filling the window exactly, no bars on the sides.

## [1.635.0] — 2026-11-18

### Fixed

- Fixed "Full Screen" leaving wide empty bars on the sides on a normal monitor -- it now fills the screen properly on most displays.

## [1.634.0] — 2026-11-18

### Fixed

- "Full Screen" properly maximizes again -- the last fix stopped it from stretching but also left it too small and centered instead of actually filling the screen.

## [1.633.0] — 2026-11-18

### Fixed

- Fixed "Full Screen" stretching the UI out of shape -- it now fits the screen the same proportional way every other window size does, just with no gap at the edges.

## [1.632.0] — 2026-11-18

### Fixed

- Fixed the bass image drawing twice over the knobs in BASS Sample mode.
- Cleaned up the installer's welcome page: fixed a hard-to-read logo and clearer feature list.

## [1.630.0] — 2026-11-18

### Fixed

- Fixed a possible crash from starting a second kit import before the first one finished.

## [1.629.0] — 2026-11-18

### Fixed

- Fixed a crash from picking a second preset/kit right after the first, before its samples finished loading.

## [1.628.0] — 2026-11-18

### Added

- STEMS now flags it when two of a pad's split stems are fighting for the same frequency range at the same time.

## [1.627.0] — 2026-11-18

### Added

- Each Turntable deck now shows its own Phase reading (stereo correlation) next to BPM/Key.

## [1.626.0] — 2026-11-18

### Added

- Imported SFZ instruments now respect ampeg_hold, so an instrument that holds its peak before decaying sounds the way its preset intended.

## [1.625.0] — 2026-11-18

### Added

- Imported SFZ instruments now respect polyphony, note_polyphony and polyphony_group limits, so a voice-capped region behaves the way its own preset intended.

## [1.624.0] — 2026-11-18

### Added

- Lock insert racks while browsing kits: click the PRESET label to turn it on, so browsing a kit no longer wipes your pads' effects.

## [1.623.0] — 2026-11-18

### Added

- Alt+drag now swaps two pads too (same as Shift+drag).
- The Turntable's Key readout shows a small note mark when it's a good harmonic match for the other deck.
- Stems: a re-encoded export can target 44.1kHz or 48kHz.
- Mixer: a Pop out button opens the mixer in its own window.
- Sample Editor: Grab can now freeze live input straight into a frozen Granular pad.

## [1.622.0] — 2026-11-18

### Added

- ARRANGE can load a muted reference video for scoring to picture. The project remembers its location and the preview follows the arrangement from the start.
- Right-click an ARRANGE audio lane to record a stereo performance from Deck 1 or Deck 2 as a clip.

## [1.621.0] — 2026-11-18

### Added

- ARRANGE can export a printable PNG with the song tempo, sections, bars, repeats, transpose, FX, notes and lyrics. Open **Export > Printable arrangement sheet (PNG)**.

## [1.620.0] — 2026-11-18

### Added

- SFZ presets using ampeg_vel2attack, ampeg_vel2decay, ampeg_vel2release or ampeg_vel2sustain now actually change envelope timing and sustain level with how hard you play, instead of always using the same fixed envelope.

## [1.619.0] — 2026-11-18

### Added

- SFZ presets using ampeg_delay now actually wait before the sample starts, instead of playing immediately. Releasing the key before the delay finishes cancels the note instead of letting it play late.

## [1.618.0] — 2026-11-18

### Added

- SFZ presets using pitch_veltrack now actually land sharper or flatter depending how hard you hit, instead of playing the same pitch regardless of velocity.

## [1.617.0] — 2026-11-18

### Added

- SFZ presets using fil_veltrack now actually brighten the filter on a harder hit, instead of sounding the same regardless of how hard you play.

## [1.616.0] — 2026-11-18

### Added

- SFZ presets using fil_keytrack now actually get a brighter or darker filter as you play up or down the keyboard, instead of a fixed cutoff everywhere.

## [1.615.0] — 2026-11-18

### Added

- SFZ presets using amp_random or pitch_random now actually vary level and pitch hit to hit, instead of always sounding exactly the same.

## [1.614.0] — 2026-11-14

### Added

- Added built-in UI translations for Arabic, French, Russian, Setswana, isiZulu and isiXhosa. Arabic uses the operating system font fallback.

## [1.613.0] — 2026-11-14

### Added

- Afrikaans, Deutsch, Portugues and Mandarin (中文) are now built into the plugin -- pick them straight from the Language menu, no file to write yourself. A user's own language file still overrides a built-in one of the same name.

## [1.612.0] — 2026-11-14

### Added

- The gear photo on SYNTH > Samples is noticeably smaller now, and the status text underneath it (loaded instrument, region count, or a load error) has real room instead of being squeezed into a thin strip.

## [1.611.0] — 2026-11-14

### Added

- The empty space between the bass's sound knobs and Volume/Pan now shows a small framed preview with the current sound's name under it, instead of blank canvas.

## [1.610.0] — 2026-11-14

### Added

- Each XY pad now shows what its X and Y axes actually move, and a live percentage while you're dragging it. The explanation above the macro knobs is one line now; hover it for the full steps.

## [1.609.0] — 2026-11-14

### Added

- A short or empty ARRANGE project now shows ruler, beat grid and lane backgrounds across the whole visible area instead of stopping after a few hundred pixels of blank canvas.

## [1.608.0] — 2026-11-14

### Added

- "Editing pad N (Name)" now sits right above the waveform in the inspector instead of in its own row under the whole grid. The sample search box on the left is now full width instead of a sliver next to the preview controls.

## [1.607.0] — 2026-11-14

### Added

- Each pad's number is a small corner badge now; the sample name itself reads bigger and bolder. On a tight grid the waveform thumbnail is the first thing to go, not the name or the status badges.

## [1.606.0] — 2026-11-14

### Added

- Every pad on the grid -- loaded or empty, at any grid size -- now has the same raised, molded look. Before, only a pad with a sample actually loaded got it; an empty pad (most of them, past 16) stayed a flat dark square.

## [1.605.0] — 2026-11-14

### Added

- The 8x8 pad grid now gets its own screenshot in the tour, and loaded pads show a faint real rubber-grain texture instead of a flat gradient.

## [1.604.0] — 2026-11-14

### Added

- The pad tray and the raised pad faces are now actually visible -- they were rendering in colours too close to the window background to tell apart.

## [1.603.0] — 2026-11-14

### Added

- The pad grid now looks like molded rubber pads sitting in a graphite tray instead of flat buttons, and pressing a loaded pad gives it a short press-down animation.

## [1.602.0] — 2026-11-14

### Added

- PERFORM, LOOPS, BASS and ARRANGE each now show a matching studio-gear photo above their controls.

## [1.601.0] — 2026-11-14

### Added

- Full Screen now stretches to fill the window completely, like a maximized Windows program -- no empty bars on the sides or top/bottom.

## [1.600.0] — 2026-11-14

### Added

- Fixed: Full Screen no longer hides the bottom of the window behind the taskbar.

## [1.599.0] — 2026-11-14

### Added

- "Full Screen" now means Bigger, and there's a new, bigger "Full Screen" button.

## [1.598.0] — 2026-11-13

### Added

- **Samples has a picture too.** Choosing Samples in the SYNTH tab now shows a picture of a sampler above the loaded instrument's status text, the same layout as the other instruments.

## [1.597.0] — 2026-11-13

### Added

- **Fixed: instrument pictures update straight away.** Switching instrument in the SYNTH tab now shows the new instrument's picture immediately; before, it changed only after leaving the tab and coming back.

## [1.596.0] — 2026-11-13

### Added

- **The built-in instruments have their pictures.** Electric Piano, Organ, Strings, FM Keys, Pluck, Electric Bass, Mallet, Granular and Upright Bass each show a picture of the instrument in the same warm studio room, above their controls.

## [1.595.0] — 2026-11-13

### Added

- **Built-in instruments have a picture view.** Choosing Electric Piano, Organ, Strings or another built-in instrument in the SYNTH tab now shows the instrument across the top of the panel, with its controls in a strip below. The pictures themselves arrive in an update to come; until then the panel shows the instrument's name.

## [1.594.0] — 2026-11-13

### Added

- **The BASS lane can play the modelled Electric and Upright Bass.** In the BASS sound menu, Bass > Electric & Upright now lists the modelled Electric Bass and Upright Bass sounds (Fingered, Slap Pop, Long Sustain and more). Pick one and your bass line plays it through the BASS strip, exports included. Picking any synth sound goes back to the synth.

## [1.593.0] — 2026-11-13

### Added

- **Each synth track has its own output and sends.** SYNTH 2-4 strips now have the Out menu (master or a bus) and Sends... (reverb 1, reverb 2, delay) in their strip menu. Until you change them, they keep following the SYNTH strip, as before.

## [1.592.0] — 2026-11-13

### Added

- **Undo and A / B work on every synth track.** Knob moves, preset loads and wavetables on Synth 2-4 undo with Ctrl+Z, and each track has its own A / B compare.

## [1.591.0] — 2026-11-13

### Added

- **Mixer snapshots include SYNTH 2-4.** Storing a snapshot now keeps the extra synth tracks' faders, pans, mutes and solos, and recalling it puts them back.

## [1.590.0] — 2026-11-13

### Added

- **Your keyboard plays the synth track you're looking at.** Pick Synth 2-4 in the SYNTH tab or in KEYS and your keyboard (MIDI channel 5) plays that track's sound; recording, step input and Capture put the notes on that track too. Channels 6-8 still play tracks 2-4 directly and now record onto them.

## [1.589.0] — 2026-11-12

### Added

- **Each synth track has its own notes.** In KEYS, the synth part's new **Synth 1-4** menu picks which track's notes you see and edit; each track plays its own sound, and the SYNTH part's WAV export includes them all.

## [1.588.0] — 2026-11-12

### Added

- **Synth tracks 2-4 have their own mixer strips.** In the MIXER, **SYNTH 2**, **SYNTH 3** and **SYNTH 4** appear while those tracks are on, each with its own fader, pan, mute, solo, meter and channel strip.

## [1.587.0] — 2026-11-12

### Added

- **Up to four synth tracks.** The menu at the top of the SYNTH tab now picks **Synth 1** to **Synth 4**: **Add a synth track** adds one (up to four), each with its own sound and presets, played on MIDI channels 5, 6, 7 and 8. Tracks 2-4 play through the SYNTH mixer strip for now; their own strips and KEYS notes come later.

## [1.586.0] — 2026-11-12

### Added

- **Groundwork for 2-4 synth tracks.** The plugin can now hold up to four synth tracks, each with its own sound, played on MIDI channels 5 to 8. Choosing how many tracks and editing tracks 2-4 come in the next update; until then there is no change to how the SYNTH tab works.

## [1.585.0] — 2026-11-12

### Added

- **Browse free instrument packs from inside the plugin.** SYNTH > Samples > **Library...** now lists the DecentSampler and SFZ instruments in folders you add (**Add a folder of instruments...**), pack by pack -- pick one to load it. Usual folders such as Documents/Decent Samples are offered when they exist, and **Find free instruments online...** opens Decent Samples or Pianobook to download more.

## [1.584.0] — 2026-11-12

### Added

- **More SFZ and DecentSampler instruments load.** Samples in the SYNTH tab now plays release samples (the sound when you let go of a key), random round robin, velocity and key tracking, and choke groups (a closed hi-hat cutting an open one), and reads SFZ files that use `#include` and `#define`. A preset's own knobs, effects and modulators no longer stop it loading: the samples play, and the status lists what was left out.

## [1.583.0] — 2026-11-12

### Added

- **Upright Bass, and two more electric bass sounds.** SYNTH > Instrument > **Upright Bass** is a new built-in voice -- a duller gut-string pluck with a woody body -- with three starting sounds (Jazz Pizzicato, Dub Upright, Slap Upright) and a **Thump** knob for how hard the finger knocks. **Electric Bass** adds **Slap Pop** and **Long Sustain** to its sounds. Both play on the SYNTH strip and save with the project.

## [1.582.0] — 2026-11-12

### Added

- **Granular synth.** SYNTH > Instrument > **Granular** plays each note as a cloud of short grains over a built-in voice-like sound whose vowel slowly changes -- the same grain engine as a pad's Granular mode. Three starting sounds (Slow Cloud, Vowel Drift, Glass Swarm) and four knobs: Position (where the grains play), Scan (seconds to move across the sound), Texture (small, dense, wide grains) and Release. Up to 8 notes; edits save with the project and the SYNTH part's WAV export uses it.

## [1.581.0] — 2026-11-12

### Fixed

- **The expanded sample editor covers its whole area.** Expand on the PADS tab now runs the editor down the full height of the pads, so no pad name shows under it and nothing at its bottom is cut off.
- **Pads played early follow a bank or pattern switch.** With a pad set to play early, the first hits after a bank, pattern or song section change now come from the new pattern. Those first hits play on the beat; the early timing picks up again straight after.

## [1.580.0] — 2026-11-12

### Added

- **Layered looping.** Once a LOOPS track has a loop, **REC** > **Add a layer** records one more pass on top -- again and again, like a looper pedal, up to eight layers. Each layer can be switched off and on, turned down, panned, transposed (it plays faster or slower round the loop) or reversed, and its on / off can be learned to a controller button so you can play the layers live. **Flatten the layers** mixes them into the loop when you're done. Layers are saved with the project.

### Fixed

- **Recording in the Standalone hears your microphone.** Recording into a pad or an audio lane got no sound in the Standalone even with the microphone chosen: it now opens the microphone's channels itself, and the Standalone takes as many inputs and outputs as your audio device has on.
- **The demo song stops.** Play/Pause and Panic now stop the Tape Loops a song section started, Panic stops the Standalone's playback and any count-in, and the Standalone reopens a project with its loops paused instead of playing.

## [1.579.0] — 2026-11-12

### Added

- **Record a loop.** Each LOOPS track has a **REC** button: record the input (a mic, a guitar, a keyboard) or the plugin's own output for **1, 2, 4 or 8 bars**. It starts on the next bar, and when it's done it plays straight on as that track's loop, in time with the song. The WAV is kept in Music > Boom Bap Recordings > Loops.

## [1.578.0] — 2026-11-12

### Added

- **Audio clips that follow the tempo.** Right-click a clip in ARRANGE and choose **Follow the song's tempo**: it's stretched to fit the song's tempo, its pitch kept -- change the tempo and it follows. The clip's tempo comes from its file name ("Drums 90bpm.wav"); without one, the song's tempo when you switch it on.

## [1.577.0] — 2026-11-12

### Added

- **Early or late by up to half a second.** Right-click a pad's or the bass's strip in the MIXER and choose **Timing**: push it ahead of the beat (a bass that leads) or lay it back behind it, from 20 ms to half a second, or type your own. Pads you play live still play at once -- only the sequenced notes move.

## [1.576.0] — 2026-11-12

### Added

- **Open a MIDI file as a song.** ARRANGE > **Song...** > **Open a MIDI file as a song** reads a multi-track MIDI file: the **drums** become patterns in the bank that's playing (bars that repeat share a pattern) and the song's **sections** follow the file from start to end; the **bass** track becomes the bass line and the busiest other track the **synth part**. Drum notes go to the pads that sound like them. It tells you what it made and the file's tempo.

## [1.575.0] — 2026-11-12

### Added

- **Start screen.** When the Standalone opens it asks what you'd like to do: **carry on** where you left off, start a **new song**, open the **demo song** (a beat, a loop and four sections to explore), start from a **song template**, or go back to one of your **recent versions**. Whatever was there is kept as a version first, so nothing is lost. Untick **Show this when the app starts** to skip it.

## [1.574.0] — 2026-11-12

### Added

- **Drag the loop.** On ARRANGE's ruler, drag the shaded loop to move it, drag its start or end to make it longer or shorter, or **Ctrl-drag** to draw a new loop over the sections you want. It snaps to whole sections. A plain click still plays from that bar.

## [1.573.0] — 2026-11-12

### Added

- **Switch inserts on and off from a controller or the song.** Right-click an insert slot and choose **Learn MIDI to switch it on and off**, then press a button on your controller: each press switches that effect on or off. In ARRANGE, an automation lane can now move **Insert on / off** for any pad 1-16, the bass, a bus or the master: draw the lane above the middle for on, below for off, and the effect switches as the song plays.

## [1.572.0] — 2026-11-12

### Added

- **Convolution Reverb.** A new insert: the sound of a real space from an impulse response. **Space** picks Room, Plate, Hall or **Your own** -- right-click the slot and choose **Load your own impulse response...** to use any WAV, AIFF or FLAC impulse (a church, a stairwell, a spring, an amp's cabinet). **Pre-delay** holds the reverb back up to 200 ms; **Mix** blends it in. Your impulse is shared by every Convolution Reverb slot and saved with the project.

## [1.571.0] — 2026-11-12

### Added

- **Headphone cue.** Right-click any mixer strip and choose **Cue in the headphones**: that strip is heard in your headphones before its fader, so you can check a part without changing the mix (several strips can be cued; they show **CUE**). In the Standalone the cue plays on **outputs 3+4** -- turn them on in Options > Audio/MIDI Settings > Active output channels and plug your headphones into those outputs. In a DAW, enable the plugin's **Cue** output. With nothing cued, the headphones get the main mix. **Headphone cue** in the same menu sets its level and uncues everything.

## [1.570.0] — 2026-11-12

### Added

- **A music video from the song.** ARRANGE > **Export...** > **Music video (MP4)**: choose **16:9** (landscape), **9:16** (portrait, for phone video) or **1:1** (square), type a title and the artist, and pick where to save. You get an MP4 of the song with a visualiser -- a ring of spectrum bars that moves with the music, the title and the section playing in the middle, the waveform and a progress line -- ready to post. It's made with Windows' own video encoders, so nothing else needs installing.

## [1.569.0] — 2026-11-12

### Added

- **Bounce to a LOOPS track or a pad.** Right-click a section, a selection of bars or the ruler (the whole song) in ARRANGE and choose **Bounce to a LOOPS track** or **Bounce to a pad**. The bars are rendered as a seamless loop -- reverb and delay tails wrap round to the start -- and loaded there: on a LOOPS track it's synced to the song, ready to play; on a pad of the bank that's playing, ready to chop. The WAV is kept in Music > Boom Bap Recordings > Bounces.

## [1.568.0] — 2026-11-11

### Added

- **Select bars across every lane.** In ARRANGE, **Shift-drag on the ruler** to select some bars -- the sections, automation, markers and audio clips under them. Right-click the selection to **copy**, **cut** or **delete** it (the song closes up), **duplicate** it right after itself, **paste** copied bars at another bar, or **export** just those bars as a WAV. Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D and Delete work on it too; Escape clears it. Sections split where the selection cuts them; an audio clip goes with the bars it starts in.

## [1.567.0] — 2026-11-11

### Added

- **Launch and record a performance.** ARRANGE > **Scenes** now has a **LAUNCH** area: click a **bank**, one of the 16 **pattern slots** or a **Tape Loop** and it comes in at the next bar (it blinks while it waits; click a playing loop to stop it at the bar). Turn on **Record launches**, play the song with Arrangement Mode off, launch things, then stop: what you played becomes sections at the end of the song, each with its bank, pattern and the loops that were playing. Any section can choose its loops too: right-click it > **Tape loops**. Exports follow the loops each section chooses.

## [1.566.0] — 2026-11-11

### Added

- **Record into an audio lane.** Right-click an empty place on an **AUDIO** lane in ARRANGE and choose **Record the input here** (a mic, a guitar, a synth) or **Record the plugin's own output here** (bounce a part to audio), then how long: **until I stop**, or **1, 2, 4 or 8 bars** (it punches out by itself). The song plays from a bar before so you get a run-up; recording starts exactly on the bar. When it ends the take appears as a clip right there, saved in your Music folder under Boom Bap Recordings. Stop the song or choose **Stop recording** to end an open take (up to four minutes).

## [1.565.0] — 2026-11-11

### Added

- **Audio clips.** ARRANGE now has two **AUDIO** lanes under the part lanes. Drop audio files on them -- a vocal, a sample, a whole loop -- and they play at that bar of the song (several files go one after the other). Drag a clip to move it or onto the other lane; right-click it for **louder / quieter**, **fades**, **duplicate**, **delete** and **ripple delete** (closes the gap). **M** mutes a lane; the mixer's **LOOPS** strip mutes and solos all the clips. They're in the song export and saved with the project. Clips play at their recorded speed.

## [1.564.0] — 2026-11-11

### Added

- **Workflow presets.** Right-click any tab to show only the tabs a job needs -- **Beat making**, **Sampling**, **Mixing and arranging**, **Performing and DJing** -- or **Everything**. Nothing is removed; it's remembered for next time.

## [1.563.0] — 2026-11-11

### Added

- **Marker keys.** In ARRANGE, keys **1-9 and 0** jump to your markers in order (1 the first), **Home** to the start of the song, **End** to the last section.

## [1.562.0] — 2026-11-11

### Added

- **Collect samples.** **Backup > Collect this project's samples into a folder...** copies every sample the project uses -- pads, bass, decks, loops -- into one folder and points the project at the copies, so it opens complete on another computer (save the project afterwards).

## [1.561.0] — 2026-11-11

### Added

- **Project history.** Your project is now kept as dated versions by itself -- on every autosave (standalone) and every save in your DAW. Right-click **History** to go back to one; what you have now is kept as a version first, so you can return to it.

## [1.560.0] — 2026-11-11

### Added

- **Chaos modulation.** The pad Mod page's matrix has three new sources -- **Chaos X, Y and Z** -- a movement that never repeats, in time with the song, three linked outputs that swing together. Route them to pitch, filter, volume or pan for drifting, organic motion.

## [1.559.0] — 2026-11-11

### Added

- **Program EQ.** **PROG** beside the strip EQ's IN turns it into a classic passive program EQ: boost the low end and cut just above it for a round, tight bottom; a broad high bell for air; a gentle top roll-off; and a valve stage's warmth.

## [1.558.0] — 2026-11-11

### Added

- **Input stage.** The channel strip (MIXER dock) has an input stage under the high-pass: **Warm** (triode), **Bite** (pentode), **Thick** (transformer), **Push** (class A) or **Tape**, at four drive amounts -- level-matched, so you hear the colour rather than just a louder sound.

## [1.557.0] — 2026-11-11

### Added

- **Compressor characters.** The channel strip's compressor (MIXER dock) now has a character -- **OPTO** (smooth, as before), **FET** (fast, with grit) or **VCA** (glue) -- plus **SC** (the lows don't make it pump) and **AUTO** (make-up gain set for you).

## [1.556.0] — 2026-11-11

### Added

- **Noise Reduction.** A new insert that takes out hiss and room noise: play a quiet bit, turn **Learn** up and back down, and the noise it heard is turned down (**Reduction**). **Hum** removes 50 or 60 Hz mains hum. It delays its strip by about 23 ms.

## [1.555.0] — 2026-11-11

### Added

- **Close the gaps.** Sample editor > **Process... > Close the silent gaps inside the region**: long pauses inside a recorded take are cut down (not only at its ends), judged against the take's own background noise -- a vocal or a played phrase tightened in one go.

## [1.554.0] — 2026-11-11

### Added

- **Hear the side.** **Shift+click Mono** on the master to hear only the side of the mix -- what a mono speaker throws away (plain Mono is the mid). Just for listening: not saved, never in exports.

## [1.553.0] — 2026-11-11

### Added

- **Song tempo from a pad.** Right-click a pad with a loop: **Set the song's tempo to this pad's (92.0 BPM)** -- build the beat around the loop's own tempo (standalone; in a DAW, set the DAW to the BPM shown).

## [1.552.0] — 2026-11-11

### Added

- **Tuner.** Right-click a pad: the menu shows what note its sample is and how many cents off ("Tuner: A2 -12 cents") -- tune it with the pad's Tune knob.

## [1.551.0] — 2026-11-11

### Added

- **Level Rider.** Evens out a vocal or a loop phrase by phrase: set a **Target** level and it turns quiet parts up and loud parts down -- slowly, never more than the **Range**, and never turning up silence.

## [1.550.0] — 2026-11-11

### Added

- **Endless Reverb.** A reverb that can hold its tail forever: turn **Freeze** up while a sound rings and it hangs there as a pad. Its tail drifts slowly, and **Duck** keeps it down while the sound plays so it blooms in the gaps.

## [1.549.0] — 2026-11-11

### Added

- **Vintage Reverb.** A new insert with five programs from the early digital boxes -- **hall**, **plate**, **room**, a **gated** snare reverb (big, then cut off) and a **reverse** reverb (the tail swells in backwards) -- and a **Vintage** knob for their grainy, darker converters.

## [1.548.0] — 2026-11-11

### Added

- **Maximiser.** One knob louder (**Amount**), never past the **Ceiling**, with a **Character**: punchy, warm, bright or loud. Put it on the master rack for a finished-sounding beat, or on a bus.

## [1.547.0] — 2026-11-11

### Added

- **Bucket-Brigade Delay.** An old analogue-style delay in time with the song: the longer the time and the higher the **Age**, the darker, grainier and more wobbly each echo -- they melt away instead of repeating clean.

## [1.546.0] — 2026-11-11

### Added

- **De-esser.** A new insert that tames harsh "s" and "t" sounds in vocal chops and samples: set the **Freq** of the hiss, the **Threshold**, and how far it may turn down (**Range**).

## [1.545.0] — 2026-11-11

### Added

- **Three more inserts.** **Frequency Shifter** (every frequency moved by the same amount: metallic and bell-like, or a slow swirl at small shifts), **Multi-Tap Delay** (four echoes in time with the song, spread left and right) and **Auto-Pan** (the sound moving side to side in time with the song).

## [1.544.0] — 2026-11-11

### Added

- **Save a groove as MIDI.** **Groove... > Save it as a MIDI file** -- take the feel of a loop here and use it in your DAW's groove tools (or bring it back in later).

## [1.543.0] — 2026-11-11

### Added

- **Themes.** The **Theme** button now offers Dark, Light, **Midnight** (cool blue-grey), **Vinyl** (warm brown) and **High Contrast** (black and bright, easiest to read).

## [1.542.0] — 2026-11-11

### Added

- **Command palette.** Press **Ctrl+K**, type a few letters of what you want ("export", "clear", "mixer"...) and press Enter -- any button on screen, without hunting for it.

## [1.541.0] — 2026-11-11

### Added

- **MIDI monitor.** Right-click **MIDI Map** to see every MIDI message coming in and where it went -- pads, synth, bass, decks, tap tempo.

## [1.540.0] — 2026-11-11

### Added

- **Back up your setup.** A new **Backup** button (top right) saves your preferences, presets, patterns, controller maps, mixer templates and insert chains in one zip -- and restores one on a new computer.

## [1.539.0] — 2026-11-11

### Added

- **Normalise to a loudness.** **Normalize** now offers full peak (as before) or a loudness -- -14, -18 or -23 LUFS -- so pads sit at the same perceived level, never clipping.

## [1.538.0] — 2026-11-11

### Added

- **VU calibration.** Right-click any strip > **VU meters** to set where 0 VU sits: -18 dBFS for analogue-style gain staging, or -12 (as before), -14, -20.

## [1.537.0] — 2026-11-11

### Added

- **Tap from a MIDI key or pedal.** Right-click **Tap** to tap the tempo from a key on your MIDI keyboard (press it next) or the sustain pedal -- hands stay on the keys.

## [1.536.0] — 2026-11-11

### Added

- **Window size in steps.** **Ctrl +** and **Ctrl -** make the window 5% bigger or smaller; **Ctrl+0** goes back to Mid.

## [1.535.0] — 2026-11-11

### Added

- **Stop and the playhead.** Right-click **Play** (standalone): Stop can go back to the start (as before) or stay where it stopped. **Ctrl+Left / Right** move the playhead a beat, with **Shift** a bar.

## [1.534.0] — 2026-11-11

### Added

- **Type an exact value.** **Ctrl+click** any knob or slider in the main window and type the value you want (Enter to set it, Escape to cancel).

## [1.533.0] — 2026-11-11

### Added

- **Click options.** Right-click **Click** (standalone): click on half notes, every beat, 8ths or 16ths, and choose how strong the accent on beat one is.

## [1.532.0] — 2026-11-11

### Added

- **Dry solo.** A soloed strip already keeps its reverb and delay. **Ctrl+click S** to solo it dry instead -- without the reverb and delay -- to hear the sound itself.

## [1.531.0] — 2026-11-11

### Added

- **Dim solo.** Right-click a strip > **Dim solo**: while something is soloed, the rest of the mix keeps playing quietly instead of going silent -- hear a part on its own and still in context.

## [1.530.0] — 2026-11-11

### Added

- **Unsolo all / Unmute all.** Click the gold "soloed" banner in MIXER to unsolo everything, or right-click any strip for **Unsolo all** and **Unmute all**.

## [1.529.0] — 2026-11-10
### Added

- **Four more built-in instruments:** FM Keys, Plucked Strings, Electric Bass, and Bell and Mallet. Each has three starting sounds and four controls. Source choices and edits save with your project; the SYNTH mixer and part WAV export use the selected voice in plugin and Standalone. No sample downloads are needed. See the [four-voice guide](usage/modules/synth/fm-pluck-bass-mallet.md).

## [1.528.0] — 2026-11-09
### Added

- **Organ** and **String Machine** join SYNTH > Instrument. Shape the organ with nine drawbars and rotary controls, or use the string machine's envelope, tone and stereo ensemble. Settings save with your project; SYNTH-part WAV export uses the selected source. See the [keyboard-model guide](usage/modules/synth/organ-and-strings.md).

## [1.527.0] — 2026-11-09
### Added

- **Electric Piano** in SYNTH > Instrument: play the accepted modelled voice with Tone, Decay, Tremolo and Rate controls. Selection/settings save with your project, and the SYNTH part's WAV export uses it. No sample files are required. See the [electric-piano guide](usage/modules/synth/electric-piano.md).

## [1.526.0] — 2026-11-09
### Added

- **Porch Bass**, the accepted pizzicato upright-bass voice, is available in the local instrument library alongside Room Upright. Choose SYNTH > Instrument > Samples > Library... > Porch Bass, then play C1-A3 (MIDI 24-57). Two velocity layers and alternating takes add variation. See the [bass guide](usage/modules/synth/upright-bass.md). Optional content is installed separately from the current release installer.

## [1.525.0] — 2026-11-09
### Added

- **Library...** in SYNTH > Instrument > Samples opens installed instruments. The optional local **Room Upright** package contains the approved acoustic piano with its licence and credits. Loading stays in the background. See the [piano guide](usage/modules/synth/acoustic-piano-pilot.md). Content is installed separately from the current plugin installer.

## [1.524.0] — 2026-11-08
### Added

- **More SFZ piano presets work:** sharp-note filenames, native stereo width and static non-resonant low-pass filtering are supported. Unsupported filter modes still report an error.
- The first local CC0 acoustic-piano pilot has been checked across the keyboard and its audition accepted. It stays outside the installer; no piano audio is bundled yet. Setup and source credits are in the [piano-pilot guide](usage/modules/synth/acoustic-piano-pilot.md).

## [1.523.0] — 2026-11-08
### Added

- **Play sampled instruments:** choose SYNTH > Instrument > Samples, then Load instrument..., or drop a supported .sfz/.dspreset on the tab. Play it from the keyboard, MIDI channel 5 or the SYNTH part. The SYNTH mixer strip and part WAV export use the selected source. Switch back to Synth for its editing and sound-export tools.
- Projects remember the selected source and preset path. Keep presets and samples in place; missing project files report an error and stay silent. A failed replacement keeps your loaded instrument. Some library features are not supported and are reported when loading. No acoustic sound library is bundled yet.

## [1.522.0] — 2026-11-07

### Added

- Oversized or invalid REX data now reports a load error instead of trusting declared buffer sizes. REX input is limited to 64 MiB, with bounded decoded audio. The remaining external file and listening checks are still pending.

## [1.521.0] — 2026-11-07

### Added

- Right-click any pad and enable Keep REX loops whole on one pad before loading a REX file. It plays as one complete loop; other pads and the pattern stay as they are. The file's BPM and slice points are retained. The choice is saved with the project; turn it off to spread future REX loads across pads again.

## [1.520.0] — 2026-11-07

### Added

- Right-click a pad and choose Export loop WAV, slices and MIDI, or choose Loop WAV, slices and MIDI in either deck's Export menu. A new folder holds the whole loop, each slice, the groove MIDI, a note map and a REX copy.

## [1.519.0] — 2026-11-07

### Added

- Load a REX loop on either turntable deck and its slices appear as chops on empty pads. The deck uses the loop's own BPM. Existing samples stay in place; the status shows how many slices fitted.

## [1.518.0] — 2026-11-07

### Added

- **Deck chops as a REX loop.** TURNTABLE > chop lane > **Export... > As a REX loop (.rx2)**: your chops become one .rx2, a slice per chop, at the record's tempo. REX loops also load on the decks like any record.

## [1.517.0] — 2026-11-07

### Added

- **Save chops as a REX loop.** Right-click a chopped pad > **Save as a REX loop (.rx2)...**: the pads cut from that sample become one .rx2 file, a slice per pad, at the song's tempo -- ready for Reason, ReCycle and any sampler or DAW that reads REX. An unchopped pad is cut at its hits.

## [1.516.0] — 2026-11-07

### Added

- **REX loops.** Drop a REX loop (.rx2, or the older .rex / .rcy) on a pad: its slices go onto that pad and the empty ones after it, and the pattern plays the loop back -- a step for each slice, ready to rearrange. REX loops also load on the decks, LOOPS tracks and the bass like any audio file, and show in the browser.

## [1.515.0] — 2026-11-06

### Added

- **Patterns fit the kit.** Patterns you save now remember which sound each row played (kick, snare, hats...) and the key. Load one on a different kit and each row goes to the pad with the same sound -- the kick row to your kick -- and melodic rows move into the song's key.

## [1.514.0] — 2026-11-06

### Added

- **Pitch lines.** KEYS > **Notes... > Pitch line** gives the selected notes a **fall** at the end (two semitones or an octave), a **scoop** up into them, a **rise** at the end, or a **vibrato** (light or wide). Only those notes bend -- the rest of a chord stays put -- and a line shows the shape on each note.

## [1.513.0] — 2026-11-06

### Added

- **Articulations by rule.** Right-click the first pad > **Layers > Articulations**: besides the C1-D#1 keys, let the playing choose -- **Legato** (a note played while another is held uses C#1's articulation, for slurred lines) or **Velocity** (hard notes C#1's, soft ones D1's).

## [1.512.0] — 2026-11-06

### Added

- **Bass follows the synth.** BASS > **Note FX... > Follow the synth part**: the synth bass plays the KEYS synth part's notes too -- only the lowest of each chord (a bass line from your chords) or every note -- one to three octaves down. With the synth part's echo or repeater on, the bass follows those as well.

## [1.511.0] — 2026-11-06

### Added

- **Quantize, with feel.** KEYS' **Quantize** now asks how far (**Strength**) and which notes (**Window**: only those close to the grid, so notes played off it on purpose stay put). Gold outlines show where they'll land before you press **Apply**.

## [1.510.0] — 2026-11-06

### Added

- **Note chase.** Start the song in the middle of a long synth note and it now sounds straight away, instead of waiting for the next one (KEYS > **Notes... > Chase notes** turns it off).

## [1.509.0] — 2026-11-06

### Added

- **Capture.** Played something good on the synth without recording? KEYS > **Notes... > Capture what I just played** puts your last phrase into the synth part -- where it fell in the loop if the song was playing, or from bar 1.

## [1.508.0] — 2026-11-06

### Added

- **Repeater.** In **Note FX...**: hold a note and it plays again at the rate you pick until you let go -- louder or softer each time (**Ramp**), climbing a **Pitch step** ladder, with **Swing** and a **Chance**. Rolls and stutters from one held key.

## [1.507.0] — 2026-11-06

### Added

- **Note echo.** In **Note FX...**: each note repeats in time with the song, softer each time -- and with **Pitch step** each repeat climbs (or falls), an arpeggio from one note.

## [1.506.0] — 2026-11-06

### Added

- **Velocity shaping.** In **Note FX...**: every note at one velocity, a **Curve** that brings soft notes up (or down), **Compress** to even them out, an **Accent** every Nth note, and a little **Random**.

## [1.505.0] — 2026-11-06

### Added

- **Note filter.** In **Note FX...**: play only notes between two keys or two velocities, only every 2nd (3rd...) note, each note by a chance, or one note at a time (**Mono**).

## [1.504.0] — 2026-11-06

### Added

- **Note effects.** A new **Note FX...** button in KEYS (the synth part) and BASS (the synth bass) changes the notes on their way to the synth, live and in exports: **Transpose**, move by **Key steps**, **Fit to key** (stray notes go to the nearest note of the key), and a **Harmony** note above (a 3rd, a 5th, an octave...). The notes you wrote stay as they are.

## [1.503.0] — 2026-11-06

### Added

- **Spray.** A new **Spray** tool in KEYS: hold and drag over the synth part to scatter notes of your key around the mouse -- for hats, sparkles and happy accidents.

## [1.502.0] — 2026-11-06

### Added

- **Velocities together.** In the synth part's velocity lane, drag one of several selected notes and the rest follow by the same amount, so their differences stay (hold Alt to scale them instead).

## [1.501.0] — 2026-11-06

### Added

- **Type chords.** **Notes... > Type chords...**: type a progression -- "C Am F G", or numerals like "I V vi IV" -- and it's written into the synth part, a chord a bar (put "|" between bars to fit more in one).

## [1.500.0] — 2026-11-06

### Added

- **Stretch.** **Notes... > Stretch** makes the selected notes twice as long, twice as fast, half as long again, or into triplets -- a fill at double speed, a phrase in triplets.

## [1.499.0] — 2026-11-06

### Added

- **Knife.** KEYS > **Notes... > Knife**: cut the selected notes in two, or chop them into 4 or 8 even pieces. Also fixed: chord stabs from the synth landed on the wrong chords in keys other than C.

## [1.498.0] — 2026-11-06

### Fixed

- **The preset Browse... button works again.** Opening the sound browser froze the plugin and closed it.

## [1.497.0] — 2026-11-06

### Added

- **Scratch combos.** Ten combo buttons on each deck (under the hot cues): right-click one to set it -- this record, a hot cue and a performance like Flare or Transform -- then click it to fire the whole thing at once, even from another record.

## [1.496.0] — 2026-11-06

### Added

- **Auto-sample an outside synth.** Right-click **Rec** > **Auto-sample an outside synth**: the plugin plays notes out of its MIDI out and records what comes back into its input -- one note, one per octave or every 4 semitones -- and puts them on empty pads as key zones, ready to play from the keys.

## [1.495.0] — 2026-11-06

### Added

- **Articulations.** A key-zone instrument can switch between up to four sets of samples -- sustain, staccato, pizzicato... Load each as its own key zones, then on the first one: right-click > **Layers > Articulations** and pick which plays on keys C#1, D1 and D#1 (C1 is itself). Press those keys to switch while you play.

## [1.494.0] — 2026-11-06

### Added

- **Layer the synth under a pad.** Right-click a pad > **Layer the synth under it**: the SYNTH's sound goes on an empty pad and is stacked with this one, so every hit plays your sample and the synth together.

## [1.493.0] — 2026-11-06

### Added

- **Scratch.** A new insert effect: the sound winds back and forth like a record under a hand, in time with the song. On a pad it follows the pad's drawn **Shape** (Mod page), so you can draw your own scratch.

## [1.492.0] — 2026-11-06

### Added

- **Chord stabs.** SYNTH > **To Pads...** > **A chord stab of the key**: pick a chord (I to vii, a triad or a seventh) and the synth plays it onto an empty pad -- a stab to sequence and chop.

## [1.491.0] — 2026-11-06

### Added

- **Parallel inserts.** Right-click a pad > **Inserts in parallel**: every insert effect works on the pad's own dry sound and they're mixed together, instead of one feeding the next.

## [1.490.0] — 2026-11-06

### Added

- **Four XY pads.** PERFORM's XY pad is now four: Macros 1 / 2, Macros 3 / 4, a **Filter** (left darker, right thinner, up for resonance) and a **Repeat** (across picks how long a piece of the song loops, up how much you hear) -- the last two only while you touch them.

## [1.489.0] — 2026-11-06

### Added

- **Glitch.** A fifth hold-to-apply effect on PERFORM: hold it and the next 1/16 of the song is chopped into pieces played back at random pitches, pans and directions.

## [1.488.0] — 2026-11-06

### Added

- **Kit shuffle.** **Kit... > Shuffle the unlocked pads** gives every pad a new sound like its own from your library. Lock the ones you like first (right-click a pad > **Locked**; a padlock shows on it).

## [1.487.0] — 2026-11-06

### Added

- **Recording grades.** Right-click **Rec** > **Grade**: Rec and Grab can print what they record through one of the vintage converters (12-bit, 8-bit...) as they save it, or keep it clean.

## [1.486.0] — 2026-11-06

### Added

- **Sample FM.** Right-click a pad > **Sample FM**: a sine wobbles the sample's speed at audio rate for metallic, bell-like and growling tones -- pick how much and the sine's ratio to the note.

## [1.485.0] — 2026-11-06

### Added

- **Draw a waveform.** Right-click a pad > **Draw a waveform...**: draw one cycle with the mouse (or start from a sine, saw, square...), then **Put on pad** -- a looping sound in tune at C4, to play from the keys.

## [1.484.0] — 2026-11-06

### Added

- **Fit loops as they load.** Tick **Fit** in the PADS browser and a loop you put on a pad plays at your song's tempo and in its key straight away. One-shots stay as they are.

## [1.483.0] — 2026-11-06

### Added

- **Shape, Comp and Tone.** Three quick knobs on every pad (on the Sound page, next to Pitch): **Shape** makes hits snappier or softer, **Comp** squeezes the sound together, **Tone** makes it darker or brighter.

## [1.482.0] — 2026-11-06

### Added

- **Era.** A new insert effect: one knob from newer to older -- fewer bits, a lower rate, the top and bottom rolled off, wow, hiss and crackle, all at once.

## [1.481.0] — 2026-11-06

### Added

- **Varispeed.** **Speed** in the Master FX window runs everything faster and higher, or slower and lower, together -- like a tape machine. In the Standalone the tempo follows; in a DAW it pitches the plugin's sounds.

## [1.480.0] — 2026-11-06

### Added

- **Randomise and Init.** The pad's **Snaps** menu can shake its sound up -- **a nudge** or **a lot** -- or put it back to how a new pad starts (**Init**). Undo brings it back.

## [1.479.0] — 2026-11-06

### Added

- **Region select.** Mark In and Out on a local audio clip in DISCOVER (as for videos): previews play the region (Loop repeats it), and Load to Pad loads just that part.

## [1.478.0] — 2026-11-06

### Added

- **Snapshots keep fader boost.** A mixer snapshot now remembers faders pushed above 0 dB. The user guide has a Note Map section.

## [1.477.0] — 2026-11-06

### Added

- **Bass ghosts.** With Ghosts on, both KEYS rolls show the bass line faintly in gold, so melodies can be written against it.

## [1.476.0] — 2026-11-06

### Added

- **Free voicings.** In the pad melody, Alt+click above or below a note to add any note of your own to that step -- a chord exactly as you want it.

## [1.475.0] — 2026-11-06

### Added

- **PADS browser columns.** Files DISCOVER has analysed show their BPM, key and length in the PADS sample browser.

## [1.474.0] — 2026-11-06

### Added

- **Type to jump.** With the list focused, type the start of a name to jump to it.

## [1.473.0] — 2026-11-06

### Added

- **Statistics.** Library... > Statistics: what the current list holds -- counts, length, tempos, keys, sounds and tags.

## [1.472.0] — 2026-11-06

### Added

- **Relink.** Moved your samples? Library... > Relink missing files... finds them again by name in the folder you pick.

## [1.471.0] — 2026-11-06

### Added

- **Send several to pads.** Select several clips (Ctrl/Shift-click) and Send to empty pad loads each onto the next empty pad.

## [1.470.0] — 2026-11-06

### Added

- **Duplicates.** The view menu's Duplicates lists clips that are the same file in more than one place, grouped together.

## [1.469.0] — 2026-11-06

### Added

- **Used.** Clips you have loaded onto pads show how often (x3); sort by Most used; hover to see which pads use it in this project.

## [1.468.0] — 2026-11-06

### Added

- **Move, copy, new folders.** Right-click > Move to... or Copy to...; right-click a folder for New folder inside... or to move the selected clips there. Pads using a moved file keep finding it.

## [1.467.0] — 2026-11-06

### Added

- **Drag and drop.** Drag clips out of DISCOVER into your DAW, onto a pad, or onto a folder in the list -- dropping on a folder moves them in (hold Ctrl to copy). Drop files from Explorer onto a folder to copy them there.

## [1.466.0] — 2026-11-06

### Added

- **Heard, and notes.** A dot marks clips you haven't played yet (filter to them with Unheard). Add a note to any clip; it shows when you hover.

## [1.465.0] — 2026-11-06

### Added

- **Several library folders.** Every watch folder you choose is remembered; switch between them under Library... > Library folders. Smart crates, similar and duplicates look in all of them.

## [1.464.0] — 2026-11-06

### Added

- **Ratings, tags and colours.** Rate clips 1-5 stars, give them a colour, add your own tags -- on several at once. Filter by rating.

## [1.463.0] — 2026-11-06

### Added

- **Up Next.** When a preview ends, play the next clip, or the most similar one you haven't heard yet -- or stop.

## [1.462.0] — 2026-11-06

### Added

- **Collections.** Hand-picked lists of clips from anywhere in the library: right-click > Add to collection; pick one in the view menu.

## [1.461.0] — 2026-11-06

### Added

- **Smart crates.** Save the current filters as a crate that keeps filling itself (Library... > Save the filters as a smart crate).

## [1.460.0] — 2026-11-06

### Added

- **On the bar.** While your song plays, previews start on the next bar so you hear them in time with the beat.

## [1.459.0] — 2026-11-06

### Added

- **Find similar.** Right-click a clip > Find similar clips: the library's clips most like it, best first.

## [1.458.0] — 2026-11-06

### Added

- **Waveforms in the list.** Each clip shows its waveform; click it to play from there, drag along it to scrub. A preview volume slider sits with the preview options.

## [1.457.0] — 2026-11-06

### Added

- **Previews in time and in key.** Sync tempo plays loops at your project's tempo; Match key plays clips in your key (set on the KEYS tab).

## [1.456.0] — 2026-11-06

### Added

- **Filters and sorting.** A filter row over Local Files -- loops or one-shots, a BPM range, key and mode, sound, rating, unheard -- and new sorts by BPM, key, length, rating, recently added, sound and most used.

## [1.455.0] — 2026-11-06

### Added

- **Sound types.** Each clip is tagged by what it sounds like -- kick, snare, hat, perc, bass, vocal, keys, fx or loop -- shown in the list and filterable.

## [1.454.0] — 2026-11-06

### Added

- **The library.** DISCOVER now analyses your local files in the background -- tempo, key, length, loop or one-shot -- and remembers it.

## [1.453.0] — 2026-11-06

### Added

- **Phrase pads.** A keyboard mode, **Phrase**: hold a key and the synth part plays from that key -- a riff on every key.

## [1.452.0] — 2026-11-06

### Added

- **Pad melody: chords.** A step can play a triad, a seventh or a power chord, in the key.

## [1.451.0] — 2026-11-06

### Added

- **Chords from a sample.** Note Map's **Chords** reads the sample's chords into the synth part. See [the KEYS tab](usage/modules/keys/keys-tab.md).

## [1.450.0] — 2026-11-06

### Added

- **Keyboard: split.** Bass on the low keys, the synth (or the selected pad) on the high ones.

## [1.449.0] — 2026-11-06

### Added

- **Pad melody: Arp...** -- the synth part's chords as an arpeggio on the pad.

## [1.448.0] — 2026-11-06

### Added

- **Note Map: To synth part.** A sample's melody, grabbed, played by the synth.

## [1.447.0] — 2026-11-06

### Added

- **KEYS: glide notes.** Select notes and press Glide: they slide into their pitch.

## [1.446.0] — 2026-11-06

### Added

- **KEYS: a CC lane.** Draw the mod wheel or slide under the synth part's notes -- route it in SYNTH's mod matrix. See [the KEYS tab](usage/modules/keys/keys-tab.md).

## [1.445.0] — 2026-11-06

### Added

- **KEYS: copy between the editors.** Put a pad melody into the synth part, or the synth part onto a pad.

## [1.444.0] — 2026-11-06

### Added

- **KEYS: play from the computer keyboard.** A W S E D F T G Y H U J K O L play the synth; Z and X change octave.

## [1.443.0] — 2026-11-06

### Added

- **KEYS: colour by pitch.** Every C one colour, every D another -- or by loudness, as before.

## [1.442.0] — 2026-11-06

### Added

- **KEYS: ghost notes.** The other part shows faintly behind the notes, to line things up.

## [1.441.0] — 2026-11-06

### Added

- **KEYS: arpeggiate.** Notes... turns chords into arpeggios -- up, down, or up and down. See [the KEYS tab](usage/modules/keys/keys-tab.md).

## [1.440.0] — 2026-11-06

### Changed

- **Pad melodies: 3 octaves each way** (was 2).

## [1.439.0] — 2026-11-06

### Added

- **KEYS: Follow and zoom.** The synth part's roll follows the playhead; Ctrl + the mouse wheel zooms in and out.

## [1.438.0] — 2026-11-06

### Added

- **KEYS: velocity tools** -- rise, fall, even out, vary, all 100 (Notes...).

## [1.437.0] — 2026-11-06

### Added

- **KEYS: length tools** -- one grid step, double, halve (Notes...).

## [1.436.0] — 2026-11-06

### Added

- **KEYS: legato and overlaps.** The synth part's **Notes...** menu: hold each note to the next, or fix notes that run into each other. See [the KEYS synth part](usage/modules/keys/keys-tab.md).

## [1.435.0] — 2026-11-06

### Added

- **Mixer: the channel card.** Select a strip: its high-pass, EQ and compressor are first in the dock.

## [1.434.0] — 2026-11-06

### Added

- **Mixer: HPF, EQ and COMP on every strip**, with a red gain-reduction bar.

### Fixed

- The Bass strip's meter didn't move when the bass had no effects.

## [1.433.0] — 2026-11-06

### Added

- **Mixer: a compressor on every strip** -- Peak Reduction, Gain and Fast.

## [1.432.0] — 2026-11-06

### Added

- **Mixer: an EQ on every strip** -- low, a swept mid, high.

## [1.431.0] — 2026-11-06

### Added

- **Mixer: a high-pass filter on every strip.** See [the MIXER tab](usage/modules/mixer/mixer-tab.md).

## [1.430.0] — 2026-11-06

### Added

- **Mixer: faders to +6 dB.** Every fader (and the master's) goes 6 dB past 0, with 0 dB three quarters of the way up, as on a console. See [the MIXER tab](usage/modules/mixer/mixer-tab.md).

## [1.429.0] — 2026-11-06

### Changed

- **Mixer: zoom.** A slider sets the strips' width, in place of Narrow.

## [1.428.0] — 2026-11-06

### Added

- **Mixer: loudness in the dock.** Select the master to see its loudness under the strips.

## [1.427.0] — 2026-11-06

### Added

- **Mixer: effects browser.** Every effect listed on the right with what it does -- drag one onto a strip, or double-click it.

## [1.426.0] — 2026-11-06

### Added

- **Mixer: the dock.** The selected strip's effects open under the strips, with their knobs, on / off, order and Mix.

## [1.425.0] — 2026-11-06

### Added

- **Mixer: select a strip.** Click a strip to select it. See [the MIXER tab](usage/modules/mixer/mixer-tab.md).

## [1.424.0] — 2026-11-06

### Changed

- **Mixer: a console.** The MIXER tab looks like a hardware console now: VU meters, real knobs and fader caps, LED meters, round Mute and Solo buttons, each strip a module, wood at the ends. See [the MIXER tab](usage/modules/mixer/mixer-tab.md).

## [1.423.0] — 2026-11-06

### Changed

- **Mixer: modules and labels.** Each strip is its own module, its sections labelled.

## [1.422.0] — 2026-11-06

### Added

- **Mixer: VU meters.** A VU meter at the top of every strip and the master.

## [1.421.0] — 2026-11-06

### Changed

- **Mixer: faders and LED meters.** Fader caps you can see, and LED meters.

## [1.420.0] — 2026-11-06

### Changed

- **Mixer: knobs.** Console-style knobs (pan is a knob again) and round, lit buttons.

## [1.419.0] — 2026-11-06

### Changed

- **Mixer: pan and readouts.** Pan is a short slider across each strip; under it, the fader's level and the peak in dB (double-click the level to type one; click the peak to reset it). The master strip is outlined.

## [1.418.0] — 2026-11-06

### Added

- **Mixer: stereo meters.** Every strip's meter shows left and right, with a dB scale beside it.

## [1.417.0] — 2026-11-06

### Changed

- **Mixer: effects by name.** A strip lists its effects by their whole name with an on / off dot (click it to bypass); **+ FX** adds the next one.

## [1.416.0] — 2026-11-06

### Added

- **Mixer: output on each strip.** Pick Master or a bus right on the strip.

## [1.415.0] — 2026-11-06

### Changed

- **Mixer: strip headers.** Each strip shows what it is under its name -- the pad's sample, the synth's sound, the deck's record. See [the MIXER tab](usage/modules/mixer/mixer-tab.md).

## [1.414.0] — 2026-11-06

### Added

- **Drag to modulate:** drag an LFO's or envelope's title, or a macro's name, onto a knob -- it's routed in the mod matrix, and a ring on the knob shows how far it moves.

## [1.413.0] — 2026-11-06

### Added

- **Draw your own wavetables:** an oscillator's **Table...** > **Draw a wavetable...** -- draw two waves and morph between them.

## [1.412.0] — 2026-11-06

### Added

- **Additive:** in the wavetable editor, **Harmonics** builds a wave from 32 harmonics.

## [1.411.0] — 2026-11-06

### Added

- **Standard wavetables:** wavetable WAVs from other synths load with their own frame size, up to 256 frames.

## [1.410.0] — 2026-11-06

### Added

- **Wavetable warp:** SYNTH > **WARP** bends, syncs, mirrors, squeezes or steps each oscillator's wavetable.

## [1.409.0] — 2026-11-06

### Added

- **Microtuning:** SYNTH > ENGINE > **Scale** loads a Scala (.scl) tuning -- just intonation, maqam, gamelan and thousands more. See [the SYNTH tab](usage/modules/synth/synth-tab.md).

## [1.408.0] — 2026-11-06

### Added

- **Eight macros:** SYNTH > **MACROS** -- route Macro 1-8 in the mod matrix, then one knob moves everything you sent it to.

## [1.407.0] — 2026-11-06

### Added

- **More places to modulate:** Drive, Cutoff 2, Detune, Sub, Ring, each LFO's Rate and Filter FM.

## [1.406.0] — 2026-11-06

### Added

- **More modulation sources:** LFO 3, the amp and filter envelopes, the pitch bend wheel and the eight macros.

## [1.405.0] — 2026-11-06

### Added

- **Eight mod matrix rows:** **MOD MATRIX 5-8** in SYNTH's new bottom row.

## [1.404.0] — 2026-11-06

### Added

- **LFO 3, and delayed LFOs:** a third LFO, and every LFO has a **Delay** and **Fade** -- vibrato that comes in on a held note. The LFOs are in SYNTH's new bottom row. See [the SYNTH tab](usage/modules/synth/synth-tab.md).

## [1.403.0] — 2026-11-05

### Added

- **FM between any oscillators:** a new **FM** section (fifth row) has **FM 1>2**, **1>3**, **2>3**, **3>1** and **3>2**, beside STACK's **FM 2>1**.

## [1.402.0] — 2026-11-05

### Added

- **Supersaw:** SYNTH > STACK > **Spread** > **Supersaw** spaces the unison voices like the classic big saw.

## [1.401.0] — 2026-11-05

### Added

- **Pink and brown noise:** SYNTH > STACK > **Noise** picks the Noise wave's colour.

## [1.400.0] — 2026-11-05

### Added

- **Filter FM:** SYNTH > FILTER > **FM** lets OSC 1 sweep the cutoff at audio rate, for growls and metallic edges.

## [1.399.0] — 2026-11-05

### Added

- **Glide modes:** SYNTH > GLIDE > **Mode** -- Smooth, Time (arrive in exactly the Glide time) or Rate (an octave per Glide time) -- and **Always** (glide on every note in Mono and Legato). See [the SYNTH tab](usage/modules/synth/synth-tab.md).

## [1.398.0] — 2026-11-05

### Added

- **Envelope curves:** each SYNTH envelope has a **Curve** knob -- a punchy attack and snappy fall, or a slow swell and long tails.

## [1.397.0] — 2026-11-05

### Added

- **Sync and ring mod:** SYNTH > STACK has **Sync** (osc 2 restarts with osc 1, for tearing leads) and **Ring** (metallic, bell-like tones).

## [1.396.0] — 2026-11-05

### Added

- **16 unison voices:** SYNTH > STACK > **Voices** goes up to 16.

## [1.395.0] — 2026-11-05

### Added

- **A4 tuning:** SYNTH > ENGINE > **A4** tunes the synth to 432 Hz, 415 Hz or anything from 415 to 466.

## [1.394.0] — 2026-11-05

### Added

- **Note priority:** in Mono and Legato, SYNTH > PLAY > **Priority** picks which held key sounds -- the last, the lowest or the highest. See [the SYNTH tab](usage/modules/synth/synth-tab.md).

## [1.393.0] — 2026-11-05

### Added

- **Bass to the key:** STEMS > **Fit...** can tune the bass stem to the sample's key on its own.

### Fixed

- **Clean time-stretch level:** stretching a pad (or a chop) in Clean made it about 2.5 dB louder; it now keeps its level.

## [1.392.0] — 2026-11-05

### Added

- **Fit:** STEMS > **Fit...** re-times and key-shifts every stem together -- to your tempo and key -- and puts them on pads.

## [1.391.0] — 2026-11-05

### Added

- **Stem low and high cut:** right-click a STEMS card for a low cut and a high cut on that stem.

## [1.390.0] — 2026-11-05

### Added

- **2, 4 and 5 bands:** STEMS > **More splits...** splits a pad into 2, 4 or 5 frequency bands. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.389.0] — 2026-11-05

### Added

- **Drag the crossovers on the spectrum:** in the Spectrum view, the band split's two points are lines on the pad's picture -- drag them up or down.

## [1.388.0] — 2026-11-05

### Added

- **Split history:** STEMS > **Presets...** lists this pad's splits with their settings -- pick one to get those settings back.

## [1.387.0] — 2026-11-05

### Added

- **A / B:** two sets of split settings to flip between and compare.

## [1.386.0] — 2026-11-05

### Added

- **Split a folder:** STEMS > **More splits...** > **Split a folder** splits every file in a folder into bands and H/P, in the background.

## [1.385.0] — 2026-11-05

### Added

- **Stop splitting:** while splits run, **More splits...** turns into **Stop splitting**. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.384.0] — 2026-11-05

### Added

- **Stem icons from the keyboard:** Tab to a STEMS card's icon and press Enter to send that stem to the next empty pad.

## [1.383.0] — 2026-11-05

### Added

- **Sample cleaner:** STEMS > **More splits...** > **Cleaned + removed** takes rumble, mains hum and steady hiss out of a sample.

## [1.382.0] — 2026-11-05

### Added

- **Split presets:** STEMS > **Presets...** saves and recalls the crossovers, slopes and H/P strength by name, with a few built in.

## [1.381.0] — 2026-11-05

### Added

- **Export names:** STEMS > **Names** sets how exported stems are named -- {sample} {stem} {pad} {bpm} {key} -- and Export opens where you last exported to.

## [1.380.0] — 2026-11-05

### Added

- **Stem width:** each STEMS card has a width knob beside pan -- mono to twice as wide. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.379.0] — 2026-11-05

### Added

- **Each pad keeps its own stem mix:** the STEMS levels and pans now belong to the pad -- pick another pad and its own mix comes back.

## [1.378.0] — 2026-11-05

### Added

- **Export as:** STEMS > **Export as** writes stems as 24-bit WAV, 32-bit float WAV, 24-bit FLAC or 24-bit AIFF.

## [1.377.0] — 2026-11-05

### Added

- **Match loudness:** STEMS > **Match** plays every stem at the same loudness, so you can judge a quiet stem fairly.

## [1.376.0] — 2026-11-05

### Added

- **Stem pan:** each STEMS card has a pan knob, heard in the preview and written into Export.

## [1.375.0] — 2026-11-05

### Added

- **Band slopes:** STEMS > **Slopes** picks how the bands meet -- as before, or linear phase (no phase shift), gentle or steep. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.374.0] — 2026-11-05

### Added

- **Drag all stems:** STEMS > **Drag all** (beside Export) drags every stem shown into your DAW or a folder at once.

## [1.373.0] — 2026-11-05

### Added

- **All stems to pads:** STEMS > **To pads...** puts the stems on empty pads as one stack, or each on its own pad.

## [1.372.0] — 2026-11-05

### Added

- **Residual and null check:** the AI split now also writes a **Residual** -- what its four stems miss -- and STEMS > **Quality** in the other views checks the parts add back up to the original.

## [1.371.0] — 2026-11-05

### Added

- **Crackle split:** STEMS > **More splits...** > **Clean + crackle** lifts the clicks and pops off a vinyl sample.

## [1.370.0] — 2026-11-05

### Added

- **Tonal / noise split:** STEMS > **More splits...** > **Tonal + noise** splits a pad into its notes and its breath, hiss and wash. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.369.0] — 2026-11-05

### Added

- **Mid / side split:** STEMS > **More splits...** > **Mid + side** splits a pad into what both speakers share (centre vocals, kick, bass) and what differs between them (width, room, wide pads). See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.368.0] — 2026-11-05

### Added

- **Transient / sustain split:** STEMS > **More splits...** > **Transient + sustain** splits a pad into its attacks and what rings on after them. The STEMS tab's view buttons are now a list, so each kind of split has its own cards. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.367.0] — 2026-11-05

### Added

- **H/P strength:** STEMS > **H/P strength** sets how hard the harmonic / percussive split pulls the two apart -- softer and smoother, or harder and cleaner. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.366.0] — 2026-11-05

### Added

- **Adjustable crossovers:** STEMS > **Crossovers** sets where **Split into bands** cuts Low / Mid and Mid / High, instead of always 250 Hz and 4 kHz. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.365.0] — 2026-11-05

### Added

- **Per-stem FX sends on the decks:** each of a record's stems now has its own send to the mixer's Reverb 1, Reverb 2 or Delay -- reverb on just the vocals, delay on just the drums. See [the TURNTABLE tab](usage/modules/turntable/turntable-tab.md).

## [1.364.0] — 2026-11-05

### Added

- **Stem quality:** after **Split with AI**, STEMS > **Quality** scores each stem out of 100 for how cleanly it came apart, says how much of the mix it holds, and checks the stems add back up to the original. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.363.0] — 2026-11-05

### Added

- **Batch separation:** STEMS > **Stem cache...** > **Separate records...** splits a whole folder of records in the background, one after another, so later they load on a deck -- or split on a pad -- with their stems at once. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.362.0] — 2026-11-05

### Added

- **Stem-linked chops:** chop or slice a sample once, then STEMS > **Chops play...** switches every pad cut from it to its vocals, its drums -- any stem it has -- or back to the original, each pad keeping its own cut. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.361.0] — 2026-11-05

### Added

- **Stems as pad layers:** STEMS > **To pad layers** puts a pad's stems on empty pads that play together from one hit -- each with its own volume, pan, mute and effects on the MIXER. Pads also have a new **Layers > Stack** mode for any pads you want to fire at once. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.360.0] — 2026-11-05

### Added

- **Chops from the stem mix:** switch a record's stems the way you want them (say, vocals off), then CHOP > **Auto...** > **Chops to the stem mix** makes every chop play exactly that. See [the TURNTABLE tab](usage/modules/turntable/turntable-tab.md).

## [1.359.0] — 2026-11-05

### Added

- **Stem cache manager:** STEMS > **Stem cache...** shows how much space the AI split's saved stems take, record by record, and frees it -- the selected ones, those of records you've moved or deleted, or all. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.358.0] — 2026-11-05

### Added

- **Vocal phrase finder:** once a record on deck 1 is separated into stems, CHOP > **Auto...** > **Vocal phrases** puts a chop at the start of every vocal line, so each phrase lands on its own pad. See [the TURNTABLE tab](usage/modules/turntable/turntable-tab.md).

## [1.357.0] — 2026-11-05

### Added

- **Drum replacement:** after **Split with AI**, STEMS > **Replace drums** puts the loop without its drums on an empty pad, playing where the loop played, and writes its drum pattern onto your own Kick, Snare and Hat pads -- your kit under the sample. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.356.0] — 2026-11-05

### Added

- **Drum stem to SEQ:** after **Split with AI**, STEMS > **Drums to SEQ** reads the drum stem's hits into your pattern -- kicks onto your Kick pad, snares and claps onto Snare, hats onto Hat. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.355.0] — 2026-11-05

### Added

- **Deck stem export:** TURNTABLE > Stems > **Export...** saves a record's stems as WAV files -- the four parts, or one mix as you hear it with your switches and faders (an instant acapella or instrumental). See [the TURNTABLE tab](usage/modules/turntable/turntable-tab.md).

## [1.354.0] — 2026-11-05

### Added

- **Deck stem faders:** each of a record's stems on the TURNTABLE now has its own level fader under its button, so you can pull the vocals down instead of only switching them off. See [the TURNTABLE tab](usage/modules/turntable/turntable-tab.md).

## [1.353.0] — 2026-11-05

### Added

- **Bass length lock:** BASS > **Feel...** > **Length lock** keeps every note of a sample bass the sample's own length, however high or low it plays. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.352.0] — 2026-11-05

### Added

- **Multi-sample bass:** BASS > **Zones...** adds up to 7 more samples of your bass at other notes; each note plays the nearest one, so low and high notes keep their real character. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.351.0] — 2026-11-05

### Added

- **Bass genre bundles and 15 more bass sounds:** BASS > **Generate...** > **Genre** starts you off in a style -- Boom Bap, Lo-Fi, Trap, Drill, G-Funk, House, Afrobeats, Dub, Acid, Halftime -- with its sound, progression, line and feel. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.350.0] — 2026-11-05

### Added

- **Bass layering:** BASS > **Feel...** > **Layer** plays the other sound under the one you picked -- the synth under your sample bass, or your loaded sample under the synth. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.349.0] — 2026-11-05

### Added

- **Bass note meter and range:** the BASS grid shows the note sounding now and its frequency, the line's lowest-to-highest range, and tints the rows too low for most speakers. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.348.0] — 2026-11-05

### Added

- **Bass tone:** BASS > **Feel...** adds **Harmonics** (so the bass is heard on phones and laptops) and a **Drive type** for the sample bass's Drive -- Tape, Tube or Fuzz. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.347.0] — 2026-11-05

### Added

- **Bass note effects and slide times:** a new **Effect** row under the BASS grid plays a note backwards (**Rev**, sample bass) or winds it down like a stopping tape machine (**Stop**); and the bottom lane's new **Slide ms** view gives any slide its own time. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.346.0] — 2026-11-05

### Added

- **808 auto-tune:** BASS > **Tune...** finds the note your bass sample sounds as and tunes it to C, to the key's root, or to your kick's note. The sample's note shows as **Root** next to its BPM and key.
- **Sub on the sample bass:** a clean sine at each note's real pitch, under the sample.

## [1.345.0] — 2026-11-05

### Added

- **Editing the bass line:** select several notes (Shift-click, or Shift-drag a box) and move them together; Delete, copy / cut / paste, duplicate, and arrow keys to move them by a semitone, an octave, a step or a beat. See [the BASS tab](usage/modules/bass/bass-tab.md).

### Fixed

- **Clear** on the BASS tab can be undone.
- Moving a bass note keeps its Roll, Bend, Timing and condition.

## [1.344.0] — 2026-11-05

### Added

- **Sample bass: Start, Drive and Punch.** Three new knobs for a sample bass: where each note starts in the sample, saturation, and a harder attack. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.343.0] — 2026-11-05

### Added

- **Bass feel:** BASS > **Feel...** adds **Legato** (a note that starts while the last is still sounding carries on from it instead of starting again), how much an **Accent** adds, and **Vel > Tone** (softer notes darker, sample bass). See [the BASS tab](usage/modules/bass/bass-tab.md).

### Fixed

- A sample-bass note that slid in from the one before and had its own length could stop almost straight away; it now plays its full length.

## [1.342.0] — 2026-11-05

### Added

- **A smarter bass generator:** BASS > **Generate...** can now **follow the kick** (a bass note on every kick, on the chord's root), write **short** notes or held ones, sit an octave higher, add quiet **ghost notes** in the gaps and **approach notes** that lead into each chord change. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.341.0] — 2026-11-05

### Added

- **Bass note timing:** push any bass note up to half a step early or late, for a lazier (or more urgent) bass line. Click the lane's name under the BASS grid until it reads **Timing**, then drag a note's bar up (late) or down (early); double-click puts it back on the step. Works for the synth and a sample, MIDI out and exports. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.340.0] — 2026-11-05

### Added

- **Bass pitch bends:** each bass note can bend up or down by up to 12 semitones over its length -- the 808 drop or rise. Click **Velocity** at the left of the lane under the BASS grid to switch it to **Bend**, then drag a note's bar up or down; double-click puts it back to straight. Works for the synth and a sample, live and in exports. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.339.0] — 2026-11-05

### Added

- **808 rolls:** a bass note can roll -- play again x2, x3, x4, x6 or x8 times, evenly across its length (or across one step when it holds to the next note). Click a note's new **Roll** cell under the BASS grid to step through them, or right-click it to pick. Works for the synth and a sample, in exports and MIDI out. See [the BASS tab](usage/modules/bass/bass-tab.md).

## [1.338.0] — 2026-11-05

### Changed

- **New pictures in the guides:** the pad's Mod page (Life and Vary), its Matrix with the Steps editor, and the SYNTH tab's Steps editor; every other screenshot is up to date too.

## [1.337.0] — 2026-11-05

### Added

- **Stems on their own outputs:** the STEMS tab's preview can send each stem to its own output in your DAW, one mixer track per stem. See **OUTPUTS** on [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.336.0] — 2026-11-05

### Added

- **Bass slides and octaves:** a sample bass can slide **smooth**, **even** or **late** (the 808 fall), and layer itself an octave up or down. See [the BASS tab](usage/modules/bass/bass-tab.md).
## [1.335.0] — 2026-11-04

### Added

- **AI stems on the STEMS tab:** **Split with AI** pulls a pad's sample apart into vocals, drums, bass and the rest, with the same separator as the decks, on your computer. **AI stems** shows them as cards to preview, drag out or export. See [the STEMS tab](usage/modules/stems/stems-tab.md).

## [1.334.0] — 2026-11-04

### Added

- **Steps on the SYNTH tab:** the synth's mod matrix gets the same **Steps** and **Steps 2** sources as the pads, with **Song** lock. Open them with **Steps...** on the MOD MATRIX title. See [the SYNTH tab](usage/modules/synth/synth-tab.md).

## [1.333.0] — 2026-11-04

### Added

- **Tails ring on across sections:** when the song moves to a section on another bank, a sound still playing (a crash, a held chord, an 808) carries on instead of being cut, for up to 8 seconds. See [Playing it](usage/modules/arrangement/arrangement-tab.md#playing-it).

## [1.332.0] — 2026-11-04

### Added

- **More from Steps:**
  - **Steps 2**, a second drawn source in a pad's mod matrix, so one pad can gate its volume with one pattern and move its filter with another.
  - **Song**, a switch for each Steps source: the steps follow the song's beats instead of starting again with every hit.

  See [the Mod page](usage/modules/dsp-controls/dsp-controls.md).

## [1.331.0] — 2026-11-04

### Added

- **Mixer snapshots include the LOOPS strip**, so a snapshot (or a song section that recalls one) can bring the tape loops in, drop them out or change their level.

## [1.330.0] — 2026-11-04

### Added

- **Tape Loops, finished:**
  - **Seam** smooths a loop that clicks where it goes round.
  - **The sample browser is on the LOOPS tab**, so you can drag sounds straight onto a track.
  - **Your controller can learn a volume knob or fader for each track.**

  See the [LOOPS guide](usage/modules/loops/tape-loops.md).

## [1.329.0] — 2026-11-04

### Added

- **Build a song with Section FX.** Song... > **Build a song from my patterns** now gives the song FX too: a Lo-fi or Hi-pass intro, a Hi-pass build into each hook, a Room breakdown and a Vinyl outro. Untick **With Section FX** for a song without them.

### Fixed

- A song built from a beat that's only a kick and a snare (with no bass or synth) no longer starts with a silent intro.

## [1.328.1] — 2026-11-04

### Fixed

- **LOOPS tab:** the panel behind each track now reaches its right edge instead of stopping short of the Clear, Reverse, Double and x2 buttons.

## [1.328.0] — 2026-11-04

### Added

- **A LOOPS strip on the mixer**: all four Tape Loops on one fader, with pan, Mute, Solo and a meter. Pull the loops under the beat or solo them, and your exports follow it. See the [MIXER guide](usage/modules/mixer/mixer-tab.md).

## [1.327.0] — 2026-11-04

### Added

- **Life**: one knob that makes every hit a little different (pitch, pan, filter and start, all at once). It's on the Mod page's Vary row.
- **x2 and /2** beside a pad's Speed: an octave up or down in one click.
- **Steps in the mod matrix**: draw up to 16 bars and they step through, in time with the song, on every hit. Use it for gates, moving filters or pitch patterns.

  See the [DSP controls guide](usage/modules/dsp-controls/dsp-controls.md).

## [1.326.0] — 2026-11-04

### Added

- **Section FX you can hear.** A section's **FX preset** (right-click a section) now changes the sound of the whole mix while that section plays: Hi-pass, Lo-fi, Telephone, Room, Hall, Stadium or Vinyl. It fades in and out at section changes and is in your exports. Try a Telephone intro or a Hi-pass build into the hook. See the [ARRANGEMENT guide](usage/modules/arrangement/arrangement-tab.md).

## [1.325.0] — 2026-11-04

### Changed

- **Build a song from your patterns.** On the ARRANGEMENT tab, Song... > **Build a song from my patterns** now writes the song from what you've made, in Classic, Short loop or Extended length:
  - Verses go on your first beat and hooks on your second.
  - The intro and outro hold back the kick and snare.
  - A fill bar comes from a second pattern slot, or the drums drop out before each hook.
  - The bridge is a breakdown if you haven't made a third beat.
  - Each section gets a note saying what was done.

  See [Build a song from my patterns](usage/modules/arrangement/arrangement-tab.md#build-a-song-from-my-patterns).

## [1.324.0] — 2026-11-04

### Added

- **Tape Loops, part two:**
  - **Your loops are in your exports.** Any track that's playing is in the audio export, in time from beat 1. Stem exports give the loops a file of their own.
  - **Start and stop a loop from your controller.** The Controller setup can learn a button for each track ("Tape Loop 1 Play"…), and the button lights while its track plays.
  - **Send a file to a loop track from the sample browser.** Right-click it and choose **Load into Tape Loop**.

  See the [LOOPS guide](usage/modules/loops/tape-loops.md).

## [1.323.0] — 2026-11-04

### Added

- **Tape Loops**: a new **LOOPS** tab with four loop tracks that play beside your pads -- a bed of loops to chop and play over. Drop an audio file on a track and press PLAY. **Sync** locks it to the beat like a tape machine (sped up or slowed down to fit, so the pitch follows) and keeps it in time with your DAW or the Standalone's Play. Each track also has **Reverse**, **Half / Double** speed (an octave down or up), **Wear** for that worn-tape wobble and hiss, volume, pan, and sends to the reverb and delay. Everything's saved with your project. See the [LOOPS guide](usage/modules/loops/tape-loops.md).

## [1.322.0] — 2026-11-04

### Added

- **Scratch without a jog wheel**: no DJ controller? You can now scratch with whatever you have. Open **Controller setup**, click Learn on a deck's jog, and move a knob, your keyboard's **mod wheel** or its **pitch wheel**. The record follows how far you move it -- one full sweep of a knob is half a turn of the platter. The pitch wheel springs back to the middle, so push it and let go for an instant back-and-forth scratch. Learn a pad or key as that deck's **jog touch** and the record holds while you press it, like a hand on the vinyl.

## [1.321.0] — 2026-10-31

### Added

- **Discogs lookup**: select an entry in your YouTube crate, then click **Discogs Lookup...** in the left panel. The plugin searches Discogs for the entry's artist and title and shows up to 10 matching releases. Click Apply and the label and catalog number fields fill in automatically -- handy for clearing up sample sources.
- **Batch one-shot extraction**: click **Batch One-Shots...** in the Local Files toolbar, pick a folder of samples or drum breaks, and the plugin queues every audio file through Convert with split-by-silence + normalize + WAV. The batch starts immediately and you end up with a folder of individual hits ready to load onto pads.
- **BPM and key tagging in Convert**: two new fields in the Convert settings panel -- **BPM tag** and **Key tag**. When converting to WAV these values are written into the file's ACID chunk. DAWs that read ACID metadata (FL Studio, Ableton, Reaper, etc.) will auto-detect the tempo and root note, saving you from re-tagging everything manually. Both fields are greyed out for AIFF / FLAC / OGG / MP3 output.

## [1.320.0] — 2026-10-31

### Added

- **Media player timeline**: the local video and audio preview in the Discover tab now has a **seek bar** with the current position and duration, **skip -5 s / +5 s** buttons, and **Set In / Set Out** buttons that loop playback between two points. In/out points are saved per file so they come back next time.
- **Timestamp bookmarks**: while a YouTube entry is selected, click **Bookmark** to save the current playback position to that crate entry. Bookmarks appear in a list on the right; clicking one jumps the local player straight to that moment.
- **Crate export and import**: export your full YouTube crate to **JSON** (for backup and sharing) or **CSV** (for a spreadsheet). Import a JSON crate back -- it merges by YouTube ID so existing entries are updated and new ones added. You can also import a plain-text or M3U playlist of YouTube URLs as stub entries.
- **Sample credits export**: click **Export Credits** to get a human-readable text file listing every crate entry that has a sample source filled in -- useful for liner notes.
- **Dig prompt**: a rotating suggestion label below the crate tools highlights gaps in your crate by decade or genre -- a gentle nudge to go digging in areas you might have missed.
- **Source and clearance fields**: the "Add to Crate" dialog gains four new fields: sample source, clearance status (unknown / cleared / uncleared), label, and catalog number. All stored in the crate JSON.

## [1.319.0] — 2026-10-31

### Added

- **LUFS normalize in Convert**: alongside the existing "Normalize peaks" toggle, a new "LUFS normalize" option measures the whole file's integrated loudness (EBU R128) and applies a single gain to hit your chosen target -- Streaming (-14 LUFS), Apple Music (-16 LUFS), or Broadcast (-23 LUFS). When both are on, LUFS takes precedence.
- **Rename templates in Convert**: type an output filename pattern in the new "Rename as" box. Tokens: `{name}` (source filename), `{rate}` (sample rate in Hz), `{depth}` (bit depth), `{ch}` (mono/stereo), `{index}` (segment number for splits). Leave it empty to keep the original name.
- **Split by silence in Convert**: enable "Split by silence" and Convert will detect quiet gaps (default 0.5 s) and write each audio region as its own file. Segments shorter than 0.3 s are skipped. Combine with Rename templates (`{name}-{index}`) to get cleanly numbered one-shots from a long sample chop session.

## [1.318.0] — 2026-10-30

### Added

- **MP3 output in Convert**: DISCOVER > CONVERT now exports to MP3 alongside WAV, AIFF, FLAC and OGG. Choose a quality -- VBR (normal), 128, 192, 256 or 320 kbps CBR -- from the new "MP3 quality" control. Requires the installer to have run at least once (it places lame.exe in a shared folder both the plugin and Standalone can find).

## [1.317.0] — 2026-10-30

### Added

- **Bank copy and swap**: right-click any bank button (A, B, C, D) to get a quick "Copy to..." or "Swap with..." menu. Copy a fully-built bank into a blank one, or swap two banks to rearrange your kit.
- **YouTube auto-fill**: paste a YouTube URL into the URL box -- the plugin quietly fetches the video's title and channel in the background. When you click "Add to Crate...", both fields are already filled in.

## [1.316.0] — 2026-10-30

### Added

- **Tempo-synced loop previews**: a "Sync" toggle in the sample browser. Turn it on, then click any loop whose filename contains a BPM value (e.g. `kick-loop_120bpm.wav`) -- the preview will play at the project's current BPM, pitch intact. Files over 60 s play at their original tempo. The setting is saved with the project.

## [1.315.0] — 2026-10-30

### Added

- **Headphone cue (Pre)**: a "Pre" toggle in the transport area of each deck. When active, that deck's audio is also sent to a dedicated headphone output (bus 17 - "Cue"). In Standalone mode: go to audio settings, enable the Cue bus, and assign it to your headphone out. Both decks can run simultaneously -- the cue bus sums them.

## [1.314.0] — 2026-10-30

### Added

- **Crate panel on the deck**: a collapsible file browser in the turntable controls rail. Shows all audio files in the current track's folder -- double-click to load another one without leaving the deck. Use the ".." button to navigate up a folder. Tap the "+" header to expand it.
- **Scratch step grid**: a 16-step pattern sequencer built into the deck. Toggle "Grid" on, click the steps you want active, and a baby-scratch fires on each active beat at your track's BPM. Great for building rhythmic scratch patterns locked to the tempo.
- **Video on the deck**: tap "Video" in the transport bar and the deck will find and play the matching video file for your loaded track (same filename, video extension). The platter stays visible below the video.
- **Scratch trainer**: a visual practice guide showing any of the three built-in scratch patterns (Baby, Scribble, Chirp) as a waveform graph, with an animated cursor moving at your track's BPM. Expand it from the controls rail and practice against the visual cue.

## [1.313.1] — 2026-10-29

### Fixed

- **Startup crash fix**: 1.313.0 introduced a crash on startup. This patch fixes it -- if you installed 1.313.0 and the plugin would not open, install 1.313.1 instead.

## [1.313.0] — 2026-10-29

### Added

- **Mixer level readability** (Phase 141a): each Mixer channel strip now shows a dB scale (+6, 0, -6, -10, -20 dB) to the left of the fader and a unity reference line across the track at 0 dB. The meter strip is wider. No more guessing which level you're at.

## [1.312.0] — 2026-10-29

### Added

- **Strobe dot ring and tonearm on the platter** (T46): the platter now shows 60 strobe marker bars rotating with the disc. A tonearm arm tracks the groove from the outer edge at track start to the inner edge at track end.
- **Record label cover art** (T45): when the loaded sample has a sibling image (`cover.jpg`, `folder.jpg`, `artwork.jpg`, or same-named) the spinning label shows the artwork clipped to the circle.
- **Auto Gain button** (T38): a small "Auto" button next to the Trim slider normalises the channel trim to -6 dBFS peak in one click.

### Fixed

- **Turntable deck panel content no longer squashes** (BUG-001): the scrollable controls rail now measures its own height dynamically instead of using a stale constant.

## [1.311.0] — 2026-10-29

### Fixed

- **Vendor name in DAW plugin browser**: the plugin now appears under EdensFrequency in Ableton, FL Studio, and other DAW plugin browsers.

## [1.310.0] — 2026-10-29

### Fixed

- **Full Screen in DAW no longer leaves dark empty borders** (BUG-002): clicking Full Screen inside FL Studio, Ableton, or any other DAW now resizes the plugin to its native 1x size (2200x960) rather than the full monitor, so the host window fits the plugin content without empty black bands.

## [1.309.0] — 2026-10-29

### Fixed

- **Turntable deck panel no longer squashes**: the lower controls (Loop In/Out, Scratch section, and newer rows) now render at their correct sizes and the panel scrolls as expected.
- **Plugin content centres correctly at non-standard window sizes**: the plugin layout stays centred when the host provides a window with a different aspect ratio from the native resolution.

## [1.308.0] — 2026-10-29

### Added

- **Channel trim per deck**: a Trim slider (-24 dB to +6 dB) in each turntable panel, independent of the channel fader. Automatable and MIDI-learnable.
- **Set recording**: a Rec Set button in the toolbar captures the current arrangement to an in-memory recording.
- **Quantized scratch**: a Q toggle next to Record Pattern — when on, recorded scratch gestures snap to the nearest 1/16th beat before saving.

## [1.307.0] — 2026-10-28

### Added

- **Chirp and two-flare scratch patterns**: two new built-in crossfader patterns selectable from the scratch panel.
- **Scratch rate**: a Rate knob controls pattern playback speed (0.25x to 4x).
- **Needle drop**: click anywhere on the waveform overview to jump the playhead without stopping playback.
- **Cut-in**: a Cut-In button opens the crossfader from fully closed for a single stroke, then returns it to the prior position on release.

## [1.306.0] — 2026-10-28

### Added

- **Platter physics**: the platter visual responds to mouse drag with momentum and friction.
- **Vinyl warp simulation**: a Warp control adds a low-frequency pitch wobble.
- **Scratch tone**: a Tone knob shapes the timbre of the scratch buffer output.
- **Latch reverse**: locks reverse playback on continuously without holding the button.
- **Slipmat start**: when Slip is active, pressing Play spins up with a brief acceleration curve rather than snapping to speed.

## [1.305.0] — 2026-10-28

### Added

- **Turntable > Loop rolls**: five held buttons (`1/16`, `1/8`, `1/4`, `1/2`, `1 Bar`). Hold one to stutter-loop at that length while slip keeps your place; release and playback snaps back to where it would have been.
- **Turntable > Beat markers in chop lane**: after loading a record the plugin detects the beats and shows faint cyan tick marks across the waveform — a quick visual reference for where the downbeats are.
- **Turntable > Deck 2 chop lane**: the second turntable deck now has a full chop lane. Slice, auto-chop, tap, and assign pads directly from deck 2's record, independent of deck 1.

## [1.304.0] — 2026-10-28

### Added

- **Turntable > Chop lane Fade**: a slider (0–50 ms) sets the crossfade on every chop edge — smoother transitions, no hard clicks. Default is 3 ms.
- **Turntable > Pitch range**: choose +/-6 %, +/-12 %, +/-25 %, or +/-100 % — the pitch slider narrows to the range you want, so small adjustments stay precise.
- **Turntable > Fine pitch**: a separate slider nudges the pitch by up to +/-100 cents on top of the main slider.
- **Turntable > Hot cue names and colours**: right-click any set hot cue to rename it or pick a colour (gold, red, green, blue, purple, orange, cyan, white).
- **Turntable > Q (quantize cues)**: snap new cue points to the nearest beat automatically.
- **Turntable > Snap to transient**: the chop lane's snap menu now includes Transient — chops snap to the nearest detected hit rather than a fixed grid.
- **Turntable > In / Out buttons**: set loop boundaries exactly where the playhead is. Pressing Out also starts the loop immediately.
- **Turntable > Saved loops**: eight numbered slots below the hot cues. Shift+click saves the current loop; click recalls it; Ctrl+click clears it.
- **Turntable > Mem (per-record memory)**: when on, the plugin remembers each record's hot cue positions and restores them automatically next time you load that record.
- **Turntable > BPM Sync + division**: the filter LFO locks to the record's tempo. Pick 1/1, 1/2, 1/4, or 2/1.
- **Turntable > Hold-to-preview cue**: hold the Cue button to play from the cue point; release to return to it.
- **Turntable > Key Lock**: keeps the original pitch of the record while you change the tempo.

## [1.301.0] — 2026-10-28

### Added

- Your **sustain pedal** holds pads and the bass, not just the synth.
- The **on-screen keyboard** plays harder the lower on a key you click.
- **KEYS**: name notes as letters, **do re mi** (from the song's key) or not at all; every row is named when they're tall enough.
- **BASS > Ref tone**: a steady tone at the song's key, low where an 808 sits, to tune a bass sample by ear.

## [1.300.0] — 2026-10-28

### Added

- **ARRANGE > Song... > Save arrangement... / Load arrangement...**: take a song's sections to another project.
- **Beat tape mode** (in Song...): a bar or two of silence after each section, so the song plays as separate beats.
- **Export... > Beat tape**: each section, all its repeats, as a numbered track ("01 Intro.wav"), with a playlist.
- **Fit to a length...** (in Song...): type 3:00 and the sections stretch or shrink, 4 bars at a time.

### Changed

- **Templates...** is now **Song...**: the templates are under **Start from a template**.

## [1.299.0] — 2026-10-28

### Added

- **ARRANGE**: right-click a section for **Comment...** -- a note on it, shown when you hover.
- **Drop-out**: the drums stop for the last 1-4 beats of a section, the gap before a hook.
- **Templates...**: lay out a whole song in one go -- Boom bap song, Short song, Hook first, Beat tape or Long loop (Undo brings back what was there).

## [1.298.1] — 2026-10-28

### Fixed

- **MIDI in** is remembered again when you reopen a project or the Standalone -- v1.298.0 always went back to **Everything**.

## [1.298.0] — 2026-10-25

### Added

- **Pad melody chord mode** in KEYS: turn on Chord mode to hear each
  in-scale melody note as a close triad during preview and playback.

## [1.297.0] — 2026-10-25

### Added

- **MIDI in** (above the plugin's keyboard): play the **pads**, the **synth**, the **bass**, the **decks'** hot cues or **DISCOVER** from any MIDI keyboard or your DAW, on any channel -- or **Everything**, each part on its own channel as before.
- The plugin's keyboard **lights the keys** you hold on your MIDI keyboard, and the **pads flash** when MIDI hits them.
- The Standalone **switches on your keyboard or pad controller** by itself when it's plugged in.

### Fixed

- The **BASS** tab's preset box lists every bass sound, in folders, not just eight.

## [1.296.0] — 2026-10-24

### Added

- **100 more synth sounds** (553 in all): vowel choirs and vocal chops, bowed ensembles and solo strings, synth brass and winds, sitar-like and koto-like plucks, steel-drum tones and electric keys. Ten more sounds in each of ten folders.

## [1.295.0] — 2026-10-24

### Added

- **116 more synth sounds** (453 in all): arp **sequences** (triplets, octave runs, gates, chords); **wobble** basses; detuned, sync and G-funk **leads**; **risers**, noise sweeps and a sub drop; **drones**; laser and bubble **blips**; tape, vinyl and cassette **lo-fi pads**; music box, toy piano and **celesta**; and **string machines**.

## [1.294.0] — 2026-10-24

### Added

- **117 new synth sounds** (337 in all): kalimba, marimba and glockenspiel; drawbar and gospel **organs**; **clavs**; **horn** stabs, swells and falls; **flutes**; **voices** (ah, oh, oo -- choirs and chops); sitar-, koto- and steel-drum-like **world** sounds; **guitar**-like plucks; pizzicato and tremolo **strings**; rain, tape hiss and radio **textures**; and plucked **basses**.

### Fixed

- **<** and **>** on the SYNTH tab now go on into the next folder instead of staying in one.
- **Browse...**: clicking a folder always shows everything in it (it clears the search); the search looks in every folder.

## [1.293.0] — 2026-10-24

### Added

- **Presets in folders**: every synth sound sits in a folder by type, then character (Bass > Sub & 808, Keys > Electric Piano, Pads > Dark...).
- **Browse...** now has a **folder tree** with counts; pick a folder and search inside it.
- The SYNTH **Preset** menu opens by type; **<** and **>** step through the folder you're in.
- **Save...** puts your preset in a folder -- one you have, a type folder, or a **New folder...** -- and asks before replacing one.

## [1.292.0] — 2026-10-24

### Added

- **ARRANGE**: **drums, bass and synth lanes** under the sections, each with **M** and **S**.
- Per section: the **bass and synth** (a slot, or silent), **Mute pads...**, **Repeats**, a **Pickup**, a **Tempo** (with a ramp), a **mixer snapshot**.
- Next Action: **Random section**, **Stop**, and Jump a set number of times.
- **+ Automation**: mixer levels across the song, drawn or recorded with **R**.
- **Play from here**, **Loop**, **Scenes**, click the ruler to play from a bar, **markers**, **Follow**.
- Section **types and colours**, pattern **thumbnails**, a **minimap** with the song's energy.
- Select several sections, **Undo / Redo**, keyboard shortcuts, a **Grid**, **Split** and **Merge**, the song's length in minutes, **DAW timeline**.

## [1.291.0] — 2026-10-23

### Added

- **SYNTH**: an **arp step editor** (rests and accents), **swing** and **latch**, and Chord / Converge orders.
- Nine more **chords** and a **Custom...** chord; **Strum**.
- A **lo-fi stage** and a **vocoder** (route a voice or a beat to the plugin's sidechain).
- **Auto-sample...** plays the sound into an SFZ and a DecentSampler instrument.
- **220 built-in sounds**, a **Random** button and **Morph...** toward a built-in sound.
- A **scope** with the envelope moving; **Quality** (Eco to 4x) and **voice stealing**.

## [1.290.0] — 2026-10-23

### Added

- **Sync** on the toolbar: **send MIDI clock** for other apps and gear to follow, or (in the standalone) **follow a MIDI clock** -- its tempo, Play, Stop and position. **Syncing with FL Studio...** in the same menu shows the setup either way round.

## [1.289.0] — 2026-10-23

### Added

- **More...** beside the SEQ tab's exports: **stems** (one WAV per sound, with its effects) for the pattern or the whole song, each song section as its own loop, **MIDI with a track per part**, and **drum MIDI import** -- each note on the pad that sounds like it, or by note.
- **Export options**: 16, 24 or 32-bit, 44.1 to 96 kHz, normalise, and what happens to the tails.
- The ARRANGE tab has its own **Export...**: the song with a marker at each section, its stems, its sections as loops, its MIDI.
- **Kit... > Export kit** now makes Ableton Live 12 **Drum Racks**, **.xpm drum programs**, and sample folders for **Bitwig** and **Reason**.
- The BASS tab's **MIDI / audio...** exports the line as MIDI or audio (or drag either into your DAW) and imports MIDI onto it.

## [1.288.0] — 2026-10-23

### Added

- **Four buses** on the MIXER, and a bus can feed a later one (Bus A into Bus B for one glue compressor over two groups).
- **A second reverb**, and strips for both reverbs and the delay: level, mute and meter. Click a reverb's name for its size, damping and width.
- **Sends on every strip**: right-click a strip, **Sends...** -- reverb 1, reverb 2, delay, and for a pad, before or after its fader.
- **Ducking...**: two duck groups, each following the pads marked D, the bass, the synth, a deck, or the sidechain input (in FL Studio, the mixer's sidechain), with attack, release and a meter.
- **Snapshots**: store eight mixer settings and recall them whole or just the mutes. The **Mixer Snapshot** parameter recalls them from your DAW's automation.
- Right-click a strip to **link** faders, make it **solo-safe**, **rename** it or **colour** it. **Narrow**, **Hide unused** and a bank picker on the top row.
- Every fader shows its level in dB -- click it to type one. Undo takes back a burst of mixer moves at once.
- **Signal Flow** is now a map: click a step to go to it. **Templates** saves your buses, returns and ducking for the next beat.

## [1.287.0] — 2026-10-23

### Added
- **Mod matrix** (Mod page > Matrix...): four slots, each letting the LFO,
  the shape, velocity, a random value per hit, the key, the mod wheel or
  pressure move the pitch, filter, volume or pan.
- **Snaps** (beside Store A): four sound snapshots per pad. Store, recall,
  or recall one on every pad at once -- also from your DAW with the
  **Sound Snapshot** parameter (automate it in FL Studio) or MIDI program
  changes 0-3.
- **Macros** (beside Snaps): two knobs per pad, each moving whatever you
  give it, all at once.
- **Right-click any Mod or Grain knob** to MIDI Learn it, or to add it to
  a macro.
- **Tonal** and **Texture** in the stretch menu: long smooth cycles for
  held notes, a soft blur for pads and textures.
- **Formants** (Mod page): pitch a pad without the chipmunk sound.
- **Keys place** (Grain page): notes move the grain cloud through the
  sample instead of pitching it.

## [1.286.0] — 2026-10-23

### Added
- **Warp markers**: Sample Editor > Process... > **Warp the hits to the
  grid** lines a loose loop's hits up with the 1/16s, stretching each
  part on its own (it turns Time-Stretch on). Alt+Shift-click the
  waveform to add or take away a marker by hand.

## [1.285.0] — 2026-10-23

### Added
- **Play one pad's slices from the keyboard**: set the keyboard's Mode
  to **Slices: 16 equal** or **Slices: at transients**. Each key plays a
  slice of the selected pad, C3 (note 60) first -- nothing is cut onto
  other pads. From your DAW, send notes on **MIDI channel 6** (in FL
  Studio, set the piano roll's channel to 6).

## [1.284.0] — 2026-10-23

### Added
- **Loop seam** (Sample Editor > Process...): see where a looping pad's
  end meets its start, side by side and zoomed in. Drag either side to
  move it, or press **Smooth seam** to find an end with no click.

## [1.283.0] — 2026-10-23

### Added
- **Loop takes**: give Rec a length (1-8 bars) and tick **Loop takes**
  in its menu, and it keeps recording pass after pass until you press
  Stop. Each pass is its own take, saved and put on the pad as it
  finishes; pick an earlier one from **Put a take from the last loop on
  the pad**.

## [1.282.0] — 2026-10-23

### Added
- **Count-in** for Rec: right-click Rec for **Count in 1 bar** or **2
  bars**. You hear a click on each beat, then it records. While the song
  plays (in your DAW too), the take starts right on a bar line.

## [1.281.0] — 2026-10-22

### Added
- The **SYNTH** has **five effect slots** (INSERT 1-5, was three), and so
  does the bass's synth sound. Sounds you saved before load as they were.

## [1.280.0] — 2026-10-22

### Added
- **Five effect slots** on every pad, Bus A and B and the bass (was
  three). On the MIXER, a strip's slot menu can now **Move** an effect
  earlier or later in the chain, as a pad's can. Insert chains hold all
  five; ones you saved with three still load.

## [1.279.0] — 2026-10-22

### Added
- **Bypass** any effect slot to hear it without the effect, its settings
  kept: in a pad's Insert FX menu, in a mixer strip's slot menu (the slot
  greys out), and the **Off** button beside each master rack slot.

## [1.278.0] — 2026-10-22

### Added
- Loading or saving a preset now shows **Loading preset...** or
  **Saving preset...** over the plugin until it's done, so you can see
  it's working (a big kit takes a moment, saving copies every sample).

## [1.277.0] — 2026-10-22

### Added
- **Insert chains** on the MIXER too: click any strip's effect slot
  (a pad, a bus or the bass) for **Insert chains**, and the master rack
  has a **Chains** button. Save a strip's three effects under a name and
  load them anywhere: a chain saved on a pad loads on a bus, and the
  other way round.

## [1.276.0] — 2026-10-22

### Added
- The **Bass** strip on the MIXER has **three effect slots**, like a
  bus's: put the Lo-fi Box, Tape saturation or a Reverb on the bass
  (sample or synth), with Knobs... and a Mix for each.

## [1.275.0] — 2026-10-22

### Added
- Four **hold** buttons on the PERFORM tab, for the whole mix while you
  hold them: **Stutter** (loops a 1/16), **Sweep** (a filter closing over
  a bar), **Tape stop** and **Throw** (into a big reverb that rings on
  after you let go).

## [1.274.0] — 2026-10-22

### Added
- **Insert chains** in a pad's menu: **Save this pad's chain...** keeps
  its three effects and their settings under a name; pick a saved chain
  to put it on any pad (or every selected pad).

## [1.273.0] — 2026-10-22

### Added
- **Move earlier / later in the chain** in a pad's Insert FX menus:
  change the order its three effects run in (slot 1 first), settings and
  all.

## [1.272.0] — 2026-10-22

### Added
- Click the **Bass** strip's name in the Mixer for **Offset**: play the
  bass up to 10 ms later, so it and the kick hit together and sound
  fullest.

## [1.271.0] — 2026-10-22

### Added
- **Drive** in a pad's or a bus's channel panel (click its name in the
  Mixer): pushes it into a console's soft saturation after its effects --
  the peaks round off and the body comes up.

## [1.270.0] — 2026-10-22

### Added
- Click a pad's or a bus's **name** in the Mixer for its **Trim**: turn
  it up or down (+-18 dB) before its effects -- a quiet sample can come
  up here, where the fader only turns down.

## [1.269.0] — 2026-10-22

### Added
- The **Bass** strip in the Mixer has the **Width** knob now too, and
  right-clicking it makes the bass mono below 80, 120 or 160 Hz -- handy
  for a stereo 808 sample.

## [1.268.0] — 2026-10-22

### Added
- A **Gate** insert effect: shuts the sound off (or down, with Range)
  when it falls under Threshold -- the room off a snare, the hiss between
  hits. On pads, buses, the master rack and the SYNTH.

## [1.267.0] — 2026-10-22

### Added
- **Preset: Tape & glue** at the top of the Master FX popup: a little
  console warmth and a gentle compressor on the whole mix, so it sits
  together. It sets slots 1 and 2 and leaves slot 3 as it is.

## [1.266.0] — 2026-10-22

### Added
- **Reference track**: in the LUFS readings, **Load...** a finished song
  you like and **Hear reference** to switch between it and your mix.
  **Match level** turns it to your mix's loudness first, so you compare
  the sound, not the volume.

## [1.265.0] — 2026-10-22

### Added
- **Dust**, at the bottom of the Master FX popup: one slider of old
  record for the whole mix -- the top rolls off, it saturates a little,
  and crackle and hiss come in. It's in exports too.

## [1.264.0] — 2026-10-22

### Added
- Right-click the **Width** knob on a bus, the Synth or a turntable strip
  to make its low end mono below 80, 120 or 160 Hz -- keeps the bass and
  kick centred however wide the rest is.

## [1.263.0] — 2026-10-22

### Added
- **Gain staging...** on the Mixer: one click sets every loaded pad's
  volume so its loudest hit lands at the same level (-6, -12 or -18 dB),
  leaving room for the mix before you balance by ear. Undo puts them
  back.

## [1.262.0] — 2026-10-22

### Added
- Bus A and Bus B's effects have a **Mix** knob (in each effect's
  Knobs... panel), and their menus offer **Parallel compression
  (preset)** -- put your drums on a bus and pick it.

## [1.261.0] — 2026-10-22

### Added
- The **Synth** and both **turntable** strips in the Mixer now have a
  **Width** knob too, beside Duck.

## [1.260.0] — 2026-10-22

### Added
- A **Width** knob on Bus A and Bus B in the Mixer: narrow a group of
  sounds toward mono, or spread it wider (double-click for 100%).

## [1.259.0] — 2026-10-22

### Added
- **Parallel compression (preset)** in a pad's Insert FX menu: the
  Compressor set to squash hard and blended in at half, so the drums get
  thicker without losing their hit.

## [1.258.0] — 2026-10-22

### Added
- A **spectrum analyser** under the LUFS readings: the whole mix from
  20 Hz to 20 kHz, so you can see where it's crowded or thin.

## [1.257.1] — 2026-10-22

### Fixed
- **Tape Stop** can now be picked from a pad's Insert FX menu (it did
  nothing there before; the Mixer and master rack were fine).

## [1.257.0] — 2026-10-22

### Added
- The Mixer's master meter now shows the **average level (RMS)** as a
  thinner, lighter bar inside the peak meter. The bigger the gap between
  the two, the punchier the mix; a small gap means it's squashed.

## [1.256.0] — 2026-10-22

### Added
- A **vectorscope** beside the LUFS readings: a picture of the mix's
  stereo spread. A thin line straight up is mono; the wider the cloud,
  the wider the mix.

## [1.255.0] — 2026-10-22

### Added
- Pick a **target** in the LUFS readings (streaming -14, Apple Music -16
  or broadcast -23) and it tells you how far over or under it your song
  is.

## [1.254.0] — 2026-10-22

### Added
- Every strip in the Mixer now holds its **peak** for a moment and has a
  **clip light** over its meter, like the master. Click a meter to clear
  its light.

## [1.253.0] — 2026-10-22

### Added
- The LUFS readings now show the **true peak** too -- how high the
  waveform really goes between samples. It turns red above -1 dBTP,
  where it could clip once the song is made into an MP3 or AAC.

## [1.252.0] — 2026-10-22

### Added
- A **LUFS** button on the Mixer's master strip shows the mix's loudness
  as streaming services measure it: **momentary**, **short-term** and
  **integrated** (since you pressed Reset).

## [1.251.0] — 2026-10-22

### Added
- The Mixer's master meter holds its **peak** for a moment, and a **clip
  light** above it turns red if the output reaches 0 dB -- click the
  meter to clear it.

## [1.250.0] — 2026-10-22

### Added
- An **Offset** slider on a pad's Mod page: play the pad's sound up to
  10 ms later, to line a layered kick or snare up with another. The
  **Phase** button now sits just above it.

## [1.249.0] — 2026-10-22

### Added
- A **correlation meter** under the Mixer's master fader: +1 is mono, 0
  very wide, and below 0 (red) means parts of the mix cancel out when
  played in mono.

## [1.248.0] — 2026-10-22

### Added
- Right-click the toolbar's **Limiter** for its **ceiling** (-0.1 to -2 dB)
  and **release** (fast, medium, slow). Saved with the project; exports
  use them too.

## [1.247.0] — 2026-10-22

### Added
- A **Phase** button on a pad's Mod page (by Width and Mono below) that
  flips the pad's polarity -- the fix when two layered kicks or snares
  sound thin together.

### Fixed
- A pad's **Width** and **Mono below** now apply to exports, not just to
  what you hear while playing.

## [1.246.0] — 2026-10-22

### Added
- **Mono** and **Low** on the Mixer's master strip. Mono plays the whole
  mix in mono while it's on, to check how it sounds on one speaker (just
  for listening: not saved, not in exports). Low makes everything under
  80, 120 or 160 Hz mono, so kicks and bass sit in the centre -- saved
  with the project and in exports.

## [1.245.0] — 2026-10-22

### Added
- A **Tape Stop** insert effect: turn Stop past halfway and the sound
  slows to a halt over Time, like a tape machine switched off; turn it
  back and it's live again. Map Stop to a macro or a MIDI button to throw
  it live. On pads, buses, the master rack and the SYNTH.

## [1.244.0] — 2026-10-22

### Added
- A **Tremolo** insert effect, in time with the song: Rate (1/2 to 1/32
  notes), Depth, and Shape (smooth to a hard chop). On pads, buses, the
  master rack and the SYNTH.

## [1.243.0] — 2026-10-22

### Added
- A **Lo-fi Box** insert effect -- fewer bits and a lower sample rate for
  crunch and grit -- with Bits, Rate and Mix. On pads, buses, the master
  rack and the SYNTH.

## [1.242.0] — 2026-10-22

### Added
- **Transient Designer** (Threshold, Ratio, Release), **Harmonic Exciter**
  (Freq, Drive, Amount) and **Stereo Doubler** (Left, Right) get **Edit
  Knobs...** too -- left in the middle, they sound as they always did.

## [1.241.0] — 2026-10-21

### Added
- **Chorus**, **Flanger** and **Phaser** inserts get **Edit Knobs...**: Rate
  and Depth (and Feedback on the Flanger). Left in the middle, they sound
  as they always did.

## [1.240.0] — 2026-10-21

### Added
- A **Compressor** insert effect -- Threshold, Ratio and Makeup -- to even
  out a sound or give drums punch. On pads, buses, the master rack and the
  SYNTH.

## [1.239.0] — 2026-10-21

### Added
- A **Ring Mod** insert effect -- bell-like, metallic, robotic tones -- with
  Freq and Mix knobs. On pads, buses, the master rack and the SYNTH.

## [1.238.0] — 2026-10-21

### Added
- **AA** (anti-alias) for the crush modes (Sound page, under the mode):
  auto (as the mode has it), always on (smoother, darker) or off (the
  bright, ringing grit).

## [1.237.0] — 2026-10-21

### Added
- Granular **Scan sync**: let the grain cloud cross the whole sample in 1,
  2, 4 or 8 bars, in time with the song (Grain page).

## [1.236.0] — 2026-10-21

### Added
- Three new filters for pads and chop lanes, the same as the SYNTH's:
  **Ladder** (a warm, singing 24 dB low-pass), **Diode** (squelchier) and
  **Vowel** (sweep Cutoff to go "a-e-i-o-u").

## [1.235.0] — 2026-10-21

### Added
- Every pad's envelope has a **Hold** (full level for a while after the
  attack) and a **Curve** (snappy, straight, or slow) -- on the Sound page.

## [1.234.0] — 2026-10-21

### Added
- Two steeper filters for pads and chop lanes: **High-Pass 24** and
  **Band-Pass 24**.

## [1.233.0] — 2026-10-21

### Added
- A **filter envelope** on every pad (Mod page): open (or close) the filter
  at the hit and sweep it back -- the classic "pew" or a plucky bass.

## [1.232.0] — 2026-10-21

### Added
- STEMS: tick which stems **Export** writes, and switch the pad and its
  stems between **Waveform** and **Spectrum** (a spectrogram -- low
  frequencies at the bottom, louder is brighter).

## [1.231.0] — 2026-10-21

### Changed
- STEMS: splitting runs in the background -- the plugin stays usable, and
  the pad shows SPLITTING... until it's done.

## [1.230.0] — 2026-10-21

### Added
- STEMS: a **Play** button, the time and a position bar under the
  overview; a playhead across every waveform; and **S** (solo), **M**
  (mute) and a level meter on each stem.

## [1.229.0] — 2026-10-21

### Changed
- STEMS: each stem is a card -- its colour, its own waveform, and its level
  in dB. Drag the round icon into your DAW.

## [1.228.0] — 2026-10-21

### Changed
- **A new STEMS tab**: pick a pad on the left; see its sound, details and
  each stem (with its level) in the middle; split, preview and export on
  the right.

## [1.227.0] — 2026-10-21

### Changed
- STEMS: a pad's row shows the stems you split earlier -- even in an
  earlier session -- instead of empty chips. Perc's chip is blue now, so
  it doesn't look like Mid's.

### Fixed
- STEMS Preview now plays stems split as AIFF.
- Splitting a sample with a dot in its name ("Kick 1.5") works properly:
  its stems show up and preview.

## [1.226.1] — 2026-10-21

### Fixed
- The sample editor's **Zero X** switch was cut off at the end of its row;
  it now fits.

## [1.226.0] — 2026-10-21

### Added
- **Width** and **Mono below** for every pad (on the Mod page, by Voices):
  make a pad wider or narrower, and keep its low end in the centre.

## [1.225.0] — 2026-10-21

### Added
- **Spectrum** in the sample editor: see the sample as a spectrogram --
  low frequencies at the bottom, louder is brighter.

## [1.224.0] — 2026-10-21

### Added
- **Record 1, 2, 4 or 8 bars**: right-click Rec and pick a length -- the
  take stops by itself after that many bars at the song's tempo.

## [1.223.0] — 2026-10-21

### Added
- **Grab bars**: right-click Grab for the last 1, 2, 4 or 8 bars, cut
  exactly on the bar lines -- ready to loop.

## [1.222.0] — 2026-10-21

### Added
- **Tune its root note to C** (right-click a pad): finds the note a
  one-shot sounds at and tunes the pad so it plays as C -- in tune when you
  play it chromatically from KEYS.

## [1.221.0] — 2026-10-21

### Added
- **Process...** in the sample editor (where Trim Silence was): trim
  silence, fade in, fade out, gain +3 / -3 dB, remove DC offset, or crop
  the sample to the region.

## [1.220.0] — 2026-10-21

### Added
- **Hear a slice before you chop**: in the sample editor, Alt-click
  between two cut points to play just that stretch.

## [1.219.0] — 2026-10-21

### Added
- **Zero X** in the sample editor: cut points and trim handles land on a
  zero crossing, so the edges don't click.

## [1.218.0] — 2026-10-21

### Added
- **Name and colour pads by sound**: right-click any pad. Each loaded pad
  is coloured for what it sounds like (kick red, snare orange, hats
  yellow, perc green, loop blue, bass purple), and named if it has no
  name of its own.

### Fixed
- The guide now says what's been true for a while: you can drag a file
  from the PADS browser onto a pad.

## [1.217.0] — 2026-10-21

### Added
- **Swap two banks**: right-click a bank button on SEQ, **Swap With Bank
  X** -- their pads, patterns and grid sizes change places.

## [1.216.0] — 2026-10-21

### Added
- **Copy a pad onto another**: right-click a pad, **Copy pad**; then
  right-click another, **Paste pad here** -- all of it, or just its
  sample, its settings or its pattern.

## [1.215.1] — 2026-10-21

### Fixed
- On a pad with velocity or key-zone layers, choosing an option under
  **Layers > Blend the layers** changed a different setting (velocity
  curve, 16 Levels, Pad 1's MIDI note or DAW output). It now does what
  it says.

## [1.215.0] — 2026-10-21

### Added
- A **preview volume** slider next to Preview in the PADS browser (it sets
  DISCOVER's previews too).

## [1.214.0] — 2026-10-21

### Added
- Load a preset's **sounds only** (keeping your patterns) or its
  **patterns only** (keeping your sounds): click the PRESET label.

## [1.213.0] — 2026-10-21

### Added
- A playing pad shows **how far it's got**: a gold line moves across its
  waveform.

## [1.212.0] — 2026-10-21

### Added
- **Mute or solo a row on SEQ**: right-click the row's name. A muted row
  shows [M], a soloed one [S].

## [1.211.0] — 2026-10-21

### Added
- **MIDI channel** per pad (right-click a pad): a pad can answer on one
  channel only -- two controllers, or a drum track on channel 10.

## [1.210.0] — 2026-10-21

### Added
- **A bus can go to its own DAW output** (MIXER > Routing, the Bus A / Bus B
  rows): your drum bus as one track in the DAW, its effects included.

## [1.209.0] — 2026-10-21

### Added
- **DAW outputs for the bass, synth and decks**: MIXER > Routing has a
  **DAW out** column -- send any of them, or any pad, to its own output in
  your DAW.

## [1.208.0] — 2026-10-21

### Added
- **Pressure (aftertouch)** per pad (right-click a pad): press harder into a
  held pad to swell its **volume** or open its **filter**.

## [1.207.0] — 2026-10-21

### Added
- **Bass MIDI channel** on BASS: play the bass from any of channels 4 and
  6-16, to suit your keyboard.

## [1.206.0] — 2026-10-21

### Added
- **DAW output** per pad (right-click a pad): send any pad -- 17 to 64 as
  well -- to any of the 16 outputs, several pads to one if you like.

## [1.205.0] — 2026-10-21

### Added
- **Pad 1's MIDI note** (right-click a pad): pads can start at C0, C1 (as
  before), C2 or C3, to match your controller.

## [1.204.0] — 2026-10-21

### Added
- **16 Levels** (right-click a pad): pads 1-16 all play that one sound --
  softest to loudest, or a semitone up each pad.

## [1.203.0] — 2026-10-21

### Added
- **Velocity curve** per pad (right-click a pad): **Soft** lets gentle hits
  through, **Hard** saves the loudest for real hits.
- **Full Level** on PADS: every pad you play hits at full, however hard.

## [1.202.0] — 2026-10-20

### Added
- **A chord lane** on KEYS, under the bar numbers: each chord of the synth
  part as a named block -- click one to select its notes.

## [1.201.0] — 2026-10-20

### Added
- **Stamp...** on KEYS: your key's seven chords as buttons -- click them in
  order to lay down a progression, one after another, as triads up to
  thirteenths, a beat, two beats or a bar each.

## [1.200.0] — 2026-10-20

### Added
- **Reharmonise** in KEYS **Voicing...**: swap the selected chords for
  the chord a third down (C becomes Am) or up (C becomes Em), simplify them
  to triads, or make them sevenths -- all in your key.

## [1.199.0] — 2026-10-20

### Added
- **12 more chord progressions**, and the lists in **Chords...**,
  **Melody...** and BASS **Generate...** group them by mood -- Warm,
  Soulful, Dark, Uplifting, Dreamy... -- with each one's style beside it.

## [1.198.0] — 2026-10-20

### Added
- **Bigger chords** in KEYS **Chords...**: pick **Triads**, **Sevenths**,
  **Ninths**, **Elevenths**, **Thirteenths**, **Sus2** or **Sus4**.

## [1.197.0] — 2026-10-20

### Added
- **Follow chords** on BASS: one click moves every bass note onto the
  nearest note of the synth part's chord at that moment.

## [1.196.0] — 2026-10-20

### Added
- **BASS shows the chords**: the notes of the synth part's chord are
  shaded under each step, so the bass line can follow them (**Chords**
  turns it off).

## [1.195.0] — 2026-10-20

### Added
- **Chord names** on KEYS: every chord in the synth part is labelled
  (C, Am7, Gsus4, C/E...) just above it.

## [1.194.0] — 2026-10-20

### Added
- **Voicing...** on KEYS: select a chord's notes to invert it up or down,
  spread it out, close it up, or **strum** it -- up or down -- and back.

## [1.193.0] — 2026-10-20

### Added
- **More scales** (Melodic Minor, Locrian, Phrygian Dominant, Double
  Harmonic, Hungarian Minor, Whole Tone, Diminished, Hirajoshi, Major
  Blues) and a **Custom** one -- pick its notes with **Notes...**.
- **Move parts**: change the key and the synth part and bass line move
  with it.
- **A key per section** on ARRANGE (right-click > Key).
- **Fold** on KEYS shows only the scale's notes.
- BASS notes snap to the key when **Snap to scale** is on; pad **Key Snap**
  follows the project's key.

## [1.192.0] — 2026-10-20

### Added
- **Melody...** on KEYS shapes the line -- **Rise**, **Fall**, **Arch**,
  **Dip** or a repeated **Motif** -- within a **Range** and largest
  **Leap**, can **end on the root**, can **answer its first half**
  (call and response), and writes a **counter-melody** under another
  pad's melody.

## [1.191.0] — 2026-10-20

### Added
- **Generate...** has 11 more styles (Jazz Hop, Golden Era, West Coast,
  Neo-Soul, Amapiano, Gqom, Kwaito, UK Garage, Jersey Club, Phonk, Baile
  Funk), **Clap / Rim** and **Perc** parts, **Density**, **Complexity** and
  **Variation**, a **fill** in the last bar, and **Continue bar 1** to carry
  your own first bar on.
- **Shift-click Randomize** to keep the steps on the beat.

## [1.190.0] — 2026-10-20

### Added
- **Groove...** on SEQ: take the feel of a loop -- this pattern, the
  selected pad's sample, or a MIDI file -- and pull your pattern's timing
  and accents toward it, a little or all the way.

## [1.189.0] — 2026-10-20

### Added
- **Swing per pad** (SEQ, beside Nudge) and **for the bass line** (BASS):
  a straight hat over swung drums. **Swing 8ths / 16ths / 32nds** picks
  what the swing moves.
- **Humanize** now moves timing as well as velocity on SEQ; KEYS and BASS
  get a **Humanize** too.

### Fixed
- The **Groove...** feels (now Straight, Nudge, Lean, Shuffle, Triplet,
  Lazy, Drunk) give the swing they say; the Swing slider reads in percent
  (50% = straight). MIDI Out sends swung steps on time.

## [1.188.0] — 2026-10-20

### Added
- **Record the synth part and the bass from a MIDI keyboard.** Arm
  **Record** and play: the synth's notes go into the KEYS synth part, notes
  on channel 4 into the bass line.
- **Step in** (KEYS and BASS): play a note and it goes in at the cursor,
  then the cursor moves on -- write a line one note at a time.

## [1.187.0] — 2026-10-20

### Added
- **More from Roll** (PADS > **Roll...**): **Latch** it on, **Triplets**,
  **Swing**, and a velocity that ramps up or down over a bar.
- With Roll on, **holding a pad on your MIDI controller rolls it** -- press
  harder (aftertouch) to play it louder.
- **Recording a roll** with Record armed puts it in the pattern as
  ratchets.

### Fixed
- Rolls keep steadier time.

## [1.186.0] — 2026-10-20

### Added
- **Recording options** (PADS > **Rec...**): how tightly hits snap to the
  steps (**Quantize strength** -- 0% keeps your timing), **Overdub** or
  **Replace**, and a **count-in when Play starts**.
- **Erase**: hold it and hit pads to clear their steps as the beat plays.

### Fixed
- A recorded hit played just ahead of the beat lands on that beat, not the
  step before.

## [1.185.0] — 2026-10-20

### Added
- **Bass and synth notes can play only some times round** -- 1:2, 2:4,
  Fill, First, Prev and the rest, as on SEQ. On BASS, right-click a note's
  Slide or Accent cell; on KEYS, pick it beside Chance for the selected
  notes.

## [1.184.0] — 2026-10-19

### Added
- **A lane under the SEQ grid.** Pick it at the right of the Edit row and
  drag to draw the selected pad's velocity, chance or a lock per step.
- **Paint** steps by dragging across a row; **shift-click** a range to copy
  just those steps; edit with the **arrow keys**, **Space**, **+ / -** and
  **Delete**.
- **More locks:** resonance, reverb send, and **Sticky** -- a step's locks
  carry on to the pad's next plain steps. A flam's gap per step.

## [1.183.0] — 2026-10-19

### Added
- **Deeper steps** on SEQ. In **Locks**, a step can play only some times
  round (**1:2**, **2:4**...), only with Fill held, only the first time, or
  after its row's last such step (**Play**); a little early or late
  (**Time**); backwards (**Rev**). Ratchets go to x8 and can ramp up or
  down. **< Shift**, **Shift >**, **Mirror** and **Invert** rework the
  selected pad's row.

## [1.182.0] — 2026-10-19

### Added
- **Triplet rows.** On SEQ, set the selected pad's row to **1/16T**,
  **1/8T** or **1/32** (beside **Row**): its steps play on that grid --
  triplet hats against straight drums, 32nd rolls.

## [1.181.0] — 2026-10-19

### Added
- **Meters.** A pattern can be 3/4, 5/4, 6/8 or 7/8 (SEQ > **Meter**):
  bank and pattern switches, ARRANGE sections and exports count its bars.
- **Heat** on SEQ colours each step by how hard it plays.

### Fixed
- Export Full Song uses the pattern each section picks.

## [1.180.0] — 2026-10-19

### Added
- **Polymeter.** Give a pad's row its own length on SEQ (**Row**) -- 3, 5,
  7 steps against the pattern's 16 -- and it loops on its own, drifting
  against the others and lining up again. Each row shows its own playhead.

## [1.179.1] — 2026-10-19

### Fixed
- The preset bar's **Delete** button shows properly again (it was squashed
  to "...").
- On SEQ, the **Bank A-D** buttons now sit on the Bars row, so **D** is no
  longer squashed.

## [1.179.0] — 2026-10-19

### Added
- **The bass and synth part can change with the pattern.** Turn on
  **Bass** or **Synth part** on SEQ's Pattern row and each pattern gets its
  own bass line or synth part.
- **Generate > 4 Bars** now fills patterns 1-4 of the bank you're on, so
  your other banks stay as they are.

### Fixed
- Playing a song again from the start now starts at its first section.

## [1.178.0] — 2026-10-19

### Added
- **16 patterns per bank.** On SEQ, **Pattern 1-16** switch the beat on
  the next bar (or beat) while the kit stays. **Duplicate** copies it to
  the next free one to make a variation; hold **Fill** for pattern 16.
  **Save... / Load...** keep patterns in your own library.
- **ARRANGE picks the pattern.** Right-click a section > **Pattern**.

## [1.177.0] — 2026-10-19

### Added
- **Longer parts.** The synth part on KEYS can be 16 or 32 bars, and the
  bass line 8 or 16 -- room for a whole verse.

## [1.176.0] — 2026-10-19

### Added
- **Patterns up to 4 bars.** On SEQ pick **Bars** (1-4) for the bank's
  pattern -- new bars start as copies of the ones you have -- and flip
  between them with **Bar 1-4** (or let **Follow** show the bar that's
  playing). **Hide empty** clears pads with no steps out of the grid.
- **Half time and double time.** **Speed** plays the same steps as 8ths or
  32nds, without rewriting anything.

## [1.175.0] — 2026-10-18

### Added
- **Find your sounds.** **Browse...** (next to the presets, and on the
  SYNTH tab) list your kits and synth sounds together: search them, give
  them categories and tags, star favourites. It opens where you left off.
- **A / B the synth.** Try a change on B and flip back to A to compare;
  **A > B** copies the sound across.
- **Undo for sounds.** Turning synth knobs, loading a synth preset or a kit
  can now be undone like everything else.

## [1.174.0] — 2026-10-18

### Added
- **Draw your own movement.** Draw a shape -- smooth curves or steps, from
  a 1/16 to 4 bars, looping or once -- and let it move a pad's pitch,
  filter, volume or pan (Mod page > Shape), or anything in the synth's mod
  matrix.
- **Shape Filter**, a new insert effect: a filter that opens and shuts in
  time with the song along a shape you draw -- rhythmic chops on a held
  sample.

## [1.173.0] — 2026-10-18

### Added
- **An EQ you can see.** Pick **EQ** in any insert slot -- a pad's, a bus's
  or the master's -- then **Edit EQ...**: drag the bands over a live
  picture of the sound, cut the lows or highs as steeply as you like, and
  make a band act only when that part of the sound gets loud.

## [1.172.0] — 2026-10-18

- SYNTH has a new bottom row: **Drift** makes each voice a little different,
  like an old analogue synth; a second filter (in series or side by side)
  with a graph of what the filters do; and new filter types -- Ladder,
  Diode, two Combs and a talking Vowel filter.
- SYNTH can hold **two sounds**: split across the keyboard or stacked on
  every note.
- SYNTH plays **MPE** controllers: each note bends, presses and slides on
  its own.

## [1.171.0] — 2026-10-18

### Added
- **Blend layers instead of switching them.** Right-click a Velocity
  layers or Key zones pad > Layers > **Blend the layers (morph)**: the
  layers crossfade by how hard you hit, by the **mod wheel** or
  **expression** while a note holds (soft strings swelling to loud), by an
  LFO, or at a fixed mix of two sounds.
- **Vary** on the Mod page: a little random pitch, pan, filter and start on
  every hit, so repeated hits don't sound identical -- the same every time
  you play from the start, and in Export WAV.

## [1.170.0] — 2026-10-18

### Added
- **Chop lanes.** Right-click a sliced pad > **Chop lanes...**: the
  sample with each chop as a column. Pick a lane -- Volume, Pan, Pitch,
  Reverse, Stutter, Filter, Delay or Reverb -- and drag across the chops
  to paint a value on each. **Random** fills a lane with musical values,
  **Repeat** copies the first few chops over the rest, **Clear** resets
  it. What you paint stays with the chop wherever it plays.
- **Stutter** on a pad: its start played 2 to 8 times in the same length.
- **A delay send.** A shared delay, a dotted 1/8 at your tempo bouncing
  left and right -- each pad sends to it like the reverb.
- **Two new filters**: **Low-Pass 24**, a steeper low-pass, and **Comb**,
  which rings at the cutoff's note.

## [1.169.0] — 2026-10-18

### Added
- **Key zones.** One instrument across the keyboard: a pad's Layers can
  spread several pads over the notes, each playing from its own root.
  Kit > Import > **Folder as one instrument** sets it up from file names.
- **Release samples.** A pad can play another pad when its note is let
  go -- a key-off thump, a string's release -- quieter the longer it was
  held. SEQ steps with a length let go at their end too.
- **The PERFORM tab.** Four macros, each moving up to eight controls,
  and an XY pad that plays two of them.
- **Follow** on the Mod page: a pad's volume or filter moved by another
  sound's level -- a gate or a duck.
- **Drum synth.** Right-click a pad > **Drum synth...**: a kick, 808,
  snare, hats, clap, rim, tom or cowbell, shaped with five knobs.

## [1.168.0] — 2026-10-16

### Added
- **< and > on a pad.** Hover a loaded pad and arrows appear on its
  edges: they load the previous / next sound in the same folder, keeping
  the pad's settings -- the quickest way to find the right kick with the
  beat playing. Also in the pad's right-click menu.
- **Drag straight into your DAW.** New grips beside **Export WAV** (the
  beat as audio), **Export Full Song**, the Sample Editor's **More** (the
  slices as MIDI) and **Grab** (the last few seconds). Everything you drag
  out -- these, a pad, a pattern -- is now kept in **Music > Boom Bap Drag
  Out** (your DAW keeps finding it) and named with the tempo and key.
- **Crush modes.** A menu beside the Bitcrush knobs gives a pad the sound
  of an old sampler's converter: **Gritty** 12-bit 26 kHz, **Warm** 12-bit
  40 kHz, **Crunchy** 8-bit 22 kHz, **Lo-fi** 8-bit 11 kHz, **Soft** 16-bit
  32 kHz -- or **Raw**, the knobs as before.
- **Stretch modes.** A menu beside Time-Stretch: **Clean** as before, or
  the old samplers' stretch -- **Tight** or **Loose** for a warble, or
  **Buzz** for the robotic jungle stretch.
- **To Pads** on the SYNTH tab (and the bass's Edit sound): play your
  sound into empty pads -- one note, three velocities as a velocity group,
  or one pad per octave -- to chop and sequence like any sample.

### Fixed
- **Tempo detection** read many boom bap loops at the wrong tempo (90 as
  120, or double time). It now finds the beat itself; the deck's x2 and
  1/2 buttons are still there for anything outside 70-140 BPM.
- **Key detection** read low notes wrongly, so loops with an 808 could
  show the wrong key (an A minor record as C# minor or E minor). It now
  listens to the bass line for the key's root. It's still an estimate --
  check it by ear on anything unusual.
- **A pad's Time-Stretch** came back off when you reopened a project,
  switched banks or loaded a kit. It's now kept.

## [1.167.1] — 2026-10-03

### Fixed
- **SYNTH: turning on Arp, or picking a Chord type, could crash the
  plugin** (since 1.161.0), and the **CHORD** list showed effect names
  instead of chords. Both now work.

## [1.167.0] — 2026-10-01

### Added
- **DISCOVER: folders.** The watch folder's subfolders show in the Local
  Files list -- double-click one to open it, **..** goes back up, as deep
  as your folders go. **Search** and **Favorites** look through every
  folder at once and show where each clip is; **Shuffle** picks from the
  folder you're in and the folders inside it.

## [1.166.0] — 2026-10-01

### Changed
- **New pictures in every guide**, and the guides brought up to date with
  the plugin as it is now: the SYNTH tab, the KEYS synth part, the rebuilt
  BASS tab, the MIXER's buses and routing, the drum groove, Grab, the
  arrangement's view controls, and more. The website shows all ten tabs.

### Fixed
- **Panic** now silences the SYNTH and the bass synth too (it stopped
  only the pads and the bass sample before).
- The **expanded Sample Editor** no longer lets the pads and sound
  controls underneath show through around its buttons.
- **Standalone:** it could be taken for a DAW that's stopped -- the
  toolbar's **Tap**, **BPM** and **Click** could disappear or flicker, and a
  pattern could stay still when you pressed **Play**. The Standalone now
  always keeps its own time, at the toolbar's tempo.
- Effect knobs in **Master FX** and a pad's **Edit Knobs...** show two
  decimals instead of a number cut off in the box.

## [1.165.0] — 2026-10-01

### Changed
- **Export WAV and Export Full Song are the whole mix as you hear it.**
  Each pad's insert effects, reverb send and Duck, Bus A and Bus B, the
  master rack, the Master fader and the safety limiter are all in the
  file now (before, it was the dry pads, bass and synth). A pattern's
  effect tails wrap round to its start, so the loop is seamless; a song's
  last notes and tails ring out at the end.
- A muted pad marked Duck Source still ducks the others in an export, as
  it does when playing.

## [1.164.0] — 2026-10-01

### Added
- **MIXER: Bus A and Bus B.** Route any source -- a pad, the Bass, the
  Synth, a deck -- to a group bus with its own three effects, pan, volume
  and mute. **Routing...** shows every source against Master, Bus A and
  Bus B; click to send it.
- **Duck** on the Bass, Synth and Turntable strips: dips them when the
  duck-source pad plays -- the 808 making room for the kick.

## [1.163.0] — 2026-10-01

### Added
- **Grab**, next to Rec: it's always listening, and puts the last 10, 20 or
  30 seconds onto the selected pad -- of what the plugin has been playing
  (resample your jam in one click) or of your audio input. Right-click for
  the length, the source and the captures folder.

### Changed
- **Key Pads** now plays the pads from your computer keyboard on every tab
  except TURNTABLE, not just PADS.

## [1.162.0] — 2026-10-01

### Added
- **SEQ: drum groove.** A new **Edit** row: **Accent** (louder), **Ratchet**
  (2-4 hits inside a step), **Flam** (a soft grace hit just before) and
  **Locks** (a step's own pan, filter and start). The steps show their
  marks: A, x2-x4, f, *.
- **Nudge**: play a pad a little late, up to half a 16th, for that laid-back
  feel. Each pad its own, saved with the kit.
- All of it is saved with your patterns and banks, copied and pasted, and
  in Export WAV.

## [1.161.0] — 2026-09-30

### Added
- **SYNTH: an arpeggiator** (Up, Down, Up-Down, Random, As played; 1/4 to
  1/32 and triplets; 1-4 octaves; gate), in time with the song -- and
  free-running at the tempo when it's stopped.
- **SYNTH: Chord** -- every note becomes a chord (Major, Minor, 7ths, Sus,
  Power, Octave).
- Two presets that use them: **Arp Bells** and **Chord Stab**.
- Both work from the keyboard, MIDI, the KEYS synth part, and in exports.

## [1.160.0] — 2026-09-30

### Added
- **KEYS: a synth part.** A piano roll for the SYNTH -- chords and
  melodies, 1 to 8 bars, notes on any grid from 1/4 to 1/32 and triplets,
  looping with the transport. Draw, select, move, copy, resize and erase
  notes; a velocity lane; the selected notes' note, length, velocity and
  chance; Quantize; Undo and Redo; Ctrl+D to repeat a phrase.
- **Chords...** writes a progression into the synth part (one or two
  chords a bar, or stabs on every beat; triads or sevenths).
- MIDI import and export (and drag-out) for the synth part.
- Export WAV includes the synth part.

### Changed
- KEYS has a **Synth part / Pad melody** switch; the pad editor is as
  before under Pad melody.

## [1.159.1] — 2026-09-30

### Fixed
- **Export WAV now includes the bass** -- the synth bass or your bass
  sample, with its slides, accents and lengths, its volume and pan, and
  mute/solo as in the mixer. Exports never had the bass before. Exporting
  an arrangement plays the bass line straight through the whole song.

## [1.159.0] — 2026-09-30

### Changed
- **The BASS tab, rebuilt.** It says what it is -- one bass line, one note
  at a time, notes can slide into each other -- and it plays straight away:
  - **Sound: Synth or Sample.** Synth is a bass synth with presets (808,
    Distorted 808, Sub Bass, Reese, Acid, Fat Bass, Pluck Bass, Wobble
    Bass) and six big knobs: Tone, Punch, Drive, Length, Glide, Sub. **Edit
    sound...** opens every synth control. Sample is your own bass sound, as
    before.
  - **Draw the line in a piano roll**: click to add a note (it holds until
    the next one), drag to move it or set its length, right-click to remove.
    Notes in the KEYS tab's key are shaded.
  - **Slide, Accent and Velocity** lanes under it -- no more hidden
    Shift+scroll for a step's note.
  - **1 to 4 bars**, **Octave -/+**, **Clear**, and **Generate...** (now
    across every bar, in your key).
  - The keyboard plays the bass while the tab is open.
- Your older projects keep their bass line and their bass sample.

## [1.158.1] — 2026-09-30

### Changed
- **SYNTH presets**: 10 more (Dusty Rhodes, Soul Stab, Music Box, G-Funk
  Whine, Whistle Lead, Distorted 808, Choir Pad, Sweep Pad, String Machine,
  Fat Bass), and the list is now Init, then A to Z.

## [1.158.0] — 2026-09-30

### Added
- **SYNTH tab: a synthesiser to play.** Three oscillators (sine, triangle,
  saw, pulse, noise, or a wavetable), up to 7 stacked voices with detune
  and width, a sub, FM, a filter with drive, three envelopes, two LFOs, a
  mod matrix, poly / mono / legato with glide, three insert effects, and 16
  presets (Warm Keys, Soft Pad, Saw Lead, Pluck, Bell, 808, Reese, Acid and
  more). Save your own sounds as presets.
- **Wavetables from your own sounds.** Set an oscillator to Wavetable and
  load (or drop) any audio file: its first seconds become the table.
- **Play it** with the keyboard at the bottom (it switches to Synth while
  the tab is open), or on **MIDI channel 5** from your DAW or controller.
- **Synth strip in the MIXER.**

## [1.157.0] — 2026-09-30

### Changed
- **KEYS fills the screen.** The piano roll now stretches across the whole
  panel, and at the left end of the new **Zoom** every row fits; slide it
  for taller rows. Beat numbers run along the top.
- **Draw, Select and Erase tools.** Drag notes to move them (hold Alt to
  copy), drag a box to select several, erase by clicking or dragging over
  them. Double-click or right-click a note to remove it; a single click
  now selects it. Delete, the arrow keys (transpose, move) and Ctrl+A work
  on the selection.
- **Key and Scale.** Pick a key and a scale (Major, Minor, Dorian,
  Pentatonic, Blues and more): its rows are shaded so you stay in key, and
  **Snap to scale** keeps new and moved notes on it. Saved with your
  project.
- **Velocity lane** under the grid: drag the bars to set how hard each
  note plays.
- **Selected note** row: change the note, length, velocity and chance of
  the selected notes.

## [1.156.0] — 2026-09-30

### Added
- **Send a pad to deck 2.** A pad's menu now has **Send to deck 2** and
  **Send to deck 2 as it sounds** next to deck 1's two; the two-deck view
  comes up by itself.

### Changed
- **"As it sounds" prints the pad's insert effects** too -- reverb, delay,
  saturation and the rest, each at its own mix, with the tail kept.
- **Saved loops are saved with your project.** SHIFT + HOT CUE's loops on
  the controller come back when you reopen it, like hot cues; a new record
  on the deck starts with none.
- The controller's messages on screen (which deck it plays, what BROWSE
  and LOAD are doing) can be translated.

## [1.155.0] — 2026-09-30

### Changed
- **Nearly all the plugin's text can now be translated.** The words the
  first round missed -- Play, Record, Undo/Redo, the FX switches (Reverse,
  Bitcrush, Key Snap...), the filter and LFO lists, the Convert tab's
  choices, and messages built from pieces ("Editing pad 3", "Downloading
  40 of 250 MB") -- go through the Language menu too. The template for
  translators now has about 950 lines. See
  [Languages, and translating the plugin](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/translating.md).

## [1.154.0] — 2026-09-30

### Added
- **DJ controllers light up in a DAW too.** Your controller's buttons now
  light the same way inside a DAW as in the Standalone, once you've opened
  the plugin's window. The Dixon MID34's built-in layout is picked
  automatically in a DAW as well, when it's plugged in. See
  [The controller's lights](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/midi/dj-controller.md#the-controllers-lights).

## [1.153.0] — 2026-09-30

### Fixed
- **Work sometimes wasn't there next time.** The Standalone used to keep
  your session only when you closed it normally, so a crash, Task Manager,
  a forced restart or a power cut lost everything since you opened it. It
  now also saves every 30 seconds while you work. See
  [Your work is saved as you go](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/saving-and-standalone.md#your-work-is-saved-as-you-go).
- Opening the Standalone a second time while it's already open now says
  so: the two share one settings file, and whichever closes last used to
  quietly win.

## [1.152.0] — 2026-09-30

### Added
- **Crash reports, only if you want to send them.** If the Standalone
  ever closes unexpectedly, it saves a short report on your computer (no
  recordings, files or settings, and no user name). Next time it asks
  whether to send it: **Send report...** opens a GitHub issue in your
  browser with the report filled in, for you to read and submit. Nothing
  is ever sent by itself, and **Don't ask again** stops the question. See
  [If the Standalone closes unexpectedly](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/saving-and-standalone.md#if-the-standalone-closes-unexpectedly).

## [1.151.0] — 2026-09-29

### Added
- **Chop a pad again.** Every pad can now go back onto the deck: right-click
  it and choose **Send to the deck, to chop again** (the slice as it is) or
  **Send to the deck as it sounds** (with its pitch, speed, reverse, filter,
  envelope and LFO printed in). It lands on deck 1, the TURNTABLE tab
  opens, and Deck Chop slices it into more pads -- only empty ones, so
  nothing you've made is overwritten. Deck to pads to deck, as many times
  as you like. See
  [Chop a pad again](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/turntable/turntable-tab.md#chop-a-pad-again).
- **A loading screen.** While samples, a kit or a record are loading -- a
  project opening, a big kit, a long video on the deck -- the window dims
  slightly and says **Loading...** with how many are left, so it's clear
  why pads are still empty or clicks aren't doing anything yet. It only
  appears if loading takes more than a moment, and goes as soon as it's done.

## [1.150.0] — 2026-09-29

### Added
- **Languages.** The plugin can now be shown in other languages: press
  **Language** in the banner and pick one. It ships in English; a
  language is a text file anyone can write, and **Make a template for
  translators** in the same menu gives you a file with every piece of
  text (about 700) to translate. **Pseudo** is a test language that shows
  what's translatable (in brackets) and what still isn't. See
  [Languages, and translating the plugin](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/translating.md).
  Some text built from pieces (like "Cue 3 at 12.50s") stays English for
  now.

## [1.149.0] — 2026-09-29

### Added
- **A light theme.** Press **Light** in the banner (next to Smaller / Mid /
  Full Screen) to switch the whole plugin to warm off-whites with dark
  text, and **Dark** to go back. Every open window switches at once, and
  the plugin remembers your choice. See
  [Banner strip](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/toolbar/toolbar-and-presets.md#banner-strip-top-next-to-the-logo).

### Fixed
- The numbers on set hot cues, the running scratch pattern, switched-on
  stems and the Convert button are easier to read: their gold is a shade
  deeper, so the white text on it stands out properly.
- The toolbar's pad name, Swing, Volume and Pan labels now use the
  plugin's own text colour instead of plain white.

## [1.148.0] — 2026-09-29

### Added
- **Automate a pad's LFO depth in your DAW.** Every pad now has a **Pad N
  LFO Depth** parameter, so you can draw a filter sweep, a tremolo or a
  vibrato that grows over a section. The Mod page's Depth knob follows it.
  See [The Mod page](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/dsp-controls/dsp-controls.md#the-mod-page).
- **Grain shapes.** The Grain page's new **Shape** choice gives grains a
  Smooth (as before), Flat, Sharp or Swell envelope -- from soft washes to
  plucked, rhythmic clouds.

### Changed
- On a granular pad, a pitch LFO or the Pitch Envelope now bends every
  grain while it plays, not only the grains that start afterwards: vibrato
  and pitch drops sound on the whole cloud. Granular pads without pitch
  modulation sound exactly as before.

### Fixed
- A pad with **Voices** at 2 or more now shows as playing while an earlier
  hit still rings, not only while its latest hit sounds.

## [1.147.0] — 2026-09-29

### Added
- **True stems.** The TURNTABLE tab's new **Stems** section splits the
  record on a deck into its vocals, drums, bass and other, and lets you
  switch each on and off (Shift+click plays one on its own). The
  separator is a one-time download (about 250 MB) and runs on your
  computer -- no account, no key, nothing uploaded. A record is split once
  and kept, so its stems are ready the next time you load it. See
  [Stems](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/turntable/turntable-tab.md#stems).
- On the Dixon MID34, the **STEMS** pads work the real stems once a record
  has them: the top row switches vocals, drums, bass and other on and off,
  the bottom row plays one on its own.
- **SHIFT + HOT CUE: saved loops.** An empty pad saves the running loop (or
  a loop from where the record is); a lit pad plays it again from its
  start; SHIFT + pad clears it.
- **SHIFT + FX ON: a second page of effects** -- reverb, vinyl noise,
  wow/flutter and motor ramp on or off, a low-pass or high-pass filter
  while you hold the pad, Slip, and Censor.
- **SHIFT + SAMPLER: tempo adjust.** While SAMPLER blinks, the jog changes
  the deck's tempo instead of moving the record.

### Fixed
- **A controller that goes quiet.** The Standalone now keeps a short log of
  what it did with your controller
  (`%APPDATA%\Boom Bap Producer Pads\controller-log.txt`), and the guide
  explains the usual cause -- Windows powering the USB port down -- and how
  to stop it. See
  [If something doesn't work](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/midi/dj-controller.md#if-something-doesnt-work).

## [1.146.0] — 2026-09-29

### Added
- **The MID34 plays both decks.** **DECK A/B** switches the jog, CUE, PLAY,
  SYNC and the pads between deck 1 and deck 2 (it lights for deck 2, and
  deck 2 comes on screen).
- **Browse and load from the controller.** Turn **BROWSE** to move through
  the sample browser; **LOAD** opens a folder, or loads the file onto the
  selected pad (PADS tab) or the controller's deck (TURNTABLE tab), with a
  note showing the file you're on. See
  [Browsing from the controller](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/midi/dj-controller.md#browsing-from-the-controller).
- **Jog nudge.** On a controller with a touch-sensitive jog, turning the
  jog's edge while a record plays speeds it up or slows it down for a
  moment -- to line a beat up by hand.

## [1.145.0] — 2026-09-29

### Added
- **The Dixon MID34's side buttons do their real jobs.** They no longer
  play samples: SAMPLER, HOT CUE, LOOP, STEMS, FX ON and SCRATCH choose what
  the 8 performance pads do -- play pads, hot cues, loops and beat jumps,
  switch the record's bass/mids/highs on and off, brake/spinback/censor/
  stutter, or scratch patterns -- SYNC syncs deck 1, and SHIFT gives the
  second jobs printed under the buttons (roll, beat jump, slip, pitch
  reset, deleting a hot cue, pads 9-16, and fast search on the jog). The
  mode button and the pads that do something light up. See
  [Pad modes](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/midi/dj-controller.md#pad-modes-dixon-mid34).
- A learned controller can teach its own Shift and mode buttons too: the
  controller window lists them after the pads.

## [1.144.0] — 2026-09-29

### Added
- **The Dixon MID34 works straight away.** Plug it in and open the
  Standalone: the plugin switches it on by itself and knows its layout --
  the jog scratches deck 1 (touch the top to grab the record), Play and
  Cue work deck 1, the side faders and knobs are each deck's volume and
  filter, the crossfader works, and the pads and side buttons play pads
  1-16. No teaching needed. Your own saved controller still wins.
- **Your controller's lights come on.** The plugin lights its buttons the
  way DJ apps do: a quick flash when it connects, then Play lit while its
  deck plays, Cue and Sync while the deck has a record, and pads while
  they hold a sound. They go off when you close the plugin.
- The controller window's Heard line now says which device a message came
  from, and if nothing arrives it suggests unplugging the controller and
  plugging it back in -- some controllers go quiet after the computer
  sleeps. The Standalone picks a replugged controller up again by itself.
- **Delete** in the controller window removes a saved controller (to the
  Recycle Bin).

## [1.143.0] — 2026-09-28

### Added
- **Switch your DJ controller on from the controller window.** The window
  now lists your MIDI devices at the top: tick your controller and the
  Standalone listens to it (and remembers it). Before, this was hidden
  under Options > Audio/MIDI Settings, so the controller seemed to do
  nothing. If another program has the controller open, the window says
  so.
- **See what the plugin hears.** A "Heard" line shows the last message
  your controller sent, so you know it's connected before you teach it
  anything.
- A **DJ Controller** button at the top of the TURNTABLE tab opens the
  same window, where you'd look for it.

## [1.142.0] — 2026-09-28

### Added
- **Use your DJ controller.** The new **Controller** button in the toolbar
  teaches the plugin a DJ controller: move each control when it asks, and
  the jog wheels scratch the decks, Play/Cue/Sync, pitch, volume, EQ and
  filter work each deck, the crossfader moves between them, and the
  performance pads play pads 1-16. It works out on its own how your jog
  wheels count, tells the two decks apart, and uses extra-smooth faders
  when your controller has them. **Measure a jog turn** makes one turn of
  your jog wheel move the record like one turn of a real record. Save your
  controller by name and it's there next time, in the Standalone and in
  your DAW. See
  [Using a DJ controller](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/midi/dj-controller.md).

## [1.141.1] — 2026-09-28

### Fixed
- **Dropping a file now does what you'd expect wherever you drop it.**
  Dropped on the DISCOVER crate, the Sample Editor or a page with nothing
  to take it (SEQ, MIXER, STEMS...), an MP3 or video used to seem refused:
  it was quietly used to set the project tempo instead. Now the crate adds
  it, the Sample Editor loads it onto its pad, and anywhere else a menu
  asks what you want: load it onto a pad, send it to the deck, add it to
  the crate, or match the project tempo to it. See
  [Dropping files anywhere](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/pads/pad-grid-and-browser.md#dropping-files-anywhere).
- **More file types load**: M4B audiobooks, M4R ringtones, MKA and raw AAC
  audio, and 3G2, ASF and camcorder video (MTS, M2TS, TS). MP3, WMA and WMV
  files the older Windows reader can't open get a second try with Windows'
  newer one.

## [1.141.0] — 2026-09-28

### Added
- **Key Pads**: play the pads from your computer keyboard (1234 / QWER /
  ASDF / ZXCV, laid out like the grid; Shift plays softer). Turn it on
  next to Hardware Layout. See
  [Pad grid](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/pads/pad-grid-and-browser.md#the-pad-grid).
- **Screen readers and keyboard**: every pad, knob, fader and dropdown
  now has a name a screen reader can say ("Pad 3: Kick", "Cutoff", "Pad 3
  volume") instead of just "slider". Tab reaches the pads; Space or
  Return plays the focused pad and Shift+F10 opens its menu.

## [1.140.0] — 2026-09-28

### Added
- **Record into a pad**: **Rec** in the Sample Editor records your audio
  input straight onto the selected pad. It waits for sound and starts the
  moment it comes in (or right-click → **Start straight away**), and
  **Stop** saves the take as a WAV in Music\Boom Bap Recordings and loads
  it onto the pad. In the Standalone, choose an input in the audio
  settings; in a DAW, send audio to the plugin's new **sidechain input**
  (off until you use it, so existing projects don't change). See
  [Sample editor → Recording into a pad](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/sample-editor/sample-editor.md#recording-into-a-pad).

## [1.139.0] — 2026-09-28

### Added
- **Manage your clips in DISCOVER**: **Favorite** (a gold star, and a
  **Favorites** filter), **Rename...** and **Delete...** now act on the
  actual file. Rename keeps pads and decks in this project pointing at
  the new name; Delete moves the file to the Recycle Bin after asking, so
  you can get it back. Right-click a clip for everything you can do with
  it, including Show in Explorer. The crate can also be sorted
  **Newest** first. See
  [DISCOVER → Local Files](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/discover/discover-tab.md#local-files).

### Fixed
- **Deck Chop: clear the last record's chops.** Putting a new record on
  the deck left the old record's chops on their pads, and Clear couldn't
  reach them, so the bank stayed full. Now the lane says how many are
  left, the mini pad grid outlines them in gold, and **Clear** removes
  them in one step (Ctrl+Z brings them back). Right-click any pad in the
  mini grid to clear just that one.

## [1.138.1] — 2026-09-28

### Fixed
- **Videos no longer slow everything down.** Clicking a file in DISCOVER
  (or previewing one in the sample browser) used to read the whole file
  into memory before you heard anything, up to 20 minutes of a video's
  sound. Clicking through a few long videos queued one full read each, so
  memory filled up and **Load to Pad** or **Send to Deck** had to wait
  behind all of them. Previews now start straight away and only read a
  moment ahead, and loads never wait for previews.
- **The DISCOVER video preview shows the picture** for MP4, MOV and MKV
  videos. Before, almost every video said "Windows can't show this video's
  picture here (Unsupported stream)" and played only its sound.
- **A load that can't work now says so.** If a video's sound can't be
  decoded (or it has none), Load to Pad, Send to Deck and dropping it on a
  pad used to do nothing at all; now a message explains why. The same goes
  for a video that loads but is completely silent, such as a screen or
  webcam recording made without a microphone.
- **Load to Pad and Send to Deck show their progress** in DISCOVER
  ("Loading ... onto pad 1", "Sent ... to the deck"), and Send to Deck
  switches to the deck once the record is actually on it.
- Windows' file properties (Properties > Details) show the right version
  again. They had said 1.42.1 since August.

## [1.138.0] — 2026-09-28

### Added
- **Granular mode**: play a pad as a cloud of tiny overlapping grains of
  its sample, for textures, pads, drones and frozen moments. Find it on
  the new **Grain** page of the pad controls: turn on **Granular**, then
  shape it with Size, Density, Position, **Scan** (0 freezes the sound on
  one moment), Jitter, Pitch spread and Stereo. It works live, on the
  keyboard, and in Export WAV / Export Full Song. See
  [DSP controls → The Grain page](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/dsp-controls/dsp-controls.md#the-grain-page).

### Changed
- The pad controls' top buttons are now **Sound | Mod | Grain | Faders |
  Expand**. "Mixer Strips" is now called **Faders**; it does the same as
  before.

## [1.137.0] — 2026-09-27

### Changed
- Tidier spacing everywhere: every tab now uses the same gaps between
  controls and between sections, so the layout reads more evenly and a
  little more fits in the pad controls.

## [1.136.0] — 2026-09-27

### Added
- **Chop into a fresh bank**: slice a sample, or auto-chop a record, onto
  the next empty bank instead of the one you're in. Your current kit stays
  as it is and the plugin switches to the new bank. Find it under
  **More > Slice into the next empty bank** in the Sample Editor, and
  **Auto... > Into the next empty bank** in Deck Chop. Undo takes it back.

### Changed
- The Sample Editor's **MIDI** button is now **More**, holding "Save slices
  as MIDI..." and the new bank option.

### Fixed
- Clicking a bank (A-D) while the song is stopped now switches straight
  away. It used to wait until you pressed Play.

## [1.135.0] — 2026-09-27

### Added
- **Voices** on the Mod page: let a pad's earlier hits ring out when you
  hit it again. Use it for long cymbals and 808s, overlapping rolls, or
  chords on the KEYS tab from one pad. See
  [DSP controls → The Mod page](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/dsp-controls/dsp-controls.md#the-mod-page).

### Changed
- Hitting a pad again no longer clicks: the previous hit now fades out in a
  few milliseconds instead of stopping dead.
- **Export WAV** and **Export Full Song** now sound exactly like playback:
  choke groups, Mono mode and a pad cutting itself off all happen in the
  export too. Before, every hit in an export rang to its end.

### Fixed
- On the KEYS tab, letting go of one key no longer cuts off another key
  you're still holding.

## [1.134.0] — 2026-09-27

### Added
- **Layers**: make a pad play one of several pads each time it's hit, so
  repeated drums don't sound machine-gunned.
  - **Velocity layers:** soft hits play one sound, hard hits another.
  - **Round robin:** each hit plays the next sound in turn.
  - **Random:** a different sound each hit.

  Right-click a pad > **Layers**. The pads you group stay normal pads with
  their own settings. See
  [Pad grid → Layers](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/pads/pad-grid-and-browser.md#the-pad-grid).
- SoundFont, SFZ and DecentSampler kits with velocity layers or round
  robin now import as Layers, and **Kit > Export** writes your Layers back
  out.

### Changed
- The **Groove** presets next to Swing are now named for their swing
  amount: Swing 54%, 58%, 62% and 66%. The amounts are the same as before.

## [1.133.0] — 2026-09-27

### Changed
- **A cleaner look**, still dark:
  - calmer charcoal greys with one warm accent colour;
  - flat knobs, buttons and pads, with no shine or glow;
  - simpler tabs, where the active one is underlined;
  - a new built-in font (Roboto) that's easier to read at small sizes and
    looks the same on every computer.

### Fixed
- The window's resize corner now sits in the bottom-right corner at every
  window size. At smaller sizes it used to appear in the middle of the
  pads.
- The piano roll's hint text no longer shows garbled characters.

## [1.132.0] — 2026-09-27

### Added
- **Filter types**: next to Cutoff and Res you can now pick **Low-Pass**
  (as before), **High-Pass** (thin a sample out), **Band-Pass** (the
  telephone/radio sound) or **Notch**.
- A **Mod** page in the pad controls (press **Mod** at the top of the
  panel):
  - an **LFO** that wobbles the pitch (vibrato), filter (wah), volume
    (tremolo) or pan, free or locked to the tempo;
  - a **pitch envelope** for that punchy "thump" on kicks and toms;
  - **velocity** response, so softer hits are darker or start later into
    the sound;
  - **Ping-Pong** loops, and **X-Fade** to smooth a loop point that
    clicks.

  These are saved with your project, bank kits and presets. See
  [DSP controls → The Mod page](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/dsp-controls/dsp-controls.md#the-mod-page).

## [1.131.0] — 2026-09-27

### Added
- **Perform** on the TURNTABLE tab (scroll down the controls): scratch
  patterns with real fader cuts -- **Transform**, **Crab**, **Flare**,
  **Orbit**, **Tear** and **Stab** -- played in time with your project and
  back where they started; **Brake** and **Spinback**; **Censor** (hold to
  play backwards); **Slip** (scratch without losing your place); **8 hot
  cues** per deck; and **jump** back or forward by beats or bars. See
  [TURNTABLE tab → Perform](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/turntable/turntable-tab.md#perform).
- A **crossfader** between the two decks (2 Decks mode), with Dipless,
  Smooth and Scratch curves and Reverse. Right-click it to put it on a
  real fader with MIDI Learn.

## [1.130.0] — 2026-09-27

### Added
- **Slice** row in the Sample Editor: pick a mode and press Slice.
  **Equal**, **Transients** (with a sensitivity slider: just the big hits,
  or every ghost note too), **Beat grid** (a bar, half bar, beat, 1/8 or
  1/16, following the loop's real hits), **Find chops** (picks the best
  phrase starts for you) and **Random**. Slice 1 stays on the pad, the
  rest go on the pads after it, and Undo reverts. **MIDI** saves the
  slices as a MIDI file that replays the loop from the pads. See
  [Sample editor → Slice](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/sample-editor/sample-editor.md#slice).
- **Auto...** on the TURNTABLE tab's Deck Chop lane: chop a whole record
  in one go -- every hit, every bar or beat, the strongest phrases, or at
  random.
- Slices and chops no longer click where they were cut, even through a
  held note, and every cut sits just before its hit so no attack is lost.

### Fixed
- Chopping from a pad near the end of the grid could put slices on pads
  you couldn't see. They now stop at the last pad, and Slice tells you
  how many didn't fit.
- Kits brought in with **Kit > Import** now get their tempo and key
  detected, like any loaded sample.

## [1.129.0] — 2026-09-27

### Added
- **Kit...** button on the PADS tab: take a bank's kit anywhere, or bring
  one in. **Export** as a SoundFont (DirectWave, FL Studio's Fruity
  SoundFont Player, Kontakt), SFZ, a DecentSampler preset, one WAV with a
  slice marker per pad (Slicex, Fruity Slicer), or a complete **FL Studio
  pack** folder (one-shots for FPC, the SoundFont, the sliced WAV, the
  pattern as MIDI, and a how-to). **Import** SoundFonts, SFZ kits,
  DecentSampler presets, WAVs with slice markers, or a folder of samples
  -- each sound on its own pad, and Undo brings your previous kit back.
  See [Kit import & export](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/pads/kit-import-export.md).

### Changed
- **Export SFZ** now keeps each pad's tuning, Play To End / Loop, and
  choke groups.

## [1.128.0] — 2026-09-27

### Added
- **Use videos as samples.** In DISCOVER's Local Files, a video's
  soundtrack now loads onto a pad (Load to Pad, Send to Empty Pad,
  double-click) just like an audio file -- chop a music video, a live
  clip or a phone recording. Videos also load on the turntable deck and
  anywhere else you can drop a sample. Works with whatever Windows itself
  can play: MP4 and MOV from phones and cameras, WMV, and MKV/AVI with
  common codecs. M4A and AAC audio files work too.
- **Send to Deck** in Local Files: puts the selected file (audio or video)
  on the turntable and jumps to the TURNTABLE tab, ready to scratch or
  chop with Deck Chop.
- **Convert** tab in DISCOVER: turn audio files and videos -- one file or
  whole folders, subfolders included -- into WAV, AIFF, FLAC or OGG, with
  your choice of sample rate, bit depth, mono/stereo, normalizing and
  silence trimming. It runs in the background while you keep working,
  never overwrites anything, and **Watch Output Folder** shows the
  results in Local Files. See
  [DISCOVER tab → Convert](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/discover/discover-tab.md#convert).
- In Local Files, the arrow keys now audition the next/previous file.

### Changed
- Pads and the deck load up to the first 20 minutes of a very long file
  (a whole film would need gigabytes of memory). Convert it first to keep
  all of it.
- Saving a preset or sharing a kit with a video on a pad now stores just
  its soundtrack as a WAV, not the whole video.

## [1.127.0] — 2026-09-24

### Added
- **Deck Chop** on the TURNTABLE tab: put a record on the deck, play it,
  and hit **Chop** (or press **C**) on the beat -- every chop lands on a
  pad straight away, ready to play. The chops show as numbered markers on
  the record's waveform (the number is the pad), and moving a marker
  re-cuts its pad on the spot. Tap an empty pad in the lane's mini pad
  grid to chop onto that exact pad. Also: **Gate**, beat-grid **Snap**,
  **1/2** / **x2** to fix a record whose tempo was read as double or half
  time, **Offset** for by-ear timing, **Tap Pads** (chop from the PADS tab
  or your MIDI controller), **Stretch** to your project tempo, and
  **Export** every chop as audio files plus a MIDI file. See
  [TURNTABLE tab → Deck Chop](https://github.com/edensfrequency/boom-bap-producer-pads/blob/main/docs/usage/modules/turntable/turntable-tab.md#deck-chop).

### Fixed
- After restarting on a 48kHz audio device, the turntable (and banks
  B-D) could play noticeably fast, and trimmed or chopped pads could
  start in slightly the wrong place after reopening a project. All of it
  now stays exactly right whatever your sample rate.
- Projects with several pads cut from the same file load faster and use
  much less memory.

## [1.126.0] — 2026-09-06

### Fixed
- The MIXER tab now shows strips for every pad in the active bank's
  grid, not just the first 16 -- closes the limitation from v1.125.0.

## [1.125.0] — 2026-09-06

### Added
- Each bank can now have its own pad grid size -- pick 4x4, 5x5, 6x6,
  7x7, or 8x8 (16 to 64 pads) from the new "Grid Size" dropdown next to
  Bank A/B/C/D on the PADS tab. The pads themselves get smaller to fit a
  bigger grid -- the window stays the same size.

### Fixed
- Fixed a bug that would have silently misdirected some MIDI-learned
  knob mappings when this update installed -- caught and fixed before
  release, existing mappings are unaffected.

### Known limitation
- Dedicated per-pad audio outputs (for routing a pad to its own DAW
  channel) are only available for pads 1-16 regardless of grid size.

## [1.124.0] — 2026-09-06

### Fixed
- You can now switch Bank A/B/C/D directly from the PADS tab, right under
  the grid -- previously only reachable from the SEQ tab. 4 banks x 16
  pads = 64 pads total were always there, just hard to find.

## [1.123.0] — 2026-09-06

### Fixed
- The top row of tabs (PADS, STEMS, TURNTABLE, KEYS, SEQ, DISCOVER,
  ARRANGE, BASS, MIXER) could look squeezed, overlapping, or show cut-
  off labels at smaller window sizes -- it was shrinking faster than
  the rest of the toolbar. Now scales evenly with everything else at
  every size.

## [1.122.0] — 2026-09-06

### Fixed
- The window could open smaller than its intended default size -- now
  forced back to the right size right after opening.
- "Full Screen" could stop short of actually filling your screen on
  some displays. Should now reach the real usable area -- let us know
  if it's still off on your setup, since we couldn't reproduce the
  original issue on our own test machine.

## [1.121.0] — 2026-09-06

### Fixed
- **Playback would silently go quiet partway through a session in some
  DAWs** -- if your host looped a short pattern (FL Studio's Pattern
  mode does this by default), the sequencer could get stuck after the
  first loop and stop triggering anything, even though it still looked
  like it was playing. Fixed.

### Added
- **Live MIDI Out** -- new toggle (on by default) that sends the
  pattern you're playing out as real MIDI while it plays, not just as
  sound. Heads up: FL Studio itself doesn't have a built-in way to
  record a plugin's MIDI output into its piano roll -- you'd need a
  virtual MIDI cable tool (MIDI Yoke or loopMIDI) set up in FL's own
  settings for that. Exporting or dragging a pattern in (added last
  version) always works with no extra setup needed.

## [1.120.0] — 2026-09-05

### Fixed
- You couldn't actually drag a pattern out of the Piano Roll into your
  DAW's piano roll -- the buttons there only ever opened a Save dialog.
  Both "Export MIDI..." and the Chords popup's "Export as .mid..." now
  have a small grip-dot handle next to them you can drag straight into
  FL Studio (or any other DAW), same as the SEQ tab already let you do.

## [1.119.0] — 2026-09-05

### Added
- **Generate Pattern now shows you a preview first** (for 1 Bar -- 4
  Bars still writes right away). Click Generate and the result appears
  as teal outline blocks on the Piano Roll so you can see it before
  anything actually changes. Like what you see? Hit the new "Commit"
  button next to Generate to write it for real.

### Fixed
- Undo wasn't actually undoing a generated bassline -- it reverted
  everything else but left the bassline itself in place. Fixed.

## [1.118.0] — 2026-09-05

### Added
- **Generate Pattern** in the Piano Roll -- pick a Genre, Key, Type
  (Full chord/melody/bass, or Rhythm/drums), Mode, and Length (1 Bar or
  4 Bars), then hit Generate. Choosing 4 Bars writes a real 4-bar
  sequence across all four pattern banks and sets up an Arrangement so
  it plays through automatically -- it'll ask first if any of those
  banks already have something in them.

### Fixed
- Undo now correctly restores all four pattern banks after a 4-Bar
  generation, not just the one you're currently viewing.

## [1.117.0] — 2026-09-04

### Fixed
- Note Map's committed notes weren't musically sensible -- they now
  carry real pitch (with the correct octave) and land at the right
  relative position within the pattern instead of just stacking up in
  order. Also removed the separate Export MIDI button added last
  version -- use the Piano Roll's own Export MIDI... once you've
  committed a pattern, same place every other exported pattern uses.

## [1.116.0] — 2026-09-04

### Fixed
- Note Map's MIDI export control was easy to miss -- it's now a clearly
  labeled "Export MIDI" button. Click it for a save dialog, or drag it
  straight into your DAW like before.

## [1.115.0] — 2026-09-03

### Added
- **Note Map** on the sample editor -- toggle "Notes" to see which
  pitches are actually present across a sample's timeline, right on
  the waveform. Click or drag to select the ones you want, or use the
  threshold slider to grab everything above a level in one go. Preview
  your selection, nudge it up or down an octave, then Commit to write
  it straight onto that pad's own pattern -- or drag it straight out
  as a .mid file once it's grabbed.

## [1.109.0] — 2026-09-02

A large batch since 1.92.0 -- new tabs, new generators, new export/import
options, and a round of interface polish.

### Added
- **New MIXER tab** -- a console-style row of channel strips: all 16
  pads, the bass voice, both turntable decks, and a Master strip. Each
  strip has Pan, Volume, Mute, Solo, insert-effect slots (pads), a Send
  knob for the shared reverb bus, a Duck toggle/amount for sidechain
  ducking, and a live level meter. Solo is global across the whole
  console.
- **Arrangement ruler + zoom** -- the ARRANGE tab now has a bar-numbered
  ruler and Zoom In/Out/Fit controls (toggle back to the original
  compact view any time); your zoom and format choice are remembered
  across sessions.
- **CLAP format** -- alongside VST3 and Standalone.
- **Generators**: Euclidean rhythm patterns, a ghost-note fill-in
  utility, a bassline generator that locks to a chord progression on
  the BASS tab, and controller mapping presets for common generic
  4-knob/8-knob MIDI controllers.
- **Export/import**: whole-kit export/import as a single `.bbkit` file,
  cross-project bank import, full-song export (renders the whole
  arrangement to one WAV), export every pad's stems in one click, and
  dragging a pattern straight out as a `.mid` file.
- **"Surprise Me" kit generator**, **named groove/swing templates**, and
  **project-wide tempo match** (drop a reference track anywhere on the
  window to set the whole project's tempo).
- **Metronome count-in before recording**, **note repeat** (hold a key
  to retrigger it), **turntable auto-relock** to host tempo, and a
  **master safety limiter** (on by default).
- **Library-wide sample tagging** and **preset search** -- tag/search
  your sample library and preset list instead of scrolling flat lists.
- **Panic button**, **undo history popup**, **MIDI Map popup** (every
  active CC mapping in one place), **waveform thumbnails on pads**, and
  **batch-apply color/insert-effect type** across selected pads.
- **Interface polish**: a consistent meter style everywhere, live value
  readouts while dragging any knob, a Back button for tab history, a
  Signal Flow explainer on the Mixer tab, a skippable first-launch
  tour, more visible drag handles on Arrangement blocks, a
  duplicate-preset-name warning, and pad color tags now showing on
  their Mixer strip too.

### Fixed
- Several TURNTABLE tab layout bugs, worst in 2-Decks mode (clipped
  control rail, truncated buttons, a squashed platter/rail split) --
  the tab should now stay usable and fully visible at any window size.
- A window-resize sizing bug that could let the toolbar's tab buttons
  overlap or spill off-screen at small window sizes.
- Bank-to-bank copy not refreshing the pad grid when pasting into the
  bank you were currently viewing.
- Humanize now respects a pad's Favorite protection and can be undone,
  like every other pattern-changing button.

## [1.92.0] — 2026-09-01

### Added
- **4 new drum pattern templates** — Halftime, Afrobeats, Drill, and
  Lo-Fi join Boom Bap, Trap, House, and Dembow in the Generate popup's
  Template dropdown (SEQ tab). It also now suggests a starting template
  based on your Kick pad's detected tempo — always changeable.
- **"Use Pad's Key" buttons** — the Chords and Melody generator popups
  (KEYS tab) can now read a loaded pad's detected key and fill in the
  Root/Scale fields for you.
- **Chord-aware melody generation** — the Melody generator popup has a
  new "Chord-aware" option that makes the generated melody outline a
  chord progression instead of freely wandering the scale. Pick the
  same progression you used in the Chords popup for a melody that fits
  the chords you already wrote.

## [1.81.0] — 2026-08-31

### Added
- **Melody generator** — a new "Melody..." button on the KEYS tab. Pick
  a root note and scale, and it writes a ready-to-tweak melody onto the
  selected pad. Works fully offline, nothing sent anywhere.
- **Export a chord as MIDI** — the Chords popup now has its own "Export
  as .mid..." button.

## [1.80.0] — 2026-08-31

### Added
- **Chord progression generator** — a new "Chords..." button on the KEYS
  tab. Check which pads have the same sustained sample loaded on them
  (your "voice pads"), pick a root note, scale, and progression, and it
  writes a ready-to-tweak chord progression across those pads. Works
  fully offline, nothing sent anywhere.

## [1.79.0] — 2026-08-31

### Fixed
- **Humanize now respects Favorite and can be undone.** Previously it
  quietly ignored a pad's Favorite protection and couldn't be undone —
  the one button in the app that worked that way. Now it behaves like
  every other pattern-changing button (Randomize, Flip, Generate).

## [1.77.0] — 2026-08-30

### Added
- **Generate drum patterns** — a new "Generate..." button on the SEQ tab.
  Assign which pads are your Kick/Snare/Closed Hat/Open Hat, pick a
  style (Boom Bap, Trap, House, Dembow), and it writes a ready-to-tweak
  pattern across those pads. Works fully offline, nothing sent anywhere.

## [1.76.0] — 2026-08-30

### Added
- **Search YouTube button** in the DISCOVER tab's YouTube Crate — search
  YouTube directly and add results to your crate. Not active yet in this
  build (waiting on the developer to finish deploying the search
  service); until then it tells you so rather than doing nothing.

## [1.75.0] — 2026-08-30

### Added
- **2 Decks** — the TURNTABLE tab's "2 Decks" toggle is live. Turn it on
  for a second, fully independent deck (its own sample, Play/Cue, Pitch/
  Volume, EQ/Filter/Reverb, Loop/Stutter, Vinyl Sim, and scratch
  controls) side-by-side with the first. Full Screen isn't available
  while 2 Decks is on.

## [1.72.0] — 2026-08-30

### Fixed
- Turntable Vinyl Sim settings (Wow/Flutter, Vinyl Noise, Saturation,
  Motor Ramp) now actually save with your project — they were silently
  resetting to off on reload

## [1.68.0] — 2026-08-29

### Fixed
- The BASS tab was leaving a lot of empty space below its controls —
  it now fills the space it's actually given

## [1.65.0] — 2026-08-29

### Added
- **AIFF export** — the STEMS tab now has a Format: WAV/AIFF choice,
  applied to split stems and the Export... button
- **Formant Shift** — a new insert effect (available per-pad and in
  Master FX) that shifts a sound's resonant character independent of its
  pitch

## [1.64.0] — 2026-08-29

### Fixed
- Restored the plugin's window proportions to how they originally looked
  — the toolbar now spans 2 compact rows instead of 1 very wide one

## [1.63.0] — 2026-08-29

### Added
- **Per-pad insert effects** — each pad now has 3 effect slots instead of
  1. Right-click a pad and pick "Insert FX 1/2/3". Reverb, Delay, and
  Saturation slots also get an "Edit Knobs..." option with real,
  adjustable parameters
- **Window-size buttons** — "Smaller", "Mid", and "Full Screen" buttons
  in the top banner give you one-click sizing. Full Screen always fits
  your actual screen

### Fixed
- The Saturation (Console) effect was missing from the per-pad Insert FX
  menu — it's back
- Resizing the plugin by dragging one edge could distort its proportions
  — it now always keeps its shape
- The keyboard strip at the bottom could leave an empty gap on the right
  at some window sizes — fixed
- The plugin now opens a bit larger by default

## [1.62.0] — 2026-08-28

### Added
- **Master FX knobs** — Reverb, Delay, and Saturation slots in the
  Master FX popup now have real adjustable knobs (Size/Damping/Mix for
  Reverb, Time/Feedback/Mix for Delay, Drive for Saturation). Knobs are
  automatable and MIDI-learnable, same as any other knob

## [1.61.0] — 2026-08-28

### Added
- **Master bus rack** — a new "Master FX" button in the toolbar (visible
  on every tab) lets you add up to 3 effects to your final mix

### Fixed
- The 5 new Insert FX types added last update could revert to the wrong
  effect after saving/reloading a project — fixed
- Some toolbar controls (BPM, Metronome) were rendering too small to
  use in certain window sizes — fixed

## [1.60.0] — 2026-08-28

### Added
- **5 new Insert FX types** — Reverb, Delay, and 3 Saturation flavors
  (Tube, Transformer, Console) — available from any pad's right-click →
  Insert FX menu

## [1.59.0] — 2026-08-28

### Added
- **TURNTABLE tab: Full Screen mode** — press **E** (or the Full Screen
  button) to hide everything but the platter and a small Play/Cue
  strip, for an uncluttered view while performing. Press **Escape** or
  click again to return

## [1.58.0] — 2026-08-28

### Changed
- **TURNTABLE tab redesigned** — a much bigger platter (platter on the
  left, controls on the right, instead of stacked top-to-bottom) for a
  more realistic deck feel. A "2 Decks (coming soon)" toggle previews
  what's next — a real second deck is coming in a future update

## [1.57.0] — 2026-08-28

### Added
- **Quick Stop** — a small stop icon now appears in the top-left corner
  of any pad that's currently playing. Click it to cut the sample off
  right away instead of waiting for it to finish or reaching for Mute

## [1.56.1] — 2026-08-28

### Fixed
- **Check for Updates** was silently checking the wrong location and
  never finding anything — fixed

## [1.56.0] — 2026-08-28

### Added
- **New BASS tab** — a dedicated bass voice, separate from the 16-pad
  grid. Load a sample, shape it with its own volume/pan/filter/ADSR/
  tune/fine controls, and program a 16-step pattern with a per-step
  **Glide** toggle to slide smoothly from one note into the next
  instead of retriggering

## [1.54.0] — 2026-08-28

### Added
- **ARRANGEMENT tab** — right-click a section for **Edit Next Action...**
  to choose what happens when it finishes: play the next section
  (default), jump to a specific section, or hold and repeat forever.
  Sections that jump show a curved arrow to their target; sections that
  hold show a small looping-arrow icon. This completes the ARRANGEMENT
  tab feature set

## [1.53.0] — 2026-08-28

### Fixed
- The plugin window was too large by default and didn't fit properly in
  some DAWs. It now opens at half its previous size and can be freely
  resized both smaller and larger from there — drag any edge or corner

## [1.52.0] — 2026-08-28

### Added
- **ARRANGEMENT tab** — you can now drag a section's right edge to
  resize it (in whole bars), and drag a section to reorder it within
  the timeline

## [1.51.0] — 2026-08-28

### Added
- **ARRANGEMENT tab** (early preview) — build a timeline of your 4 kit
  banks (Bank A/B/C/D) as sections with a length in bars each. Click
  **+ Add** to add a section, double-click or right-click a section to
  rename or delete it. Turn on **Arrangement Mode** in the toolbar and
  the timeline drives bank switches automatically instead of you
  clicking A/B/C/D by hand (which are disabled while it's on). Still
  early: sections currently always play in order and loop back to the
  start — custom ordering and hold/jump behavior are coming in a
  follow-up update

## [1.49.1] — 2026-08-28

### Changed
- Documentation reorganized: the usage guide is now split into one page
  per feature area instead of one long scroll, and covers Mono mode,
  the Stem pre-mix levels, and the mouse-wheel knob nudge for the first
  time

## [1.49.0] — 2026-08-28

### Changed
- **Mouse-wheel nudge on knobs** — hover over any knob (DSP panel,
  Turntable, or the toolbar's BPM/Swing/Volume/Pan sliders) and scroll
  to nudge it by a small, precise step instead of a big jump

## [1.48.0] — 2026-08-28

### Added
- **Mono mode** — new toolbar toggle. Turn it on and triggering any pad
  cuts off whatever else is currently sounding, kit-wide. This is
  different from a pad's own Choke Group setting, which only cuts other
  pads in the same numbered group — Mono affects every pad at once. Off
  by default, and automatable from your DAW like any other parameter

## [1.47.0] — 2026-08-27

### Added
- **Stem level pre-mix** on the STEMS tab — five level sliders
  (Low/Mid/High/Harmonic/Percussive) above the pad list, host-automatable
  like any other parameter. Split a pad, hit each row's "Prev" button to
  preview the blend, adjust the sliders to taste, then Export bakes your
  chosen balance into the written files instead of exporting everything
  at full volume

## [1.46.0] — 2026-08-27

### Added
- **Vinyl Sim** on the TURNTABLE tab — Wow/Flutter, Vinyl Noise, and
  Saturation knobs, plus a Motor Ramp toggle that spins the record up
  to speed from a stop instead of starting instantly. All off by
  default, so nothing changes unless you turn them on

## [1.45.0] — 2026-08-27

### Added
- **Pad Quantize** — new toolbar toggle for live performance. Turn it
  on and hitting a pad (MIDI or click) waits for the next beat instead
  of firing right when you hit it. Sequencer steps aren't affected

## [1.44.0] — 2026-08-27

### Added
- **Key Shift Pad** — right-click a loaded pad and it spreads across
  your other empty pads, each one a semitone higher than the last.
  Instantly turns a chop into a playable chromatic instrument

## [1.43.1] — 2026-08-27

### Fixed
- The YouTube embed is now actually confirmed working end-to-end --
  the previous fix wasn't enough on its own

## [1.43.0] — 2026-08-27

### Added
- **YouTube Crate** — a new way to browse DISCOVER: tag YouTube videos
  you paste in (genre, style, year, key, BPM), then filter/search your
  own crate and get a ranked "Up Next" queue of similar tracks. Nothing
  is downloaded or auto-searched -- you tag what you add

### Fixed
- The YouTube embed actually plays now -- it was silently failing to
  load on some systems and showing a confusing error page instead

## [1.42.1] — 2026-08-27

### Fixed
- YouTube embed sometimes failed to load and showed a confusing script
  error instead. If it still can't load on your system, the YouTube
  field now disables itself with an explanation rather than showing a
  broken page

## [1.42.0] — 2026-08-27

### Added
- **DISCOVER tab now plays video** — local video files preview with
  picture and sound (whatever your system can play), and you can paste
  a YouTube URL to watch it embedded right in the tab. View only --
  nothing is ever downloaded
- DISCOVER's layout redone with a bigger preview pane

## [1.41.0] — 2026-08-27

### Added
- **Favorite a pad** (right-click menu) to protect its pattern from
  Randomize and Flip — shown as a small gold star on the pad

## [1.40.0] — 2026-08-27

### Added
- **New DISCOVER tab** — quickly audition and shuffle through your own
  local samples. Point it at a folder to watch, or add specific files;
  Shuffle picks something at random and plays it, then Load to Pad or
  Send to Next Empty Pad drops it straight in

## [1.39.0] — 2026-08-27

### Added
- **Flip** button in the SEQ tab — generates a fresh pattern across a
  chopped loop's slices, a quick way to hear it rearranged
- **Export SFZ...** — exports your kit as an SFZ instrument, playable
  in any SFZ-compatible sampler outside this plugin
- Right-click a stem in the STEMS tab to send it straight to an empty
  pad

## [1.38.0] — 2026-08-27

### Added
- Chopping, Auto-Slicing, and Transients now automatically snap cut
  points to avoid clicks at slice boundaries
- **Key Snap** toggle in the DSP panel — Tune snaps to notes that are
  actually in the sample's detected key instead of any raw semitone

## [1.37.0] — 2026-08-27

### Added
- **Step probability** — Shift+scroll on a lit step to give it a chance
  of not firing each time round, for evolving/generative patterns.
  Shows as a small percentage on the step when set below 100%
- **Randomize** button next to Humanize — regenerates which steps are
  on/off while keeping about the same density as before

## [1.36.0] — 2026-08-27

### Added
- **Multi-level Undo/Redo** — Undo now remembers up to 20 steps back
  instead of just one. A new Redo button sits next to it (Ctrl+Y or
  Ctrl+Shift+Z also work)

## [1.35.0] — 2026-08-27

### Added
- **Loop** toggle in the DSP panel — the sample repeats instead of
  stopping at the end of its region. Works best held with a MIDI note or
  the on-screen keyboard, since releasing the note is what stops it
- **Play To End** toggle — makes a pad always play its full length, even
  if the triggering note was very short

### Fixed
- The installed plugin wasn't always picking up the latest version after
  a rebuild — fixed at the build-system level

## [1.34.0] — 2026-08-27

### Added
- **Harmonic/Percussive split** in the STEMS tab — a second way to split
  a pad's sample, alongside the existing Low/Mid/High bands (not instead
  of it). Good for pulling apart sustained/melodic content from drum
  hits/transients. Classical DSP, not AI-based separation
- **Time-Stretch** toggle in the DSP panel — when on, the Speed knob
  changes how long a sample plays without changing its pitch (Tune/Fine
  still handle pitch on their own). Off by default, so nothing about
  existing pads changes unless you turn it on

## [1.33.0] — 2026-08-27

### Added
- **Insert FX per pad** — right-click any pad and choose Insert FX to add
  Chorus, Flanger, Phaser, Transient Designer, Harmonic Exciter, or
  Stereo Doubler to that pad's sound. "None" (the default) sounds exactly
  like it always did. Saved with your project, presets, and kit banks

### Fixed
- Growing the plugin window taller now actually gives the pad grid,
  sample editor, and DSP panel more room instead of just adding empty
  space at the bottom

## [1.32.1] — 2026-08-26

### Fixed
- **Trim Silence** now shows up under Undo — previously it couldn't be
  undone at all

## [1.32.0] — 2026-08-24

### Fixed
- Presets could forget the first row of pads when reloaded — fixed
- Live-Record didn't do anything when the plugin was loaded in a DAW
  unless you also pressed the DAW's own transport play button — it now
  works as soon as you arm it and start hitting pads
- Presets now stay working even after you delete the original sample
  files — saving a preset copies every sample it uses into its own data
  folder alongside it

### Added
- Pad banks now carry full kits, not just patterns — switch between 4
  complete 16-pad kits (64 pads total) with the Bank A/B/C/D buttons in
  the step sequencer. Bank switches land on the next bar, not instantly,
  so they never chop a pattern off mid-phrase
- Hardware-matching pad layout, on by default — pad 1 is now bottom-left
  instead of top-left, matching how many real pad controllers are
  numbered. Toggle **Hardware Layout** in the toolbar to switch back to
  plain reading order
- **Mixer Strips** view for the DSP panel — the same filter/envelope/
  pitch/FX controls as vertical faders instead of knobs, if you find that
  quicker to read or automate by ear. Plus an **Expand** option for more
  room to work them precisely
- **Trim Silence** in the sample editor — automatically trims leading and
  trailing silence from the current region
- The turntable now responds to an external MIDI jog-wheel controller,
  not just mouse drag

## [1.31.0] — 2026-08-10

### Added
- Direct BPM entry — you can now click into the tempo readout next to
  Tap Tempo and type an exact BPM (or drag it like a knob), instead of
  only being able to get close by tapping. Standalone mode only

## [1.30.0] — 2026-08-10

### Fixed
- Fixed a gap that could make some DAWs silently fail to record
  automation when you moved a knob or used a MIDI-mapped controller —
  every control in the plugin now correctly signals the host when a
  change starts and stops, not just what the new value is

## [1.29.0] — 2026-08-10

### Added
- Export current pattern as MIDI — "Export MIDI..." on the SEQ tab
  saves your whole 16-pad pattern as a standard MIDI file you can drag
  into any DAW track. Each pad gets its own fixed note, matching how
  the plugin already listens for pad triggers, so it'll play back
  correctly if you route it back into this plugin

## [1.28.0] — 2026-08-10

### Added
- Export current pattern as a WAV file — click "Export WAV..." on the
  SEQ tab, pick how many bars, and get a bounced-down reference file of
  your current pattern. Great for quickly sharing a beat idea without
  needing to record it through your DAW first

## [1.27.0] — 2026-08-10

### Added
- Metronome — a "Click" toggle next to Tap Tempo gives you an audible
  click while playing in standalone mode, so you've got something to
  play along to before you've programmed a beat. Ticks on every quarter
  note with an accented click on beat 1

## [1.26.0] — 2026-08-10

### Added
- Tap tempo — running the standalone app with no DAW? A new Tap button
  in the toolbar lets you tap out a tempo instead of being stuck at a
  fixed 120 BPM. It's used everywhere the plugin previously assumed 120
  with no host around: the sequencer, the Keys preview, Roll, and Sync

## [1.25.0] — 2026-08-10

### Added
- Turntable scratch loop points — turn on "Scr Loop" and set Loop In/Out
  to keep a short sample (a vocal stab, a quick chop) playing forever
  under your scratching instead of running out partway through the
  gesture

## [1.24.0] — 2026-08-10

### Added
- Trim/gain staging preview — a new Gain slider next to Normalize lets
  you dial in a gain trim and actually hear it (trigger the pad while
  adjusting) before committing. Click Apply Gain to keep it, or just
  slide back to 0dB to back out — nothing changes until you apply it

## [1.23.0] — 2026-08-10

### Added
- Waveform mini-map — a small strip under the sample editor's waveform
  now shows the whole clip with a highlighted box marking where you're
  currently zoomed in. Click or drag it to jump to a different part of
  a long sample instantly, instead of zooming all the way out first

## [1.22.0] — 2026-08-10

### Added
- A/B compare for a pad's DSP settings — click "Store A" to remember
  where you started, then use the A/B button to flip back and forth
  while you tweak, so you can actually hear whether the change is an
  improvement. Not saved with your project — it's just a listening aid

## [1.21.0] — 2026-08-10

### Added
- Per-pad color tagging — right-click a pad and pick "Color" to tag it
  with one of 8 colours, shown as a small strip along the bottom of the
  pad. Handy for grouping pads visually (all kicks red, all snares
  blue, etc.) — the color sticks with the pad even if you swap the
  sample out, and follows it if you drag-reorder pads around

## [1.20.0] — 2026-08-10

### Added
- Auto-slice-to-pads — found a long loop or one-shot pack in the sample
  browser? Right-click it and choose "Auto-Slice to Empty Pads" to load
  it, slice it at its transients, and drop each piece onto its own empty
  pad automatically. It'll never overwrite a pad you've already loaded

## [1.19.0] — 2026-08-10

### Added
- Drag-to-reorder pads — hold Shift and drag one pad onto another to
  swap them completely: sample, all its knob settings, and its pattern.
  Works even if the target pad is empty. A normal drag (no Shift) still
  works exactly like before — export the sound out to your DAW's browser

## [1.18.0] — 2026-08-10

### Added
- Choke groups — right-click a pad, pick "Choke Group", assign it to
  A/B/C/D. Pads sharing a group cut each other off instantly when
  triggered, just like a closed hi-hat stopping an open one. A small
  letter badge shows which group a pad is in. Off by default

## [1.17.0] — 2026-08-10

### Fixed
- A rare crash/data-corruption risk around Pattern Banks and Undo when
  autosaving or loading a preset at the exact same moment as playback
- A rare crash risk with custom scratch patterns if you saved or deleted
  one while a different one was playing
- Clearing or chopping a pad could leave a stale BPM/Key estimate behind,
  throwing off the Sync button on the affected pad
- The Stems tab could show stale info after loading a preset if Stems was
  already the tab you had open
- A handful of background-loading edge cases (loading a sample, MIDI
  import/export, folder browsing, stem export) that could misbehave if
  you closed the plugin window at exactly the wrong moment

## [1.16.0] — 2026-08-10

### Added
- You can now rename a loaded pad's clip — right-click it and choose
  "Rename...". Clearing the name box reverts to the filename. The rename
  sticks with that specific sound: loading a new sample or chopping the
  pad resets it, and Undo covers it too

## [1.15.0] — 2026-08-10

### Added
- Undo! Press Ctrl+Z (or click the Undo button in the toolbar) right
  after Chopping a sample, clearing a pattern, or clearing a pad, and
  it's back. One level — it undoes the last one of those, not a full
  history

## [1.14.0] — 2026-08-10

### Added
- Pattern banks on the SEQ tab — 4 banks (A/B/C/D), each holding a
  complete pattern for the whole kit. Great for verse/chorus-style
  variations. Switching banks waits until the start of the next bar
  instead of jumping mid-pattern, and your banks are saved with the project

## [1.13.0] — 2026-08-10

### Added
- You can now record your own custom scratch patterns on the Turntable
  tab — hit Record, perform your scratch, hit Stop, give it a name, and
  it's saved for next time right alongside the 4 built-in presets (Baby,
  Scribble, Chirp, Transform)

## [1.12.0] — 2026-08-10

### Added
- Multi-pad batch editing — Ctrl+click pads to select several at once
  (shown with a teal ring), then any DSP knob or toggle you turn applies
  to all of them together instead of one at a time
- A "Normalize All" button that normalizes every loaded pad in one click,
  instead of doing each pad individually
- A "Humanize" button on the SEQ tab that randomizes each step's velocity
  a little, so a programmed pattern feels less mechanical

## [1.11.0] — 2026-08-10

### Added
- Full Screen button on the sample editor, next to Expand/Collapse — grows
  the chopper to fill the whole plugin for the most accurate view while
  chopping, with a button to lower it back down
- Keyboard shortcuts: press `E` to cycle through the sample editor's
  views (normal, expanded, full screen), or `Escape` to jump straight
  back down — no need to aim for a small button

### Changed
- The trim handles and cut-point markers in the sample editor are now
  easier to grab precisely, especially on a laptop trackpad

## [1.10.0] — 2026-08-10

### Fixed
- A real bug where notes triggered from your DAW's piano roll or the
  on-screen keyboard could come out almost silent — a couple milliseconds
  of audio instead of the full hit. This affected playback everywhere
  except clicking pads directly or the built-in sequencer's own steps
- The SEQ tab's step grid (and a couple of other things, like which tab
  is highlighted) wasn't visually showing on/off state, even though
  clicking was actually working underneath — it just never looked like
  it. Fixed at the root, so this couldn't quietly break again elsewhere

### Added
- A small CPU/voice-count readout in the toolbar
- Clicking a step ON in the SEQ tab now plays a quick preview so you can
  hear what you just programmed

## [1.9.0] — 2026-08-10

### Added
- Copy and Paste buttons on the SEQ tab — select a pad's row, hit Copy,
  select another pad, hit Paste, and the whole pattern (including step
  velocities) transplants over in one click

## [1.8.0] — 2026-08-10

### Added
- Mute and Solo buttons on every pad — small "M"/"S" toggles in the
  corner. Solo a pad and only soloed pads play; mute one and it goes
  silent (but keeps playing internally, so unmuting mid-hit picks up
  right where it actually is instead of restarting)

## [1.7.0] — 2026-08-09

### Added
- Per-step velocity on the SEQ tab — scroll your mouse wheel over a lit
  step to make it louder or quieter, shown by how bright it looks. Your
  existing patterns are unaffected until you touch this
- Recording live while Record is armed now captures how hard you actually
  hit the pad, instead of always recording it at full volume

### Changed
- Turntable's Sensitivity/Speed knobs and preset scratch buttons are now
  grouped together right under Pitch/Volume, ahead of the EQ/Filter/Reverb
  tone knobs

## [1.6.0] — 2026-08-09

### Added
- Turntable now has Sensitivity and Speed knobs for scratching — Sensitivity
  controls how much platter drag turns into audio movement, Speed controls
  how quickly the sound spins down/up when you let go. Both are MIDI-learnable
  and default to exactly how scratching already felt
- Four preset scratch buttons on the turntable — Baby, Scribble, Chirp, and
  Transform — one click plays a scripted scratch gesture on whatever's loaded

## [1.5.0] — 2026-08-09

### Added
- The step sequencer now has its own SEQ tab, showing all 16 pads' patterns
  at once in a full grid instead of one pad's row at a time squeezed onto
  the Pads page — click a pad's name on the left to jump to editing it

### Fixed
- Hits recorded live while Record was armed now show up on the step grid
  right away instead of only appearing after you happened to click
  something else

## [1.4.0] — 2026-08-09

### Added
- An "Expand" button on the sample chopper now grows the waveform view
  to a noticeably bigger size (both wider and taller) so it's easier to
  place chop points and trim handles precisely — click it again to go
  back to the normal layout

## [1.3.0] — 2026-08-09

### Fixed
- Notes with a specific length in your DAW's piano roll (or held on the
  on-screen keyboard) now actually stop when they're supposed to instead
  of always playing the full sample — the pad fades out through its own
  Release setting instead of getting cut off with a click
- The Keys tab's pattern preview now actually locks to your DAW's
  play/stop and tempo position instead of running on its own separate
  clock that could drift out of time

### Added
- Record and Loop buttons in the toolbar, next to Play/Stop, so they're
  reachable from every tab instead of only Pads (Record) or Keys (Loop)

## [1.2.0] — 2026-08-09

### Fixed
- Turntable scratch was glitchy and too fast in some drag patterns —
  rebuilt to track the real speed of your drag instead of forcing
  playback to catch up within a single audio block
- Turntable Pitch and Volume now actually respond to MIDI Learn — the
  right-click menu was already there, it just didn't do anything

### Added
- Turntable momentum — letting go of the platter now spins the sound
  down naturally instead of stopping dead
- Turntable gained EQ (3-band), Filter, Reverb, a beat-length Loop, and
  hold-to-engage Stutter — the same set of tools the Boom Bap Producer
  Decks turntables have, all MIDI-learnable
- Right-click MIDI Learn now covers every knob and toggle in the plugin,
  not just most of them — including Roll, Record-arm, and the turntable
- Roll's on/off state now actually saves with your project (it used to
  silently reset every time you reopened it)
- The turntable now starts/stops with your DAW's own play/stop, and a
  new Play/Stop button in the toolbar (visible on every tab) also gives
  the standalone build a genuine one-click transport
- A persistent, playable keyboard strip at the bottom of the plugin —
  three modes: play whichever pad is selected chromatically, one key per
  pad, or the whole keyboard split into 16 zones (one per pad)
- The Keys tab now has its own Play/Loop preview, so you can audition a
  pattern on its own without needing the whole song playing
- Loading a sample (onto a pad, the turntable, or previewing in the
  browser) now happens in the background instead of freezing the UI —
  noticeable on larger files

### Changed
- Stems tab redesigned — colour-coded Low/Mid/High chips and clearer
  per-pad cards that show at a glance which pads are loaded and which
  have already been split. Same underlying feature, just easier to read

## [1.1.0] — 2026-08-07

### Added
- Auto BPM + key detection when you load a sample, plus a "Sync" button
  that matches the pad's Speed to your host's tempo
- Transient-aware auto-slice — a "Transients" button that slices at the
  sample's actual hits instead of equal divisions
- Per-pad output routing — route any pad to its own channel in your
  DAW's mixer instead of the shared stereo output
- Frequency-colored waveform — a "Freq" toggle in the sample editor
  tints the waveform by pitch content (low=red, high=blue)
- Cue-point quantize-to-beat — a "Quantize" toggle snaps chop points and
  trim handles to the beat grid (or nearest transient with no detected
  tempo)
- Refreshed branding, and a proper icon for the standalone app and the
  installed VST3
- The plugin now shows its version number right in the banner

## [1.0.1] — 2026-08-07

### Added
- Per-pad DSP chain: resonant filter (cutoff/resonance), ADSR envelope,
  pitch (tune/fine) and speed, reverse, normalize, bitcrush (ADR-0006)
- Real-time output metering with clip indication
- All per-pad DSP settings + swing converted to real, host-automatable
  parameters, with right-click MIDI Learn on every control (ADR-0008)
- Presets — save/load/delete named presets independent of any DAW project
  (ADR-0009)
- Real file-system sample browser with search, replacing the placeholder
  (ADR-0010, search added later — ADR-0016)
- Roll (note-repeat: press-and-hold a pad to auto-retrigger) and Auto-Slice
  (divide a region into N equal pieces) (ADR-0011)
- Full visual redesign: custom dark/gold "premium hardware sampler" look,
  rotary knobs, animated pad glow/pulse, restyled meter and browser
  (ADR-0012)
- Tabs: **STEMS** (3-band frequency split of a pad's sample, with drag-out
  and folder export), **TURNTABLE** (a dedicated scratch-capable deck,
  independent of the 16 pads), and **KEYS** (an on-screen keyboard plus a
  pitch-and-length-aware piano roll, with MIDI import/export) (ADR-0013,
  ADR-0014, ADR-0017, ADR-0019)
- Standalone build (`Boom Bap Producer Pads.exe`) — runs without a DAW,
  with its own audio/MIDI device selection and a "Seq Play" toggle to
  drive the step sequencer in the absence of a host transport (ADR-0015,
  ADR-0020)
- Ctrl+scroll zoom on the sample editor, anchored to the cursor (ADR-0016)
- Per-pad Pan control (equal-power), host-automatable and MIDI-learnable
  (ADR-0021)
- Live-record: pad hits played during playback write directly into the
  step grid instead of step-programming only (ADR-0021)
- Sample-accurate step triggering — steps now start on the exact sample,
  not just the right block (ADR-0021)
- Sample browser: drag a file straight onto a pad to load it, audition
  (preview) files before loading, favorite folders, and a recent-files
  list (ADR-0022)

### Fixed
- A state-restore bug where pads/steps not mentioned in an incoming preset
  or DAW project state could leak whatever was already loaded, instead of
  explicitly clearing (ADR-0009)
- Sample browser filenames getting clipped to a sliver a few folders deep
  into a real library (ADR-0012)
- Turntable scratch sounding like "a high-pitched jumbled" version of the
  sample rather than a real scratch — root-caused to an unclamped position
  accumulator that could diverge during boundary-hitting scratches; also
  reduced drag sensitivity and added a centre deadzone (ADR-0018)
- Step sequencer never advancing in the standalone build — confirmed via
  JUCE's own source that the Windows standalone wrapper never provides a
  playhead at all (ADR-0020)

## [0.1.0] — 2026-08-05

First working build. VST3, Windows only.

### Added
- 16-pad one-shot sample engine — load a sample per pad via file chooser,
  right-click menu, or drag-and-drop; trigger via MIDI (notes 36–51, real
  velocity) or UI click (fixed velocity); choke-per-pad retriggering
- 16-step sequencer per pad, synced to the host DAW's transport/tempo
  (not a free-running clock); swing control
- Pattern and sample assignments persist with the DAW project
- Original pad-grid UI with playhead highlight and per-pad selection for
  step editing
- `pluginval` strictness 5 validated; confirmed loading and playing in
  FL Studio

### Known limitations
- No sample trimming/start-point — full sample plays from 0 every time
- No per-pad volume/pan/ADSR controls
- Step triggering is block-quantized, not sample-accurate (a few ms of
  possible jitter)
- No live-record of pad hits into the step grid (step-programming only)
- Not yet load-tested in Reason or Ableton Live
- Windows only — no macOS/Logic build yet
