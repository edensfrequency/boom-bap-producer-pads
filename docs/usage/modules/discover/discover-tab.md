[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>


# DISCOVER tab

![The DISCOVER tab](../../../../assets/screen-shots/discover-tab.png)

Three sub-tabs: **Local Files** (a crate/shuffle audition browser over
your own local sample/video library), **YouTube Crate** (filter,
search, and get suggestions from YouTube videos you've tagged
yourself) and **Convert** (turn audio files and videos into WAV, AIFF,
FLAC or OGG, a whole folder at a time). Nothing here downloads or
fetches anything automatically — Local Files and Convert only work
with media you already have on disk, and YouTube Crate only embeds
videos the same way any website embeds one.

## Local Files

- **Watch Folder...** — point it at a folder (your downloads, a "new
  samples" folder, wherever you drop fresh material) and its audio and
  video files show up in the crate automatically, re-checked every
  couple of seconds.
- **Folders inside it.** Its subfolders are listed first, with a folder
  mark; **double-click** one (or select it and press **Return**) to open
  it. Inside a folder, the top row **..** goes back up. You can nest them
  as deep as you like, but never above the watch folder itself. The path
  above the list shows where you are.
- **Add Files...** — add specific files to the crate directly, without
  needing them all in one watched folder. You can also **drag files or a
  folder** from Explorer onto the crate: a folder adds its audio and video
  (not its subfolders). **Remove** takes an added
  file back out (watch-folder files aren't removable this way — they
  just reflect whatever's actually in the folder).
- **Search** looks through the watch folder and every folder in it, and
  lists each match with its folder (*Drums\Kicks\kick 1.wav*), so typing a
  folder's name finds what's in it. **Favorites** shows only starred clips,
  from every folder. Clear the search (and Favorites) to go back to the
  folder you were in. The sort box lists the crate **A-Z** or **Newest**
  first (newest file on disk, handy for fresh downloads).
- **Managing clips.** Select a clip, then:
  - **Favorite** stars it (a gold star in the list); click again
    (**Unfavorite**) to unstar it.
  - **Rename...** renames the actual file on disk (the extension stays
    the same). If the clip is on pads or a deck in this project, they
    follow the new name, so the project saves it. Other projects that
    use the file will look for the old name.
  - **Delete...** moves the actual file to the Windows **Recycle Bin**,
    after asking. You can restore it from there. If it's on pads or a
    deck in this project, the message says where. They keep their sound
    until the project is closed, but won't find the file next time. The
    **Delete** key does the same from the list.
  - **Right-click** a clip for all of the above, plus Play, Load to Pad,
    Send to Empty Pad, Send to Deck, Send to Deck & Auto Chop, Show in
    Explorer, **Where is this used?** and Remove from
    Crate. Right-click a folder to open it or show it in Explorer. Folders
    themselves are never renamed or deleted from here.
- **Where is this used?** lists every place in this project that points at the
  clip: pads in any bank, either turntable deck, the bass, the loop decks, any
  scene cell in the LOOPS Grid, and any clip on the ARRANGE timeline. Click a
  row to go there - the right page, with the pad selected and its bank switched
  if it is in another one. It changes nothing; it is the answer you want before
  deleting a sample, and "Nothing in this project uses it" is as useful as a
  list. The bass, the video and the reference track are shown greyed, because
  they are the answer but there is nowhere to click to.
- Click a file to select and preview it. Audio plays through the
  built-in preview voice; video files marked `[VIDEO]` play with
  picture and sound in the central preview pane. **Shuffle** picks one
  at random from the folder you're in and every folder inside it, opens
  its folder and previews it. **Play** replays/toggles the current
  selection (for video). With the list focused, the **arrow keys**
  audition the next/previous file.
- **Send to** is one box and one button: pick where the sound goes --
  **To the selected pad**, **To the next empty pad** (the first empty pad
  of the current bank) or **To the turntable deck** -- then press
  **Send**. Double-click still puts the file on the selected pad. The
  line under the button shows how it's going ("Loading ... onto pad 3",
  then "Loaded ..."): a long video takes a few seconds. Ctrl+K still
  finds Load to Pad, Send to Empty Pad and Send to Deck by name.
- Sent to the deck, it switches to the
  TURNTABLE tab once it's there — ready to scratch, or to chop onto pads
  with [Deck Chop](../turntable/turntable-tab.md#deck-chop).
- **Send to Deck & Auto Chop** in a clip's right-click menu combines those
  steps. Choose **8 or 16 strong phrases**, a **low, medium or high sensitivity**
  transient split, **Every bar**, **Every beat**, **4, 8 or 16 even slices**,
  **8 or 16 random slices** or **Split at silence**. The record loads on deck 1; the chosen recipe then
  chops the marked In/Out range (an In alone runs to the end; no markers uses
  the whole record) and
  fills empty pads in the active bank, leaving occupied pads alone. The
  TURNTABLE tab opens with the new chop markers and the first chop selected.
  The entire chop is one Undo step. If the bank has no empty pads, the lane
  explains why it could not make chops.
- **Videos work too.** All three destinations load a video's **soundtrack**, exactly
  like an audio file: chop a music video, a live clip or a phone
  recording the same way you'd chop a record. A few things to know:
  - What plays is whatever Windows itself can decode: MP4 and MOV
    (H.264/AAC — almost every phone, camera and download), WMV/ASF, 3GP
    and 3G2, camcorder files (MTS, M2TS, TS), MPG, and MKV/AVI with
    common codecs. WEBM needs the free Windows codec from the Microsoft
    Store. FLV isn't supported (Windows has no reader for it); convert it
    with another tool first. Audio: WAV, AIFF, FLAC, OGG, MP3, M4A/AAC,
    WMA, M4B (audiobooks), M4R (ringtones) and MKA. If Windows can't decode a video's sound (or it
    has none), it's marked *can't play* and loading it tells you so.
  - A video whose sound is completely silent — a screen or webcam
    recording made without a microphone — loads, but you get a message
    saying it's silent.
  - The picture and the sound are decoded separately. If Windows can't
    show a video's picture in the preview pane, Local Files plays just
    the sound (marked *sound only*), and it still loads onto pads and
    the deck.
  - Surround soundtracks are mixed down to stereo.
  - Pads and the deck take the **first 20 minutes** of a very long file
    (a whole film would need gigabytes of memory). To keep all of it,
    convert it first (below).
  - Saving a preset or sharing a kit stores the soundtrack as a WAV,
    not the whole video.
- M4A and AAC audio files load too (also through Windows' own decoder).

### The library

DISCOVER keeps a library of your local files: it listens to each one in
the background and remembers its **tempo**, **key**, **length**, whether
it's a **loop** or a **one-shot**, what kind of **sound** it is (kick,
snare, hat, perc, bass, vocal, keys, fx, loop) and its **waveform** --
plus everything you say about it. "Analysing... N to go" by the filters
shows it working; **Library... > Analyse every file in the library** does
them all at once.

- **The list** shows, for each clip: a colour bar, a dot if you haven't
  heard it yet, its name and tags, its stars, how often you've used it
  (x3) and a * if it has a note, then its sound, BPM, key, length and
  waveform. Hover a clip for the details (and which pads use it in this
  project).
- **Click the waveform** to play from that point; drag along it to scrub.
- **The timeline** under the preview: drag the bar to move through the
  clip, **-5s** / **+5s** to skip, **Play** to pause and carry on. **In**
  and **Out** mark a region (shaded on the bar): previews start at In and
  stop at Out -- or go round with **Loop** on -- and **Send** to a pad
  loads just that part (the pad's start and end set
  to it). **Clear** forgets the region. Each clip remembers its own.
- **Filters** (the row over the list): loops or one-shots, a BPM range,
  key and major / minor, sound, a minimum rating, **Unheard**. A filter
  looks through every folder at once, like search.
- **Sort** by name, newest, BPM, key, length, rating, recently added,
  sound or most used.
- **Preview options** (on the right): **Sync tempo** plays loops at your
  project's tempo; **Match key** plays clips in your key (the key set on
  the KEYS tab), moved the shortest way; **On the bar** waits for the next
  bar while your song plays, so a preview lands in time. **After a clip**:
  stop, play the next, or play the most similar one you haven't heard
  (Up Next). The slider is the preview volume.
- **Right-click a clip** to rate it (1-5 stars), give it a colour, add
  tags or a note, mark it heard or unheard, add it to a collection, find
  similar clips, or move / copy it. With several clips selected
  (Ctrl/Shift-click) it applies to all of them.
- **The view menu** (left of the filters) switches between your
  **Folders**, each **collection**, each **smart crate**, the clips most
  **like** one you picked, and **Duplicates** (the same file in more than
  one place).
- **Library...**: analyse everything, **save the filters as a smart
  crate** (it keeps filling itself as files arrive), delete crates or
  collections, switch **library folders** (every watch folder you choose
  is remembered; smart crates, similar and duplicates look in all of
  them), make a **new folder**, show duplicates, **relink missing files**
  (moved your samples? pick the folder they're in now and they're found by
  name) and **statistics** for the list on show.
- **Type** the start of a name with the list focused to jump to it.
- **Send to empty pad** with several clips selected loads each onto the
  next empty pad.

### Drag and drop, folders

- **Drag a clip out** (or several selected) into your DAW, onto Explorer,
  or onto a pad.
- **Drag clips onto a folder** in the list -- or onto **..** to go up a
  level -- to move them into it. The folder lights up under the mouse.
  Hold **Ctrl** as you drop to copy instead. Files dragged in from
  Explorer onto a folder are copied there.
- **Right-click a folder** for **New folder inside...**, or to move or
  copy the selected clips into it. **Move to...** / **Copy to...** on a
  clip pick any folder.
- A name that's already taken gets a number. Pads and decks using a moved
  file keep finding it, and its stars, tags, notes and collections go with
  it.

## Videos

A video is a sample you can see. Drop an MP4, MOV, MKV or WebM into your
watch folder and it behaves like any other file: it gets a waveform, a
tempo and a key, it turns up in search by sound and in Similar, Fit to
song works on it, and its soundtrack loads onto a pad or a deck. There is
no converting step -- the CONVERT tab is there when you want a WAV on
disk, not because Pads needs one.

A video row shows **[VIDEO]** and a teal name so you can tell at a glance.
Select one and the picture plays in the preview.

If Windows cannot decode a particular clip's sound -- a codec this machine
does not have -- the row says so rather than showing an empty waveform,
and CONVERT can still write its audio out.

## Hear the chops first

Right-click a clip and you get the auto-chop recipes twice:

- **Send to Deck & Auto Chop** does it straight away, as it always has.
- **Hear the chops first** finds the chops and does nothing else.

The second gives you a bar under the transport: **Hear them** plays every
chop in turn and stops, **<** and **>** step through them one at a time,
**Chop to pads** commits, **Discard** throws them away. Each chop stops at
its own end, so you hear exactly where the cut lands instead of it running
on into the next one. The bar tells you how many chops came back under
50 ms -- a transient recipe on a noisy record can find a cut every 20 ms
-- and hovering **Chop to pads** says which pads it will fill.

Nothing is changed until you press **Chop to pads**.

### Chop to pads, or on the deck

- **Chop to pads** puts the chops on your empty pads and leaves the deck
  alone. Nothing already loaded is touched: if there are no empty pads it
  says so rather than making room, so clear some pads or switch to an
  empty bank first.
- **On the deck** does it the old way -- the record goes on the deck and
  is chopped there, which is what you want when you also mean to scratch
  it, or when you want the deck's gate and bank choices.

With a recipe that leaves gaps (strong phrases), the pads tile between the
chop starts, so a quiet stretch between two phrases belongs to the pad
before it. You can hear exactly that in the preview before you apply it.

### MIDI for the chops

**MIDI** on the same bar writes the pattern that plays these chops: one note
per chop, on the pad it will land on, keeping the positions the chops had in
the record rather than squaring them up to a grid. Drag it straight into your
DAW, or click it to save the file and Pads tells you where it went.

The notes are 36 upward, one per pad, which is what Pads listens on -- so the
file plays your chopped kit back as soon as the DAW points it at the plugin.
The record's tempo goes in the file too, so it drops in at the right speed.
The deck's chop bar has the same button.

## Tap chop

Press **Tap chop**, play the clip, and tap on each point you want a cut.
That is the whole thing: you decide where a chop goes by listening, so tap
where you hear it.

Your taps are moved back a little, because a tap is a reaction and taken
literally every chop would start just after its own hit. A bounce on the
same spot is ignored. The count is on screen so you are not counting in
your head, and the last tap runs to the end of the clip.

Press **Tap chop** again and the taps arrive in the chop bar above, where
you can hear them one at a time, fix the one that landed wrong, and then
put them on pads -- no deck in between. Both **Tap chop** and the tap itself can be put on
keys (Ctrl+K), which is how it is meant to be played.

## YouTube Crate

![The YouTube Crate sub-tab](../../../../assets/screen-shots/discover-youtube-crate.png)

- **Paste a YouTube URL** (or bare video ID) and hit **Watch** to embed
  that video using YouTube's own player, right in the tab. The video
  itself is view-only — nothing is downloaded or extracted, the same as
  embedding a video on any webpage. What you *hear* can be captured, by
  the audition lane below.

The crate's own column sits on the left: whatever is playing, the **Up
Next** queue (as tall as the panel allows), the four queue buttons, the
crate tools two to a row, and your bookmarks under them. The video and its
audition lane have the rest.

### The audition lane — hear it, chop it, play it

Under the video sits the audition lane. It is how a dig turns into a
sample.

- **Hear This** starts recording what the player is sounding. The plugin
  listens to the browser view's own audio, so the waveform that appears is
  the actual sound of the video, not a drawing. Press it again to stop.
  Capture stops by itself after twenty minutes.
- **Drag across the waveform** to mark a range. **Snap** rounds the
  markers to your project's tempo (1/4, 1/8, 1/16, or Off), and the
  **+ / -** buttons zoom in on the end of what has been captured.
  **Set In** and **Set Out** mark from the view's edges, and **Clear**
  throws the range away.
- **Preview Selection** plays the marked range back through the same
  preview voice the rest of DISCOVER uses. **Loop** keeps it going round.
- **Detect Transients** finds the hits inside the range and lays slices on
  them; **8**, **16** and **32** cut it into an even grid instead. The
  slice marks are drawn over the waveform.
- **Random** cuts the range into up to sixteen pieces at random, nudged onto
  the hits it finds nearby so a cut lands on a sound rather than in the
  middle of one, and never bunched right on top of each other. Press it
  again for another set -- it is a different roll every time, so keep
  pressing until one of them sounds like something. It is the same random
  chop the crate's recipes and the deck's Auto menu make.
- **The pad grid** on the right picks where a sample lands — the sixteen
  cells are numbered, and the heading above them says which bank is in
  front and which pad is picked, like `SAMPLING LANE   A1`. **To Pad** puts
  the marked range on the pad you picked. **Chops to Pads** puts each
  slice on consecutive pads from there, as one undo step; if the chops
  would run past pad 16 the lane says how many did not fit rather than
  wrapping onto pads you were using.

**What gets saved.** Nothing is downloaded from YouTube. But a chop has to
be a file before it can sit on a pad, so the audio you capture is written
as WAV into **Music > Boom Bap Recordings > Stream Chops**. What you do
with a recording of somebody else's record is between you and them.
- **Search YouTube...** searches YouTube directly by keyword instead of
  requiring you to already have a URL — type a query, get a results
  list, double-click one to jump straight into the **Add to Crate**
  dialog with the title/channel already filled in.
  - This needs a **search proxy URL** configured first (a small
    relay service — see below for why). Paste it into the field at the
    top of the search popup; it's remembered for next time. Until one's
    configured, the button still works but shows "No search proxy
    configured" instead of results — Watch/paste-a-URL keeps working
    either way, this only affects the *search* convenience.
  - Why a proxy instead of searching YouTube directly: a real YouTube
    search needs a Google API key, and a key baked into a program that
    gets installed on other people's computers can be extracted and
    abused. The proxy holds that key server-side instead — this plugin
    only ever talks to the proxy, never to Google directly.

  ```mermaid
  flowchart LR
      P["Plugin\n(this app)"] -- "search query" --> W["Your search proxy\n(small relay service)"]
      W -- "holds the API key,\ncaches recent results" --> Y["YouTube Data API"]
      Y -- "results" --> W
      W -- "results\n(no key exposed)" --> P
  ```
- **Add to Crate...** tags the pasted video (title, artist, channel,
  genre, style, year, key, BPM) and saves it to your own local crate —
  this is what the filter bar and Up Next queue search over. Nothing is
  auto-populated; you tag what you add.
- The **filter bar** (Search / Genre / Style / Decade / Key / Mode /
  BPM min-max / Starred only) narrows your crate down; **Apply** runs
  it, **Clear** resets everything.
- **UP NEXT** ranks the filtered results by similarity to whatever's
  currently playing (genre/style/artist/channel match, era proximity,
  key compatibility, BPM closeness) — click any entry to watch it.
  **Shuffle** picks something at random from the filtered set; **Next**
  advances to the top of the queue.
- **Favorite** stars the current video (usable with the Starred-only
  filter); **Remove** deletes it from your crate entirely.
- Load to Pad isn't available here — a YouTube embed was never a local
  file to begin with, so there's nothing to load onto a pad.

## Convert

![The Convert sub-tab](../../../../assets/screen-shots/discover-convert.png)

Batch-converts your own audio files and videos into audio files. The
classic job: a folder of music videos or live footage in, a folder of
WAVs out, ready to dig through.

1. **Add Files...**, **Add Folder...**, or drag files and folders onto
   the list. **Include subfolders** decides whether Add Folder (and
   dropping a folder) goes into subfolders too. Videos are marked
   `[VIDEO]` and convert to their soundtrack. **Remove** takes the
   selected rows out; **Clear** empties the list.
2. Pick what to convert to:
   - **Format** — **WAV** or **AIFF** (uncompressed, for any DAW or
     sampler), **FLAC** (lossless and about half the size), or **OGG
     Vorbis** (lossy, smallest; choose the **OGG quality**, 128-320 kbps).
   - **Sample rate** — keep the original, or 44.1 / 48 / 88.2 / 96 kHz.
   - **Bit depth** — 16-bit, 24-bit, or 32-bit float (WAV only; AIFF and
     FLAC go up to 24-bit, OGG has no bit depth).
   - **Channels** — keep, **Mono** (both sides averaged) or **Stereo**.
   - **Normalize peaks** — turns each file up or down so its loudest
     moment sits just under full scale (-0.3 dB; -1 dB for OGG).
   - **Trim silence at start and end** — cuts quiet lead-in and tail
     (anything below -60 dB), keeping a few milliseconds so soft
     attacks and decays aren't clipped.
3. Choose where files go: **Save next to each original**, or an
   **Output Folder...** (it starts as *Music\Boom Bap Converted*). With
   an output folder, **Keep folder structure** recreates each file's
   subfolders from the folder you added it from.
4. Press **Convert**. Files convert one at a time in the background —
   keep working in other tabs. Each row shows its progress and then
   *Done* (with the new file's name) or *Failed* and why. **Cancel**
   stops after the current block; nothing half-written is left behind.
5. Double-click a finished row to show the file in Explorer.
   **Watch Output Folder** opens the output folder in **Local Files**,
   so you can audition what you converted and load it straight onto
   pads or the deck.

Nothing is ever overwritten: if a file with the same name already
exists (including the original itself), the new one gets a number,
like `Break (2).wav`. Pressing **Convert** again converts only what
hasn't succeeded yet; once everything has, it converts the whole list
again (handy for making the same files in a second format). Your
settings are remembered for next time.
